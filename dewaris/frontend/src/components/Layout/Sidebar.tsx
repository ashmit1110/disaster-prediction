import React from 'react';
import { 
  BarChart2, 
  AlertCircle, 
  Map as MapIcon, 
  Shield, 
  History, 
  Activity, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  User,
  Settings
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';

const Sidebar: React.FC = () => {
  const { isSidebarCollapsed, toggleSidebar, activeTab, setActiveTab, alerts } = useStore();

  const menuItems = [
    { id: 'map', label: 'Risk Map', icon: MapIcon },
    { id: 'alerts', label: 'Alert Center', icon: AlertCircle, badge: alerts.length },
    { id: 'dss', label: 'Decision Support', icon: Shield },
    { id: 'historical', label: 'Historical Data', icon: History },
    { id: 'model', label: 'Model Health', icon: Activity },
  ];

  return (
    <motion.div 
      animate={{ width: isSidebarCollapsed ? 64 : 280 }}
      className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}
    >
      <div className="sidebar-header" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: isSidebarCollapsed ? 'center' : 'space-between' }}>
        {!isSidebarCollapsed && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>D</div>
            <span style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.02em' }}>DEWARIS</span>
          </div>
        )}
        <button 
          onClick={toggleSidebar} 
          style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
        >
          {isSidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className="sidebar-nav" style={{ flex: 1, padding: '0 0.75rem' }}>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as any)}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.75rem',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === item.id ? 'rgba(14, 165, 233, 0.1)' : 'transparent',
              color: activeTab === item.id ? 'var(--primary)' : 'var(--text-muted)',
              cursor: 'pointer',
              marginBottom: '0.25rem',
              position: 'relative',
              transition: 'all 0.2s'
            }}
          >
            <item.icon size={20} style={{ minWidth: 20 }} />
            {!isSidebarCollapsed && <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.label}</span>}
            {item.badge && !isSidebarCollapsed && (
              <span style={{ 
                marginLeft: 'auto', 
                background: 'var(--danger)', 
                color: 'white', 
                fontSize: '0.65rem', 
                padding: '2px 6px', 
                borderRadius: '10px',
                fontWeight: 700
              }}>
                {item.badge}
              </span>
            )}
            {activeTab === item.id && (
              <motion.div 
                layoutId="active-pill"
                style={{ position: 'absolute', left: -12, width: 4, height: 20, background: 'var(--primary)', borderRadius: '0 4px 4px 0' }} 
              />
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer" style={{ padding: '1.5rem', borderTop: '1px solid var(--border)' }}>
        {!isSidebarCollapsed && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
             <div style={{ width: 36, height: 36, background: '#1e293b', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={18} />
             </div>
             <div>
                <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>Ashmit S.</p>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Administrator</p>
             </div>
          </div>
        )}
        <div style={{ display: 'flex', justifyContent: isSidebarCollapsed ? 'center' : 'space-between', color: 'var(--text-muted)' }}>
           <Settings size={18} style={{ cursor: 'pointer' }} />
           {!isSidebarCollapsed && <LogOut size={18} style={{ cursor: 'pointer' }} />}
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;
