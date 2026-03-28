import pandas as pd
import numpy as np
from datetime import datetime, timedelta

def generate_flood_data(n_samples=5000):
    np.random.seed(42)
    
    # 700 districts in India
    district_ids = [f"D{str(i).zfill(3)}" for i in range(1, 701)]
    
    data = []
    base_date = datetime(2020, 1, 1)
    
    for _ in range(n_samples):
        district = np.random.choice(district_ids)
        days_offset = np.random.randint(0, 365 * 4) # 4 years of data
        timestamp = base_date + timedelta(days=days_offset)
        
        # Features
        rainfall_72h = np.random.gamma(2, 20) # accumulation
        river_level_pct = np.random.beta(2, 5) # 0-1
        soil_moisture = np.random.uniform(0.1, 0.9)
        population_density = np.random.randint(100, 20000)
        
        # Target: 0 (Low), 1 (Moderate), 2 (High), 3 (Extreme)
        # Logic for risk
        risk_score = (rainfall_72h * 0.5 + river_level_pct * 100 * 0.3 + soil_moisture * 20)
        
        if risk_score > 120:
            target = 3
        elif risk_score > 80:
            target = 2
        elif risk_score > 40:
            target = 1
        else:
            target = 0
            
        data.append({
            "district_id": district,
            "timestamp": timestamp,
            "rainfall_72h": rainfall_72h,
            "river_level_pct": river_level_pct,
            "soil_moisture": soil_moisture,
            "population_density": population_density,
            "target": target
        })
        
    return pd.DataFrame(data)

if __name__ == "__main__":
    df = generate_flood_data()
    df.to_csv("dewaris/data/flood_training_data.csv", index=False)
    print(f"Generated {len(df)} samples of flood training data.")
