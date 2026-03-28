import random
from datetime import datetime, timedelta

# Constants for Hazards
HAZARDS = {
    "riverine_flood": {"name": "Riverine Flood", "category": "FLOOD", "icon": "🌊", "color": "#0ea5e9"},
    "flash_flood": {"name": "Flash Flood", "category": "FLOOD", "icon": "⚡", "color": "#0ea5e9"},
    "urban_waterlogging": {"name": "Urban Waterlogging", "category": "FLOOD", "icon": "🏙️", "color": "#0ea5e9"},
    "coastal_flooding": {"name": "Coastal Flooding", "category": "FLOOD", "icon": "🌀", "color": "#0ea5e9"},
    "heatwave": {"name": "Heatwave", "category": "ATMOSPHERIC", "icon": "🌡️", "color": "#f59e0b"},
    "cyclone": {"name": "Cyclone", "category": "ATMOSPHERIC", "icon": "🌪️", "color": "#f59e0b"},
    "cold_wave": {"name": "Cold Wave", "category": "ATMOSPHERIC", "icon": "❄️", "color": "#3b82f6"},
    "thunderstorm": {"name": "Thunderstorm / Lightning", "category": "ATMOSPHERIC", "icon": "🌩️", "color": "#f59e0b"},
    "landslide": {"name": "Landslide", "category": "GEOLOGICAL", "icon": "⛰️", "color": "#8b4513"},
    "earthquake": {"name": "Earthquake", "category": "GEOLOGICAL", "icon": "🏔️", "color": "#8b4513"},
    "drought": {"name": "Drought", "category": "GEOLOGICAL", "icon": "🏜️", "color": "#f59e0b"},
    "multi_hazard": {"name": "Multi-Hazard", "category": "COMPOUND", "icon": "☠️", "color": "#ef4444"},
}

DISTRICTS = [
    # Bihar (Flood prone)
    "Patna", "Darbhanga", "Muzaffarpur", "Samastipur", "Katihar", "Saharsa",
    # Assam (Flood prone)
    "Guwahati", "Dibrugarh", "Jorhat", "Silchar",
    # Odisha (Cyclone prone)
    "Bhubaneswar", "Cuttack", "Puri", "Balasore",
    # Heatwave prone
    "Nagpur", "Chandrapur", "Jhansi", "Banda", "Barmer", "Jaisalmer", "Phalodi",
    # Others
    "Delhi", "Mumbai", "Kolkata", "Chennai", "Bangalore", "Hyderabad"
]

def get_hazard_weighted_risk(district, hazard_type):
    """Returns a realistic risk score based on district and seasonal factors."""
    month = datetime.now().month
    base_risk = random.random() * 0.4
    
    # Seasonal weights
    if hazard_type in ["riverine_flood", "flash_flood", "urban_waterlogging"]:
        if 6 <= month <= 9: # Monsoon
            base_risk += 0.4
        if district in ["Patna", "Darbhanga", "Muzaffarpur", "Guwahati", "Dibrugarh"]:
            base_risk += 0.2
            
    if hazard_type == "heatwave":
        if 3 <= month <= 6: # Summer
            base_risk += 0.5
        if district in ["Nagpur", "Jhansi", "Barmer", "Jaisalmer", "Phalodi"]:
            base_risk += 0.2
            
    if hazard_type == "cyclone":
        if district in ["Bhubaneswar", "Puri", "Balasore", "Chennai"]:
            base_risk += 0.3
            
    return min(base_risk, 0.99)

def evaluate_alert_tier(risk_score, cvi=0.5):
    """Determines alert tier based on risk and vulnerability."""
    if risk_score > 0.8:
        return 1, "EXTREME"
    elif risk_score > 0.6:
        return 2, "HIGH"
    elif risk_score > 0.4:
        return 3, "MODERATE"
    else:
        return 4, "LOW"

def generate_mock_historical(district, year):
    """Generates 10-year mock historical trends."""
    data = []
    for m in range(1, 13):
        data.append({
            "month": m,
            "events": random.randint(0, 5) if 6 <= m <= 9 else random.randint(0, 1),
            "rainfall": random.randint(50, 400) if 6 <= m <= 9 else random.randint(0, 50),
            "anomaly": random.random() > 0.8
        })
    return data

def get_model_health_metrics():
    """Mock model health data."""
    return {
        "status": "OPERATIONAL",
        "auc_roc": [0.85 + (random.random() * 0.05) for _ in range(30)],
        "drift_scores": {
            "rainfall_72h": {"status": "Normal", "score": 0.04},
            "river_level": {"status": "Watch", "score": 0.12},
            "temp_max": {"status": "Normal", "score": 0.02}
        },
        "feature_importance": [
            {"feature": "Rainfall (72h)", "value": 0.38},
            {"feature": "River Level", "value": 0.29},
            {"feature": "Soil Moisture", "value": 0.18},
            {"feature": "Upstream Runoff", "value": 0.11},
            {"feature": "Historical Risk", "value": 0.04}
        ]
    }

def simulate_resource_allocation(district_id):
    """Optimized resource allocation mock."""
    return {
        "district_id": district_id,
        "allocated_resources": {
            "boats": random.randint(5, 50),
            "teams": random.randint(2, 10),
            "food_packets": random.randint(500, 5000),
            "medical_kits": random.randint(100, 1000),
            "shelter_kits": random.randint(20, 200)
        },
        "estimated_arrival_hours": random.randint(2, 12),
        "status": "OPTIMIZED"
    }

def get_sop_recommendations(tier):
    """Returns prioritized SOP actions based on tier."""
    if tier == 1:
        return [
            "Activate emergency EOC",
            "Order mandatory evacuation of Zone A",
            "Pre-position NDRF rescue teams",
            "Establish temporary medical camps"
        ]
    elif tier == 2:
        return [
            "Issue public warning bulletins",
            "Stockpile essential supplies",
            "Monitor embankments 24/7",
            "Identify vulnerable households"
        ]
    return ["Stay tuned to official updates", "Prepare emergency kits"]
