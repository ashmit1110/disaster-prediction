import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Users, Map as MapIcon, Activity, Database } from 'lucide-react';
import { useStore } from '../../store/useStore';

const StatCards: React.FC = () => {
  const { alerts, riskMap } = useStore();
  
  const extremeCount = alerts.filter(a => a.tier === 1).length;
  const highCount = alerts.filter(a => a.tier === 2).length;
  
  const stats = [
    {
      label: "Active Alerts",
      value: `${extremeCount} EXTREME, ${highCount} HIGH`,
      icon: <AlertTriangle size={20} />,
      color: extremeCount > 0 ? "var(--danger)" : "var(--warning)",
      glow: extremeCount > 0
    },
    {
      label: "Population at Risk",
      value: "4.2M people",
      icon: <Users size={20} />,
      color: "var(--primary)",
      animate: true
    },
    {
      label: "Districts Monitoring",
      value: `${riskMap.length > 0 ? riskMap.length : 700} / 700 online`,
      icon: <MapIcon size={20} />,
      color: "var(--success)"
    },
    {
      label: "Model Last Inference",
      value: "2 min ago",
      icon: <Activity size={20} />,
      color: "var(--success)"
    },
    {
      label: "Data Freshness",
      value: "IMD: 8 min | CWC: 3 min",
      icon: <Database size={20} />,
      color: "var(--success)"
    }
  ];

  return (
    <div className="stat-cards-row">
      {stats.map((stat, i) => (
        <motion.div 
          key={i}
          className={`stat-card ${stat.glow ? 'glow-red' : ''}`}
          whileHover={{ y: -5, scale: 1.02 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
        >
          <div className="stat-icon" style={{ color: stat.color }}>
            {stat.icon}
          </div>
          <div className="stat-info">
            <span className="stat-label">{stat.label}</span>
            <span className="stat-value">{stat.value}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatCards;
