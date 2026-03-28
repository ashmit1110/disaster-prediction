import React, { useEffect } from 'react';
import axios from 'axios';
import { useStore } from './store/useStore';
import { AnimatePresence, motion } from 'framer-motion';

// Layout Components
import Sidebar from './components/Layout/Sidebar';
import TopBar from './components/Layout/TopBar';

// Dashboard Components
import StatCards from './components/Dashboard/StatCards';
import IndiaMap from './components/Map/IndiaMap';
import TimeSlider from './components/Dashboard/TimeSlider';
import DistrictDetailPanel from './components/Dashboard/DistrictDetailPanel';
import MapLayerControls from './components/Map/MapLayerControls';

// Page Components
import EnhancedAlertCenter from './components/Alerts/EnhancedAlertCenter';
import DecisionSupport from './components/DSS/DecisionSupport';
import HistoricalAnalysis from './components/Analytics/HistoricalAnalysis';
import ModelHealth from './components/Analytics/ModelHealth';
import NotificationSystem from './components/Notifications/NotificationSystem';

const API_BASE = "http://localhost:8000/v1";

const App: React.FC = () => {
  const { 
    activeTab, 
    activeHazard, 
    setAlerts, 
    setRiskMap, 
    addNotification, 
    setActiveTab,
    selectedDistrict,
    setSelectedDistrict
  } = useStore();

  // Data Fetching Logic
  const fetchData = async () => {
    try {
      const [alertsRes, riskRes] = await Promise.all([
        axios.get(`${API_BASE}/alerts/active?hazard_type=${activeHazard}`),
        axios.get(`${API_BASE}/predict/risk?hazard_type=${activeHazard}`)
      ]);
      
      setAlerts(alertsRes.data);
      setRiskMap(riskRes.data);
      console.log("Synced Alerts:", alertsRes.data.length);
      console.log("Synced Risk Map:", riskRes.data.length);
      
      // Check for new high-severity alerts to notify
      const extremeAlert = alertsRes.data.find((a: any) => a.tier === 1);
      if (extremeAlert) {
        addNotification({
          title: "CRITICAL ALERT",
          message: `Extreme ${extremeAlert.hazard_type.replace('_', ' ')} risk in ${extremeAlert.district_id}!`,
          type: 'error'
        });
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      addNotification({
        title: "Sync Error",
        message: "Failed to fetch real-time data from DEWARIS Core.",
        type: 'warning'
      });
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000); // Sync every 30s
    return () => clearInterval(interval);
  }, [activeHazard]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'h') setActiveTab('map');
      if (e.key.toLowerCase() === 'a') setActiveTab('alerts');
      if (e.key.toLowerCase() === 'd') setActiveTab('dss');
      if (e.key === 'Escape') setSelectedDistrict(null);
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="dashboard-container">
      <TopBar />
      
      <div className="sidebar-content">
        <Sidebar />
        
        <main className="main-layout" style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column' }}>
          <NotificationSystem />
          
          <div className="page-content" style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
            <AnimatePresence mode="wait">
              {activeTab === 'map' && (
                <motion.div 
                  key="map"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ height: '100%', position: 'relative' }}
                >
                  <StatCards />
                  <IndiaMap />
                  <MapLayerControls />
                  <TimeSlider />
                  <DistrictDetailPanel />
                </motion.div>
              )}
              
              {activeTab === 'alerts' && (
                <motion.div key="alerts" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={{ height: '100%' }}>
                  <EnhancedAlertCenter />
                </motion.div>
              )}
              
              {activeTab === 'dss' && (
                <motion.div key="dss" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={{ height: '100%' }}>
                  <DecisionSupport />
                </motion.div>
              )}
              
              {activeTab === 'historical' && (
                <motion.div key="historical" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={{ height: '100%' }}>
                  <HistoricalAnalysis />
                </motion.div>
              )}
              
              {activeTab === 'model' && (
                <motion.div key="model" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={{ height: '100%' }}>
                  <ModelHealth />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
      
      <div className="footer-status" style={{ height: '30px', background: '#020617', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', padding: '0 1rem', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
        <span>CONNECTED TO CLUSTER: IND-EAST-04</span>
        <span style={{ marginLeft: '1rem' }}>ENCRYPTION: AES-256-GCM</span>
        <span style={{ marginLeft: 'auto' }}>DEWARIS v2.4.0-STABLE</span>
      </div>
    </div>
  );
};

export default App;
