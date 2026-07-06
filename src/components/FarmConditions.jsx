import React from 'react';
import { Sun, CloudRain, AlertTriangle, Wind, Moon } from 'lucide-react';
import { translations } from '../utils/translations';

const FarmConditions = ({ sensorData, language }) => {
  const t = translations[language] || translations.en;
  const isNight = sensorData.sunlight === 'night';
  const rainDetected = sensorData.rain;
  const isDroughtRisk = sensorData.moisture < 25 && sensorData.temperature > 35;

  const conditions = [
    { 
      label: t.solarMode, 
      value: isNight ? t.lunarCycle : t.solarCapture, 
      icon: isNight ? <Moon size={20} /> : <Sun size={20} />, 
      color: isNight ? 'var(--secondary)' : 'var(--accent)',
      active: !isNight,
      desc: isNight ? 'Minimal irradiance' : 'Charging storage grids'
    },
    { 
      label: t.atmosphere, 
      value: rainDetected ? t.precipitation : t.dryClear, 
      icon: <CloudRain size={20} />, 
      color: 'var(--primary)',
      active: rainDetected,
      desc: rainDetected ? 'Increasing soil saturation' : 'Evapotranspiration stable'
    },
    { 
      label: t.droughtRisk, 
      value: isDroughtRisk ? t.critical : t.minimal, 
      icon: <AlertTriangle size={20} />, 
      color: 'var(--danger)',
      active: isDroughtRisk,
      desc: isDroughtRisk ? 'High stress detected' : 'Healthy hydration levels'
    },
    { 
      label: t.windProfile, 
      value: `${sensorData.windSpeed} km/h`, 
      icon: <Wind size={20} />, 
      color: 'var(--primary)',
      active: sensorData.windSpeed > 15,
      desc: 'No structural risk'
    }
  ];

  return (
    <div className="farm-conditions-scroller" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
      {conditions.map((c, i) => (
        <div key={i} className="glass-card" style={{ 
          display: 'flex', gap: '15px', padding: '20px',
          border: c.active ? `1px solid ${c.color}` : '1px solid var(--glass-border)',
          background: c.active ? `${c.color}05` : 'var(--bg-card)'
        }}>
          <div style={{ 
            width: '45px', height: '45px', borderRadius: '12px', 
            background: c.active ? c.color : 'rgba(255,255,255,0.05)', 
            color: c.active ? '#fff' : 'var(--text-dim)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: c.active ? `0 0 15px ${c.color}55` : 'none'
          }}>
            {c.icon}
          </div>
          <div>
             <div style={{ fontSize: '0.7rem', fontWeight: '800', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{c.label}</div>
             <div style={{ fontSize: '1.2rem', fontWeight: '900', color: 'var(--text-main)', margin: '4px 0' }}>{c.value}</div>
             <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontWeight: '500' }}>{c.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FarmConditions;
