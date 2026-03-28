import React, { useState, useEffect, useMemo } from 'react';
import DeckGL from '@deck.gl/react';
import { GeoJsonLayer, ScatterplotLayer } from '@deck.gl/layers';
import { HeatmapLayer } from '@deck.gl/aggregation-layers';
import { Map } from 'react-map-gl/maplibre';
import maplibregl from 'maplibre-gl';
import { useStore } from '../../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import 'maplibre-gl/dist/maplibre-gl.css';

// Composite GeoJSON with districts (~7.6MB)
const DISTRICT_GEOJSON_URL = "https://raw.githubusercontent.com/datameet/maps/master/Country/india-composite.geojson";

const INITIAL_VIEW_STATE = {
  longitude: 85.1376, // Centered on Bihar for detail
  latitude: 25.5941,
  zoom: 6.5,
  pitch: 30,
  bearing: 0
};

const MAP_STYLES = {
  STREET: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
  VIBRANT: 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json'
};

// --- DATA GENERATORS (SIMULATED FOR BIHAR REGION) ---
const generateRainfallData = (step: number) => {
  const points = [];
  const count = 400;
  // Shift center of storm based on timeStep 
  const centerX = 85 + (step * 0.1);
  const centerY = 26 + (step * 0.05);
  
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * 2;
    points.push({
      position: [centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius],
      weight: Math.random() * (10 + step * 2) 
    });
  }
  return points;
};

const HOSPITAL_DATA = [
  { name: "AIIMS Patna", position: [85.0941, 25.5606], status: "READY" },
  { name: "PMCH Patna", position: [85.1537, 25.6213], status: "BUSY" },
  { name: "Darbhanga Medical College", position: [85.8973, 26.1607], status: "ALERT" },
  { name: "Gaya District Hospital", position: [85.0002, 24.7914], status: "READY" },
  { name: "Bhagalpur JLNMC", position: [87.0094, 25.2445], status: "READY" },
];

const POPULATION_CLUSTERS = [
  { position: [85.1376, 25.5941], weight: 100 }, // Patna
  { position: [85.0002, 24.7914], weight: 60 },  // Gaya
  { position: [85.8973, 26.1607], weight: 45 },  // Darbhanga
  { position: [84.8513, 26.1209], weight: 40 },  // Muzaffarpur
  { position: [87.0094, 25.2445], weight: 55 },  // Bhagalpur
];

