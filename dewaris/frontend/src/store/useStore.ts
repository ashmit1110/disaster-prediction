import { create } from 'zustand';
import { Alert, RiskPrediction, Hazard, Notification } from '../types/index';

interface AppState {
  // Navigation & UI
  activeTab: 'map' | 'alerts' | 'dss' | 'historical' | 'model';
  isSidebarCollapsed: boolean;
  
  // Data State
  activeHazard: string;
  selectedDistrict: string | null;
  timeStep: number; // 0-12 (0 to 72h)
  isPlaying: boolean;
  
  // Real-time Data
  alerts: Alert[];
  riskMap: RiskPrediction[];
  notifications: Notification[];
  lastSync: Date;
  mapLayers: {
    rainfall: boolean;
    population: boolean;
    hospitals: boolean;
    roads: boolean;
  };
  
  // Actions
  setActiveTab: (tab: AppState['activeTab']) => void;
  toggleSidebar: () => void;
  setHazard: (hazard: string) => void;
  setSelectedDistrict: (district: string | null) => void;
  setTimeStep: (step: number) => void;
  togglePlay: () => void;
  setAlerts: (alerts: Alert[]) => void;
  setRiskMap: (riskMap: RiskPrediction[]) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  toggleMapLayer: (layer: keyof AppState['mapLayers']) => void;
}

export const useStore = create<AppState>((set) => ({
  activeTab: 'map',
  isSidebarCollapsed: false,
  activeHazard: 'riverine_flood',
  selectedDistrict: null,
  timeStep: 0,
  isPlaying: false,
  alerts: [],
  riskMap: [],
  notifications: [],
  lastSync: new Date(),
  mapLayers: {
    rainfall: true,
    population: false,
    hospitals: true,
    roads: false
  },

  setActiveTab: (tab) => set({ activeTab: tab }),
  toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
  setHazard: (hazard) => set({ activeHazard: hazard }),
  setSelectedDistrict: (district) => set({ selectedDistrict: district }),
  setTimeStep: (step) => set({ timeStep: step }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setAlerts: (alerts) => set({ alerts, lastSync: new Date() }),
  setRiskMap: (riskMap) => set({ riskMap }),
  
  addNotification: (n) => set((state) => ({
    notifications: [
      { ...n, id: Math.random().toString(36).substr(2, 9), timestamp: new Date(), read: false },
      ...state.notifications.slice(0, 9)
    ]
  })),
  
  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
  })),
  
  toggleMapLayer: (layer) => set((state) => ({
    mapLayers: { ...state.mapLayers, [layer]: !state.mapLayers[layer] }
  }))
}));
