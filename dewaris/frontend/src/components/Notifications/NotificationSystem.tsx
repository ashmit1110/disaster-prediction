import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Info, AlertTriangle, X, CheckCircle } from 'lucide-react';
import { useStore } from '../../store/useStore';

const NotificationSystem: React.FC = () => {
  const { notifications, markNotificationRead } = useStore();

  // Play sound effect when a new notification arrives
  useEffect(() => {
    if (notifications.length > 0 && !notifications[0].read) {
      // In a real environment, you'd use a real audio file
      console.log("🔊 Ping: New disaster alert notification arrived.");
    }
  }, [notifications]);

  return (
    <div className="notification-container" style={{ position: 'fixed', top: '50px', right: '20px', zIndex: 200, display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '320px' }}>
      <AnimatePresence>
        {notifications.filter(n => !n.read).map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            className={`glass-panel notification-toast ${n.type}`}
            style={{ 
              padding: '1rem', 
              borderLeft: `4px solid var(--${n.type === 'error' ? 'danger' : n.type === 'warning' ? 'warning' : 'info'})`,
              display: 'flex',
              gap: '1rem',
              alignItems: 'flex-start',
              position: 'relative'
            }}
          >
            <div className="notification-icon">
              {n.type === 'error' ? <AlertTriangle size={18} color="var(--danger)" /> : 
               n.type === 'warning' ? <AlertTriangle size={18} color="var(--warning)" /> : 
               <Info size={18} color="var(--info)" />}
            </div>
            <div className="notification-content">
              <h4 style={{ fontSize: '0.85rem', fontWeight: 700, margin: 0 }}>{n.title}</h4>
              <p style={{ fontSize: '0.75rem', marginTop: '0.25rem', opacity: 0.8 }}>{n.message}</p>
              <span style={{ fontSize: '0.65rem', marginTop: '0.5rem', display: 'block', opacity: 0.5 }}>
                {n.timestamp.toLocaleTimeString()}
              </span>
            </div>
            <button 
              onClick={() => markNotificationRead(n.id)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: 0 }}
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default NotificationSystem;
