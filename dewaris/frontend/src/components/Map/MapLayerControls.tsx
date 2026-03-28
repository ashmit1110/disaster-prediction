import React, { useState } from 'react';
import { Layers, CloudRain, Users, Plus, Landmark, Globe, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';

const MapLayerControls: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { mapLayers, toggleMapLayer } = useStore();

  const LayerButton = ({ id, label, icon: Icon, active }: { id: keyof typeof mapLayers, label: string, icon: any, active: boolean }) => (
    <button 
      className={`layer-btn ${active ? 'active' : ''}`}
      onClick={() => toggleMapLayer(id)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        width: '100%',
        padding: '0.75rem',
        background: active ? 'rgba(96, 165, 250, 0.15)' : 'transparent',
        border: 'none',
        color: active ? '#60a5fa' : 'var(--text-muted)',
        cursor: 'pointer',
        fontSize: '0.8rem',
        fontWeight: 600,
        borderRadius: '6px',
        transition: 'all 0.2s',
        marginBottom: '4px'
      }}
    >
      <Icon size={16} />
      <span>{label}</span>
      <div style={{ marginLeft: 'auto' }}>
        {active ? <Eye size={14} color="#60a5fa" /> : <EyeOff size={14} opacity={0.3} />}
      </div>
    </button>
  );

  return (
    <div className="map-controls-wrapper" style={{ position: 'absolute', top: '2rem', left: '2rem', zIndex: 70 }}>
      <button 
        className="glass-panel" 
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          padding: '0.75rem', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem', 
          cursor: 'pointer',
          border: '1px solid var(--border)',
          background: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(8px)',
          borderRadius: '8px'
        }}
      >
        <Layers size={18} color="#60a5fa" />
        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#f8fafc' }}>HYPER-LOCAL LAYERS</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="glass-panel"
            style={{ 
              marginTop: '0.5rem', 
              width: '240px', 
              padding: '1rem', 
              display: 'flex', 
              flexDirection: 'column',
              background: 'rgba(15, 23, 42, 0.9)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)'
            }}
          >
            <LayerButton id="rainfall" label="Rainfall (72h)" icon={CloudRain} active={mapLayers.rainfall} />
            <LayerButton id="population" label="Population Density" icon={Users} active={mapLayers.population} />
            <LayerButton id="hospitals" label="Hospitals / Medical" icon={Plus} active={mapLayers.hospitals} />
            <LayerButton id="roads" label="Main Infrastructure" icon={Landmark} active={mapLayers.roads} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MapLayerControls;