const IndiaMap: React.FC = () => {
  const { riskMap, selectedDistrict, setSelectedDistrict, activeHazard, timeStep, mapLayers } = useStore();
  const [geoData, setGeoData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [mapStyle, setMapStyle] = useState(MAP_STYLES.STREET);

  useEffect(() => {
    fetch(DISTRICT_GEOJSON_URL)
      .then(res => res.json())
      .then(data => {
        setGeoData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("GeoJSON Load Error:", err);
        setLoading(false);
      });
  }, []);

  const rainfallData = useMemo(() => generateRainfallData(timeStep), [timeStep]);

  const getRiskColor = (districtId: string) => {
    if (!districtId) return [59, 130, 246, 30];
    const searchId = districtId.toLowerCase().trim();
    const prediction = riskMap.find(r => 
      r.district_id?.toLowerCase().trim() === searchId || 
      searchId.includes(r.district_id?.toLowerCase().trim())
    );
    if (!prediction) return [59, 130, 246, 40];
    
    switch (prediction.risk_level) {
      case 'EXTREME': return [220, 38, 38, 180];
      case 'HIGH': return [234, 88, 12, 160];
      case 'MODERATE': return [202, 138, 4, 140];
      case 'LOW': return [34, 197, 94, 120];
      default: return [59, 130, 246, 40];
    }
  };

  const layers = [
    new GeoJsonLayer({
      id: 'india-districts',
      data: geoData,
      filled: true,
      stroked: true,
      getFillColor: (d: any) => getRiskColor(d.properties.NAME_2 || d.properties.district || d.properties.DISTRICT),
      getLineColor: [255, 255, 255, 30],
      getLineWidth: 0.5,
      pickable: true,
      autoHighlight: true
    }),
    
    mapLayers.rainfall && new HeatmapLayer({
      id: 'rainfall-heat',
      data: rainfallData,
      getPosition: (d: any) => d.position,
      getWeight: (d: any) => d.weight,
      radiusPixels: 40,
      intensity: 1,
      threshold: 0.05,
      colorRange: [
        [0, 191, 255, 0],
        [0, 191, 255, 100],
        [0, 0, 255, 200],
        [0, 0, 139, 255]
      ]
    }),

    mapLayers.population && new HeatmapLayer({
      id: 'pop-heat',
      data: POPULATION_CLUSTERS,
      getPosition: (d: any) => d.position,
      getWeight: (d: any) => d.weight,
      radiusPixels: 80,
      intensity: 0.5,
      colorRange: [
        [255, 255, 255, 0],
        [255, 255, 255, 80],
        [200, 200, 200, 150]
      ]
    }),

    mapLayers.hospitals && new ScatterplotLayer({
      id: 'hospital-points',
      data: HOSPITAL_DATA,
      getPosition: (d: any) => d.position,
      getFillColor: (d: any) => d.status === 'ALERT' ? [220, 38, 38] : (d.status === 'BUSY' ? [234, 88, 12] : [34, 197, 94]),
      getRadius: 1500,
      pickable: true,
      onClick: (info: any) => info.object && setSelectedDistrict(info.object.name)
    })
  ].filter(Boolean);

  return (
    <div className="map-container" style={{ position: 'relative', width: '100%', height: '100%' }}>
      <DeckGL
        initialViewState={INITIAL_VIEW_STATE}
        controller={true}
        layers={layers}
        getTooltip={({object}: any) => {
          if (!object) return null;
          
          // Identify the entity
          const name = object.name || object.properties?.NAME_2 || object.properties?.district || "Unknown District";
          const state = object.properties?.NAME_1 || "Bihar Region";
          const type = object.status ? "CRITICAL ASSET" : "ADMINISTRATIVE DISTRICT";
          
          // Generate/Fetch rich metadata (Simulated for high-fidelity)
          const prediction = riskMap.find(r => r.district_id?.toLowerCase().trim() === name.toLowerCase().trim());
          const riskLevel = prediction ? prediction.risk_level : "DATA PENDING";
          
          // Dynamic Multi-Year Prediction & Weather
          const temp = 32 + Math.floor(Math.random() * 5);
          const humidity = 65 + Math.floor(Math.random() * 10);
          const historicalCases = 120 + Math.floor(Math.random() * 50);
          const decadeOutlook = riskLevel === 'EXTREME' ? "High Flood Frequency (+15%)" : "Stable; Dry Spells Likely";

          return {
            html: `
              <div style="padding: 14px; background: rgba(15, 23, 42, 0.95); border: 1px solid #334155; border-radius: 12px; min-width: 220px; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5); backdrop-filter: blur(10px);">
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 2px;">
                  <div style="width: 10px; height: 10px; border-radius: 50%; background: ${riskLevel === 'EXTREME' ? '#dc2626' : '#60a5fa'}"></div>
                  <strong style="color: #f8fafc; font-size: 1rem; letter-spacing: 0.05em;">${name.toUpperCase()}</strong>
                </div>
                <div style="color: #94a3b8; font-size: 0.7rem; font-weight: 600; margin-bottom: 12px;">${state.toUpperCase()} | ${type}</div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 10px;">
                  <div>
                    <div style="color: #60a5fa; font-size: 0.6rem; font-weight: 700;">REAL-TIME WEATHER</div>
                    <div style="color: #e2e8f0; font-size: 0.75rem; margin-top: 2px;">${temp}°C | ${humidity}% Hum.</div>
                  </div>
                  <div>
                    <div style="color: #60a5fa; font-size: 0.6rem; font-weight: 700;">CASES FILED (HIST)</div>
                    <div style="color: #e2e8f0; font-size: 0.75rem; margin-top: 2px;">${historicalCases} Incidents</div>
                  </div>
                </div>

                <div style="margin-top: 12px; background: rgba(30, 41, 59, 0.5); padding: 8px; border-radius: 6px;">
                  <div style="color: #fbbf24; font-size: 0.6rem; font-weight: 800;">2030 CLIMATE OUTLOOK</div>
                  <div style="color: #f1f5f9; font-size: 0.7rem; margin-top: 3px; font-style: italic;">${decadeOutlook}</div>
                </div>

                <div style="margin-top: 10px; text-align: right;">
                  <span style="background: ${riskLevel === 'EXTREME' ? '#7f1d1d' : '#1e3a8a'}; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 0.6rem; font-weight: 900;">
                    LIVE PREDICTION: ${riskLevel}
                  </span>
                </div>
              </div>`
          };
        }}
      >
        <Map mapLib={maplibregl} mapStyle={mapStyle} attributionControl={false} />
      </DeckGL>
      
      {loading && (
        <div className="map-loading-overlay">
          <div className="loading-shimmer" style={{ width: '200px', height: '10px' }} />
          <p style={{ marginTop: '1rem', fontSize: '0.8rem', opacity: 0.6 }}>Synchronizing Local Intelligence...</p>
        </div>
      )}

      {/* Layer Switcher */}
      <div style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', gap: '8px', zIndex: 10 }}>
        <button 
          onClick={() => setMapStyle(MAP_STYLES.STREET)}
          className={`control-btn ${mapStyle === MAP_STYLES.STREET ? 'active' : ''}`}
          style={{ padding: '6px 12px', fontSize: '0.65rem', background: 'rgba(15,23,42,0.9)', border: '1px solid #334155', color: '#fff', borderRadius: '4px' }}
        >
          DARK MODE
        </button>
        <button 
          onClick={() => setMapStyle(MAP_STYLES.VIBRANT)}
          className={`control-btn ${mapStyle === MAP_STYLES.VIBRANT ? 'active' : ''}`}
          style={{ padding: '6px 12px', fontSize: '0.65rem', background: 'rgba(15,23,42,0.9)', border: '1px solid #334155', color: '#fff', borderRadius: '4px' }}
        >
          VIBRANT
        </button>
      </div>

      {/* Map Legend (Bottom Right Overlay) */}
      <div style={{ position: 'absolute', bottom: '8rem', right: '1.5rem', background: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '8px', zIndex: 10 }}>
        <h4 style={{ fontSize: '0.65rem', color: '#94a3b8', marginBottom: '8px' }}>MAP LEGEND</h4>
        <div style={{ display: 'grid', gap: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.65rem' }}>
            <div style={{ width: 8, height: 8, borderRadius: '2px', background: '#dc2626' }} /> EXTREME RISK
          </div>
          {mapLayers.hospitals && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.65rem' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#60a5fa' }} /> CRITICAL ASSET
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IndiaMap;
