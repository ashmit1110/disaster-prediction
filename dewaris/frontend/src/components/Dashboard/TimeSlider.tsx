import React, { useEffect, useRef } from 'react';
import { Play, Pause, FastForward } from 'lucide-react';
import { useStore } from '../../store/useStore';

const TimeSlider: React.FC = () => {
  const { timeStep, setTimeStep, isPlaying, togglePlay } = useStore();
  const playInterval = useRef<any>(null);

  useEffect(() => {
    if (isPlaying) {
      playInterval.current = setInterval(() => {
        setTimeStep((timeStep + 1) % 13);
      }, 1000);
    } else {
      clearInterval(playInterval.current);
    }
    return () => clearInterval(playInterval.current);
  }, [isPlaying, timeStep, setTimeStep]);

  const steps = [
    "NOW", "+6H", "+12H", "+18H", "+24H", "+30H", "+36H", "+42H", "+48H", "+54H", "+60H", "+66H", "+72H"
  ];

  return (
    <div className="time-slider-container glass-panel">
      <div className="time-slider-header">
        <h3 style={{ fontSize: '0.8rem', fontWeight: 600 }}>72-HOUR FORECAST TIMELINE</h3>
        <span className="current-step-label">{steps[timeStep]}</span>
      </div>
      
      <div className="slider-controls">
        <button className="play-btn" onClick={togglePlay}>
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>
        
        <div className="slider-track-wrapper">
          <input 
            type="range" 
            min="0" 
            max="12" 
            step="1" 
            value={timeStep} 
            onChange={(e) => setTimeStep(parseInt(e.target.value))}
            className="forecast-slider"
          />
          <div className="slider-labels">
             {steps.map((label, i) => (
               (i % 2 === 0 || i === 0 || i === 12) && (
                 <span key={i} className={`slider-label ${timeStep === i ? 'active' : ''}`}>
                   {label}
                 </span>
               )
             ))}
          </div>
          <div className="slider-gradient-overlay" />
        </div>
      </div>
    </div>
  );
};

export default TimeSlider;
