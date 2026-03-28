export interface Alert {
  alert_id: string;
  district_id: string;
  tier: number;
  level: string;
  description: string;
  recommendations: string[];
  timestamp: string;
}

export interface RiskData {
  district_id: string;
  risk_level: string;
  score: number;
}
