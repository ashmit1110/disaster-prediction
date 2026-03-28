import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Play, RotateCcw, Truck, Map as MapIcon, FileText, Download, Send, ChevronRight, Activity, Zap } from 'lucide-react';
import { useStore } from '../../store/useStore';

const DecisionSupport: React.FC = () => {
  const { selectedDistrict } = useStore();
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<any>(null);
  const [rainfall, setRainfall] = useState(0);
  const [riverLevel, setRiverLevel] = useState(0);
  const [tempRise, setTempRise] = useState(0);

  const runSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setSimulationResult({
        impact: "3 additional districts flip to EXTREME risk.",
        popAtRisk: "+280,000"
      });
      setIsSimulating(false);
    }, 1500);
  };

  return (
    <div className="dss-page" style={{ padding: '2rem', height: '100%', overflowY: 'auto' }}>
      <div className="dss-header" style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Decision Support System</h1>
        <p style={{ color: 'var(--text-muted)' }}>Advanced simulation and resource optimization engine</p>
      </div>

      <div className="dss-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Section A: Scenario Simulation */}
        <div className="glass-panel dss-section">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Zap size={20} color="var(--primary)" />
            <h3 style={{ margin: 0 }}>Scenario Simulation (What-If)</h3>
          </div>
          <div className="simulation-controls" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="slider-group">
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                 <label>Rainfall increase</label>
                 <span>+{rainfall}%</span>
               </div>
               <input type="range" min="0" max="50" value={rainfall} onChange={(e) => setRainfall(parseInt(e.target.value))} style={{ width: '100%' }} />
            </div>
            <div className="slider-group">
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                 <label>River level rise</label>
                 <span>+{riverLevel}m</span>
               </div>
               <input type="range" min="0" max="2" step="0.1" value={riverLevel} onChange={(e) => setRiverLevel(parseFloat(e.target.value))} style={{ width: '100%' }} />
            </div>
            <div className="slider-group">
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                 <label>Temperature rise</label>
                 <span>+{tempRise}°C</span>
               </div>
               <input type="range" min="0" max="5" step="0.5" value={tempRise} onChange={(e) => setTempRise(parseFloat(e.target.value))} style={{ width: '100%' }} />
            </div>
            
            <button className="btn" onClick={runSimulation} disabled={isSimulating} style={{ width: '100%', marginTop: '1rem' }}>
              {isSimulating ? 'RUNNING SIMULATION...' : 'RUN SIMULATION'}
            </button>
            
            <AnimatePresence>
              {simulationResult && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-panel" 
                  style={{ background: 'rgba(234, 88, 12, 0.1)', border: '1px solid var(--warning)', marginTop: '1rem' }}
                >
                  <p style={{ fontWeight: 600, color: 'var(--warning)' }}>Simulation Results:</p>
                  <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>{simulationResult.impact}</p>
                  <p style={{ fontSize: '0.9rem' }}>Estimated additional population at risk: <span style={{ fontWeight: 700 }}>{simulationResult.popAtRisk}</span></p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Section B: Resource Allocation Optimizer */}
        <div className="glass-panel dss-section">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <Activity size={20} color="var(--primary)" />
            <h3 style={{ margin: 0 }}>Resource Allocation Optimizer</h3>
          </div>
          <div style={{ height: '300px', overflowY: 'auto' }}>
            <table style={{ width: '100%', fontSize: '0.8rem', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                  <th style={{ padding: '0.5rem' }}>District</th>
                  <th style={{ padding: '0.5rem' }}>Risk</th>
                  <th style={{ padding: '0.5rem' }}>Boats</th>
                  <th style={{ padding: '0.5rem' }}>Teams</th>
                </tr>
              </thead>
              <tbody>
                {['Patna', 'Darbhanga', 'Puri'].map((d, i) => (
                  <tr key={d} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.75rem 0.5rem' }}>{d}</td>
                    <td style={{ padding: '0.75rem 0.5rem' }}>
                       <span style={{ color: i === 0 ? 'var(--danger)' : 'var(--warning)', fontWeight: 700 }}>{i === 0 ? 'EXTREME' : 'HIGH'}</span>
                    </td>
                    <td style={{ padding: '0.75rem 0.5rem' }}>{15 + i * 5}</td>
                    <td style={{ padding: '0.75rem 0.5rem' }}>{4 + i}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="btn" style={{ width: '100%', marginTop: '1.5rem', background: 'var(--success)' }}>
            OPTIMIZE ALLOCATION
          </button>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '1rem' }}>
            Optimization complete in 1.2s — Coverage: 94% of at-risk population
          </p>
        </div>

        {/* Section C: Evacuation Route Planner */}
        <div className="glass-panel dss-section">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <MapIcon size={20} color="var(--primary)" />
            <h3 style={{ margin: 0 }}>Evacuation Route Planner</h3>
          </div>
          <div style={{ height: '250px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', position: 'relative', overflow: 'hidden' }}>
             {/* Mock Map Representation */}
             <div style={{ position: 'absolute', inset: '10%', border: '2px dashed rgba(255,255,255,0.1)' }}>
                {/* At-risk zones */}
                <div style={{ position: 'absolute', top: '20%', left: '20%', width: '40px', height: '40px', background: 'var(--danger)', opacity: 0.3, borderRadius: '50%' }} />
                {/* Routes */}
                <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
                   <line x1="20%" y1="20%" x2="80%" y2="80%" stroke="var(--success)" strokeWidth="2" strokeDasharray="5,5" />
                   <line x1="20%" y1="20%" x2="50%" y2="10%" stroke="var(--danger)" strokeWidth="2" strokeDasharray="5,5" />
                </svg>
             </div>
             <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span className="legend-item"><div className="dot" style={{ background: 'var(--success)' }} /> Safe Route</span>
                <span className="legend-item"><div className="dot" style={{ background: 'var(--danger)' }} /> Blocked</span>
             </div>
          </div>
          <button className="btn-outline" style={{ width: '100%', marginTop: '1rem', padding: '0.5rem', borderRadius: '4px', fontSize: '0.8rem', color: 'var(--primary)', border: '1px solid var(--primary)' }}>
            <Download size={14} /> EXPORT ROUTES AS PDF
          </button>
        </div>

        {/* Section D: Auto-Generated SOP */}
        <div className="glass-panel dss-section">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <FileText size={20} color="var(--primary)" />
            <h3 style={{ margin: 0 }}>Auto-Generated SOP</h3>
          </div>
          <div className="sop-preview" style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', fontSize: '0.8rem', lineHeight: 1.6 }}>
             <p style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Protocol: Flood Emergency - Tier 1</p>
             <ol style={{ paddingLeft: '1.25rem' }}>
                <li>Activate District EOC with immediate effect.</li>
                <li>Pre-deploy 15 rescue boats to Patna Sadar.</li>
                <li>Establish relief center at DAV School, Boring Road.</li>
                <li>Begin mandatory evacuation of Ward 1-12.</li>
             </ol>
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
             <button className="btn-outline" style={{ flex: 1, padding: '0.5rem', fontSize: '0.8rem', color: 'var(--primary)', border: '1px solid var(--primary)', borderRadius: '4px' }}>
               <Download size={14} /> DOWNLOAD PDF
             </button>
             <button className="btn" style={{ flex: 1, padding: '0.5rem', fontSize: '0.8rem' }}>
               <Send size={14} /> SEND TO COLLECTOR
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DecisionSupport;
