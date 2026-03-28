import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, Users, Activity, AlertTriangle, Plus, Home, ChevronRight, BarChart2 } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { RiskPrediction } from '../../types/index';

interface TabProps {
  id: string;
  label: string;
  active: boolean;
  onClick: () => void;
}

const Tab: React.FC<TabProps> = ({ label, active, onClick }) => (
  <div className={`tab ${active ? 'active' : ''}`} onClick={onClick}>
    {label}
  </div>
);

const DistrictDetailPanel: React.FC = () => {
  const { selectedDistrict, setSelectedDistrict, riskMap } = useStore();
  const [activeTab, setActiveTab] = useState('risk');

  if (!selectedDistrict) return null;

  const districtData = riskMap.find(r => r.district_id === selectedDistrict);
  const riskLevel = districtData?.risk_level || 'UNKNOWN';

  const shapData = [
    { label: "3-day Rainfall", value: 183, weight: 0.38, detail: "+2.3σ" },
    { label: "River Level", value: 94, weight: 0.29, detail: "94% Danger" },
    { label: "Soil Moisture", value: 85, weight: 0.18, detail: "Saturated" },
    { label: "Upstream Runoff", value: 60, weight: 0.11, detail: "High" },
    { label: "Historical Risk", value: 45, weight: 0.04, detail: "High Season" }
  ];

  return (
    <motion.div 
      initial={{ x: 400 }}
      animate={{ x: 0 }}
      exit={{ x: 400 }}
      className="district-detail-panel"
    >
      <div className="panel-header">
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{selectedDistrict}</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>State of Bihar</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className={`badge risk-${riskLevel.toLowerCase()}`} style={{ 
            background: `var(--${riskLevel.toLowerCase()})`,
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '0.7rem',
            fontWeight: 800
          }}>
            {riskLevel}
          </span>
          <button onClick={() => setSelectedDistrict(null)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="panel-tabs">
        <Tab id="risk" label="RISK ANALYSIS" active={activeTab === 'risk'} onClick={() => setActiveTab('risk')} />
        <Tab id="pop" label="POPULATION" active={activeTab === 'pop'} onClick={() => setActiveTab('pop')} />
        <Tab id="res" label="RESOURCES" active={activeTab === 'res'} onClick={() => setActiveTab('res')} />
      </div>
      <div className="panel-body">
        <AnimatePresence mode="wait">
          {activeTab === 'risk' && (
            <motion.div 
              key="risk" 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              style={{ display: 'flex', flexDirection: 'column', minHeight: 'min-content' }}
            >
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '0.9rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <BarChart2 size={16} /> SHAP Model Explanations
                </h3>
                {shapData.map((item, i) => (
                  <div key={i} className="shap-bar-row">
                    <div className="shap-label-row">
                      <span>{item.label} <span style={{ opacity: 0.5 }}>({item.detail})</span></span>
                      <span>{item.weight}</span>
                    </div>
                    <div className="shap-bar-container">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.weight * 100}%` }}
                        className="shap-bar-fill"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="glass-panel" style={{ fontSize: '0.85rem', lineHeight: 1.5 }}>
                <p>Alert triggered because 3-day rainfall (183mm) is 2.3× above seasonal average, coupled with upstream runoff levels that have increased by 15% in the last 12 hours.</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'pop' && (
            <motion.div 
              key="pop" 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              style={{ display: 'flex', flexDirection: 'column', minHeight: 'min-content' }}
            >
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                  <div className="glass-panel" style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Total Population</p>
                    <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>4.2M</p>
                  </div>
                  <div className="glass-panel" style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Elderly (60+)</p>
                    <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>12.4%</p>
                  </div>
               </div>
               
               <div className="stat-list">
                 <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                   <Plus size={18} color="var(--primary)" />
                   <span>8 Hospitals within 50km</span>
                 </div>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                   <Home size={18} color="var(--primary)" />
                   <span>Nearest Shelter: 4.2 km</span>
                 </div>
               </div>
               
               <div style={{ marginTop: '2rem' }}>
                  <h4 style={{ fontSize: '0.8rem', marginBottom: '1rem' }}>Composite Vulnerability Index (CVI)</h4>
                  <div style={{ height: '60px', background: 'linear-gradient(to right, var(--success), var(--warning), var(--danger))', borderRadius: '4px', position: 'relative' }}>
                     <motion.div 
                       initial={{ left: 0 }}
                       animate={{ left: '72%' }}
                       style={{ position: 'absolute', top: -5, width: '4px', height: '70px', background: 'white', boxShadow: '0 0 10px rgba(0,0,0,0.5)' }} 
                     />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginTop: '0.5rem' }}>
                    <span>RESILIENT</span>
                    <span>VULNERABLE</span>
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'res' && (
            <motion.div 
              key="res" 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              style={{ display: 'flex', flexDirection: 'column', minHeight: 'min-content' }}
            >
               <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="glass-panel">
                    <h4 style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Available Resources</h4>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Rescue Boats</span>
                      <span style={{ fontWeight: 700 }}>25</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                      <span>Relief Camps</span>
                      <span style={{ fontWeight: 700 }}>14/20 Cap</span>
                    </div>
                  </div>
                  
                  <div className="glass-panel" style={{ borderLeft: '4px solid var(--warning)' }}>
                    <h4 style={{ fontSize: '0.8rem', color: 'var(--warning)', marginBottom: '0.5rem' }}>Road Accessibility</h4>
                    <p style={{ fontSize: '0.8rem' }}>3 segments blocked on NH-31 due to waterlogging.</p>
                  </div>

                  <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <button className="btn" style={{ background: 'var(--danger)', width: '100%' }}>🚨 TRIGGER EVACUATION</button>
                    <button className="btn" style={{ background: 'var(--info)', width: '100%' }}>📋 GENERATE SOP</button>
                    <button className="btn-ghost" style={{ width: '100%', color: 'var(--primary)', border: '1px solid var(--primary)', padding: '0.6rem', borderRadius: '6px' }}>📦 ALLOCATE RESOURCES</button>
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default DistrictDetailPanel;
