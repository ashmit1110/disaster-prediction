import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Clock, Users, Activity, Check, Map as MapIcon, Send, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Alert as AlertType } from '../../types/index';

const AlertCard: React.FC<{ alert: AlertType }> = ({ alert }) => {
  const [expanded, setExpanded] = useState(false);
  const { setSelectedDistrict, setActiveTab } = useStore();

  const getTierColor = (tier: number) => {
    switch (tier) {
      case 1: return 'var(--danger)';
      case 2: return 'var(--warning)';
      case 3: return 'var(--moderate)';
      default: return 'var(--success)';
    }
  };

  return (
    <motion.div 
      layout
      className={`glass-panel alert-command-card tier-${alert.tier}`}
      style={{ borderLeft: `4px solid ${getTierColor(alert.tier)}`, marginBottom: '1rem', padding: '1rem' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="tier-badge" style={{ background: getTierColor(alert.tier), padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 800 }}>
            TIER {alert.tier}
          </div>
          <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>{new Date(alert.timestamp).toLocaleTimeString()}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: getTierColor(alert.tier) }}>82% Probability</span>
          <span className="status-indicator">NEW</span>
        </div>
      </div>

      <div style={{ margin: '1rem 0', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{alert.district_id} <span style={{ fontSize: '0.9rem', opacity: 0.5 }}>Bihar 🚩</span></h3>
          <p style={{ fontSize: '0.9rem', marginTop: '0.25rem' }}>{alert.description}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
           <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>⏱ Time to Event</p>
           <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{alert.time_to_event}</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem', fontSize: '0.8rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Users size={16} color="var(--primary)" />
          <span>~{alert.population_at_risk.toLocaleString()} residents affected</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Activity size={16} color="var(--primary)" />
          <span>ML Model v2.3.1 | XGBoost</span>
        </div>
      </div>

      <div className="alert-actions" style={{ display: 'flex', gap: '0.5rem' }}>
        <button className="btn-sm"><Check size={14} /> ACK</button>
        <button className="btn-sm btn-outline" onClick={() => { setSelectedDistrict(alert.district_id); setActiveTab('map'); }}>
          <MapIcon size={14} /> VIEW MAP
        </button>
        <button className="btn-sm btn-outline"><Send size={14} /> DISPATCH TEAM</button>
        <button className="btn-sm btn-outline"><FileText size={14} /> GENERATE SOP</button>
        <button className="btn-icon-sm" onClick={() => setExpanded(!expanded)}>
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden', marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}
          >
             <h4 style={{ fontSize: '0.8rem', marginBottom: '0.5rem' }}>SHAP Explanation Intensity</h4>
             <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <span className="source-tag">3-day Rain: 0.38</span>
                <span className="source-tag">River Level: 0.29</span>
                <span className="source-tag">Soil Moisture: 0.18</span>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const EnhancedAlertCenter: React.FC = () => {
  const { alerts } = useStore();
  const [filter, setFilter] = useState('ALL');

  const filteredAlerts = alerts.filter(a => {
    if (filter === 'ALL') return true;
    if (filter === 'EXTREME') return a.tier === 1;
    if (filter === 'HIGH') return a.tier === 2;
    if (filter === 'MODERATE') return a.tier === 3;
    return true;
  });

  return (
    <div className="alert-center-page" style={{ padding: '2rem', height: '100%', overflowY: 'auto' }}>
      <div className="alert-center-header" style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Alert Command Center</h1>
        <div className="filter-pills" style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
          {['ALL', 'EXTREME', 'HIGH', 'MODERATE', 'UNACKNOWLEDGED'].map(p => (
            <button 
              key={p} 
              className={`pill ${filter === p ? 'active' : ''}`}
              onClick={() => setFilter(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="alert-list">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map(alert => <AlertCard key={alert.alert_id} alert={alert} />)
        ) : (
          <div className="empty-state" style={{ textAlign: 'center', padding: '5rem 0', opacity: 0.5 }}>
             <AlertTriangle size={64} style={{ marginBottom: '1rem' }} />
             <h3>No {filter !== 'ALL' ? filter.toLowerCase() : ''} alerts found.</h3>
             <p>System is monitoring all hazard types in real-time.</p>
          </div>
        )}
      </div>

      <div className="alert-footer-stats glass-panel" style={{ position: 'sticky', bottom: 0, marginTop: '2rem', display: 'flex', justifyContent: 'space-between', padding: '0.75rem 1.5rem' }}>
        <div style={{ display: 'flex', gap: '2rem', fontSize: '0.8rem', fontWeight: 600 }}>
          <span style={{ color: 'var(--danger)' }}>{alerts.filter(a => a.tier === 1).length} EXTREME</span>
          <span style={{ color: 'var(--warning)' }}>{alerts.filter(a => a.tier === 2).length} HIGH</span>
          <span style={{ color: 'var(--moderate)' }}>{alerts.filter(a => a.tier === 3).length} MODERATE</span>
        </div>
        <div style={{ display: 'flex', gap: '2rem', fontSize: '0.8rem', opacity: 0.7 }}>
          <span>4 Acknowledged</span>
          <span>2 Teams Dispatched</span>
        </div>
      </div>
    </div>
  );
};

export default EnhancedAlertCenter;
