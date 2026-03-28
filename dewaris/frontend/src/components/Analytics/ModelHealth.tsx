import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell
} from 'recharts';
import { Activity, ShieldCheck, Zap, AlertTriangle, Cpu } from 'lucide-react';

const aucData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  auc: 0.88 + Math.random() * 0.04
}));

const featureImportance = [
  { name: 'Rainfall (72h)', value: 0.38, color: 'var(--primary)' },
  { name: 'River Level', value: 0.29, color: 'var(--info)' },
  { name: 'Soil Moisture', value: 0.18, color: 'var(--success)' },
  { name: 'Upstream Runoff', value: 0.11, color: 'var(--warning)' },
  { name: 'Pop. Density', value: 0.04, color: 'var(--text-muted)' },
];

const driftData = [
  { feature: 'Rainfall (72h)', status: 'Stable', score: 0.02, p_value: 0.94 },
  { feature: 'River Level', status: 'Warning', score: 0.12, p_value: 0.04 },
  { feature: 'Max Temp', status: 'Stable', score: 0.01, p_value: 0.98 },
  { feature: 'Soil Moisture', status: 'Stable', score: 0.04, p_value: 0.85 },
];

const ModelHealth: React.FC = () => {
  return (
    <div className="model-health-page" style={{ padding: '2rem', height: '100%', overflowY: 'auto' }}>
      <div className="header" style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Model Health & Governance</h1>
        <p style={{ color: 'var(--text-muted)' }}>Real-time performance metrics for DEWARIS ML Core</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        <div className="glass-panel" style={{ height: '400px' }}>
          <h3 style={{ fontSize: '0.9rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={18} color="var(--primary)" /> AUC-ROC Stability (Last 30 Days)
          </h3>
          <ResponsiveContainer width="100%" height="80%">
            <LineChart data={aucData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={12} />
              <YAxis domain={[0.8, 1]} stroke="var(--text-muted)" fontSize={12} />
              <Tooltip 
                contentStyle={{ background: '#0f172a', border: '1px solid var(--border)', borderRadius: '8px' }}
                itemStyle={{ color: 'var(--text)' }}
              />
              <Line type="monotone" dataKey="auc" stroke="var(--primary)" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-panel">
          <h3 style={{ fontSize: '0.9rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={18} color="var(--success)" /> Performance Summary
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
             <div className="metric-row">
                <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>AVG PRECISION</span>
                <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>0.92</p>
             </div>
             <div className="metric-row">
                <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>F1-SCORE</span>
                <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>0.89</p>
             </div>
             <div className="metric-row">
                <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>LAST RETRAINED</span>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>14 Mar 2024</p>
             </div>
             <div className="metric-row" style={{ marginTop: 'auto' }}>
                <span className="status-indicator" style={{ display: 'inline-block', padding: '4px 8px', background: 'rgba(22, 163, 74, 0.1)', color: 'var(--success)', borderRadius: '4px', fontSize: '0.7rem' }}>
                   ● SYSTEM OPERATIONAL
                </span>
             </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div className="glass-panel">
          <h3 style={{ fontSize: '0.9rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Zap size={18} color="var(--primary)" /> Global Feature Importance (SHAP)
          </h3>
          <ResponsiveContainer width="100%" height={250}>
             <BarChart data={featureImportance} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" stroke="var(--text-muted)" fontSize={12} />
                <YAxis dataKey="name" type="category" stroke="var(--text-muted)" fontSize={12} width={100} />
                <Tooltip />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                   {featureImportance.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                   ))}
                </Bar>
             </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-panel">
           <h3 style={{ fontSize: '0.9rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Cpu size={18} color="var(--warning)" /> Data Drift Monitoring (PSI/KS)
          </h3>
          <table style={{ width: '100%', fontSize: '0.8rem', borderCollapse: 'collapse' }}>
             <thead>
               <tr style={{ textAlign: 'left', opacity: 0.6, borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '0.5rem' }}>Feature</th>
                  <th style={{ padding: '0.5rem' }}>Status</th>
                  <th style={{ padding: '0.5rem' }}>Drift Score</th>
               </tr>
             </thead>
             <tbody>
                {driftData.map(d => (
                   <tr key={d.feature} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.75rem 0.5rem' }}>{d.feature}</td>
                      <td style={{ padding: '0.75rem 0.5rem' }}>
                         <span style={{ 
                           color: d.status === 'Stable' ? 'var(--success)' : 'var(--warning)',
                           fontWeight: 700 
                         }}>{d.status}</span>
                      </td>
                      <td style={{ padding: '0.75rem 0.5rem' }}>{d.score}</td>
                   </tr>
                ))}
             </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ModelHealth;
