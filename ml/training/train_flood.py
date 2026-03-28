import pandas as pd
import numpy as np
import mlflow
import mlflow.xgboost
from xgboost import XGBClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report, f1_score
import os

def train_flood_model(data_path):
    # Set experiment name
    mlflow.set_experiment("DEWARIS_Flood_Prediction")
    
    # Load data
    df = pd.read_csv(data_path)
    
    # Feature selection
    features = ["rainfall_72h", "river_level_pct", "soil_moisture", "population_density"]
    X = df[features]
    y = df["target"]
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    with mlflow.start_run():
        # Parameters
        params = {
            "n_estimators": 100,
            "max_depth": 6,
            "learning_rate": 0.1,
            "objective": "multi:softprob",
            "num_class": 4,
            "random_state": 42
        }
        
        # Log parameters
        mlflow.log_params(params)
        
        # Train model
        model = XGBClassifier(**params)
        model.fit(X_train, y_train)
        
        # Predictions
        y_pred = model.predict(X_test)
        
        # Metrics
        acc = accuracy_score(y_test, y_pred)
        f1 = f1_score(y_test, y_pred, average="weighted")
        
        # Log metrics
        mlflow.log_metric("accuracy", acc)
        mlflow.log_metric("f1_weighted", f1)
        
        print(f"Accuracy: {acc:.4f}")
        print(f"F1 Score: {f1:.4f}")
        
        # Log model
        mlflow.xgboost.log_model(model, "model")
        
        # Save model locally for inference service
        os.makedirs("dewaris/ml/models", exist_ok=True)
        model.save_model("dewaris/ml/models/flood_model.json")
        
        print("Model training complete and logged to MLflow.")

if __name__ == "__main__":
    train_flood_model("dewaris/data/flood_training_data.csv")
