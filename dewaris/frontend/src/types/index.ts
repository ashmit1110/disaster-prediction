export interface Hazard {
  id: string;
  name: string;
  category: string;
  icon: string;
  color: string;
}

export interface RiskPrediction {
  district_id: string;
  hazard_type: string;
  risk_level: 'EXTREME' | 'HIGH' | 'MODERATE' | 'LOW' | 'UNKNOWN';
  score: number;
  tier: number;
  timestamp: string;
}

export interface Alert {
  alert_id: string;
  district_id: string;
  hazard_type: string;
  tier: number;
  level: string;
  description: string;
  population_at_risk: number;
  time_to_event: string;
  recommendations: string[];
  timestamp: string;
  status?: 'NEW' | 'ACKNOWLEDGED' | 'DISPATCHED' | 'RESOLVED';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: Date;
  read: boolean;
}

export interface ModelHealth {
  status: string;
  auc_roc: number[];
  drift_scores: Record<string, { status: string; score: number }>;
  feature_importance: { feature: string; value: number }[];
}

export interface HistoricalData {
  month: number;
  events: number;
  rainfall: number;
  anomaly: boolean;
}
