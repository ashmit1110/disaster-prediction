import os
import sys
import random
from typing import List, Optional, Dict
from datetime import datetime, timedelta

from fastapi import FastAPI, HTTPException, Query, BackgroundTasks
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

# Imports from utils
from dewaris.services.inference_api.utils import (
    HAZARDS,
    DISTRICTS,
    get_hazard_weighted_risk,
    evaluate_alert_tier,
    generate_mock_historical,
    get_model_health_metrics,
    simulate_resource_allocation,
    get_sop_recommendations
)

app = FastAPI(title="DEWARIS Inference API", version="2.0.0")

# CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic Models
class Hazard(BaseModel):
    id: str
    name: str
    category: str
    icon: str
    color: str

class RiskPrediction(BaseModel):
    district_id: str
    hazard_type: str
    risk_level: str
    score: float
    tier: int
    timestamp: datetime

class Alert(BaseModel):
    alert_id: str
    district_id: str
    hazard_type: str
    tier: int
    level: str
    description: str
    population_at_risk: int
    time_to_event: str
    recommendations: List[str]
    timestamp: datetime

class ResourcePlan(BaseModel):
    district_id: str
    allocated_resources: Dict[str, int]
    estimated_arrival_hours: int
    status: str

# Endpoints
@app.get("/v1/hazards", response_model=Dict[str, Hazard])
async def get_all_hazards():
    return {k: Hazard(id=k, **v) for k, v in HAZARDS.items()}

@app.get("/v1/predict/risk", response_model=List[RiskPrediction])
async def get_risk_prediction(hazard_type: str = "riverine_flood"):
    if hazard_type not in HAZARDS:
        raise HTTPException(status_code=400, detail="Invalid hazard type")
    
    predictions = []
    for district in DISTRICTS:
        score = get_hazard_weighted_risk(district, hazard_type)
        tier, level = evaluate_alert_tier(score)
        predictions.append(RiskPrediction(
            district_id=district,
            hazard_type=hazard_type,
            risk_level=level,
            score=round(score, 2),
            tier=tier,
            timestamp=datetime.now()
        ))
    return predictions

@app.get("/v1/alerts/active", response_model=List[Alert])
async def get_active_alerts(hazard_type: Optional[str] = None):
    alerts = []
    # Generate some mock alerts
    for i, district in enumerate(DISTRICTS[:8]):
        h_type = hazard_type or list(HAZARDS.keys())[i % len(HAZARDS)]
        score = get_hazard_weighted_risk(district, h_type)
        tier, level = evaluate_alert_tier(score)
        
        # Force some alerts for verification if none found
        if tier <= 3 or i < 3: 
            alerts.append(Alert(
                alert_id=f"ALT-{district[:3].upper()}-{i}",
                district_id=district,
                hazard_type=h_type,
                tier=tier if tier <= 3 else 3,
                level=level if tier <= 3 else "MODERATE",
                description=f"{HAZARDS[h_type]['name']} risk detected in {district}.",
                population_at_risk=random.randint(10000, 500000),
                time_to_event=f"{random.randint(6, 48)} hours",
                recommendations=get_sop_recommendations(tier if tier <= 3 else 3),
                timestamp=datetime.now() - timedelta(minutes=random.randint(5, 60))
            ))
    print(f"DEBUG: Returning {len(alerts)} alerts for {h_type}")
    return sorted(alerts, key=lambda x: x.tier)

@app.post("/v1/dss/optimize/{district_id}", response_model=ResourcePlan)
async def optimize_resources(district_id: str):
    if district_id not in DISTRICTS:
        raise HTTPException(status_code=404, detail="District not found")
    return simulate_resource_allocation(district_id)

@app.get("/v1/historical", response_model=List[dict])
async def get_historical_data(district: str, year: int = 2024):
    if district not in DISTRICTS:
        raise HTTPException(status_code=404, detail="District not found")
    return generate_mock_historical(district, year)

@app.get("/v1/model/health")
async def get_model_health():
    return get_model_health_metrics()

@app.get("/v1/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now()}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
