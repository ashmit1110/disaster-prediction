import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

interface Alert {
  alert_id: string;
  district_id: string;
  tier: number;
  level: string;
  description: string;
  recommendations: string[];
  timestamp: string;
}

interface AlertFeedProps {
  alerts: Alert[];
  onSelectAlert: (districtId: string) => void;
}

const AlertFeed: React.FC<AlertFeedProps> = ({ alerts, onSelectAlert }) => {
  return (
    <div className="alert-feed">
      <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '1rem', letterSpacing: '0.05em' }}>Recent Alerts</h3>
      <AnimatePresence>
        {alerts.map((alert) => (
          <motion.div 
            key={alert.alert_id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className={`alert-card alert-tier-${alert.tier}`}
            onClick={() => onSelectAlert(alert.district_id)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 600, color: alert.tier === 1 ? 'var(--danger)' : 'var(--warning)' }}>{alert.level}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{new Date(alert.timestamp).toLocaleTimeString()}</span>
            </div>
            <p style={{ fontSize: '0.85rem', fontWeight: 500 }}>{alert.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--primary)' }}>
              View Actions <ChevronRight size={14} />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default AlertFeed;
