import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';

const TopBar: React.FC = () => {
  const [time, setTime] = useState(new Date());
  const { lastSync } = useStore();
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatIST = (date: Date) => {
    return date.toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="top-bar">
      <div className="top-bar-left">
        <span className="live-clock">{formatIST(time)} IST</span>
      </div>
      
      <div className="top-bar-center">
        <span className="system-status">
          SYSTEM STATUS: <span className="status-indicator">OPERATIONAL ●</span>
        </span>
      </div>
      
      <div className="top-bar-right">
        <span className="data-source">IMD DATA: <span className="source-live">LIVE ●</span></span>
        <span className="divider">|</span>
        <span className="data-source">CWC DATA: <span className="source-live">LIVE ●</span></span>
        <span className="divider">|</span>
        <span className="sync-time">Last sync: {Math.floor((new Date().getTime() - lastSync.getTime()) / 60000)}m ago</span>
        <div className="user-badge">
          DISTRICT COLLECTOR — PATNA
        </div>
      </div>
    </div>
  );
};

export default TopBar;
