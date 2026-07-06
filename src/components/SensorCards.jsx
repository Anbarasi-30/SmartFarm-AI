import React from 'react';
import { Droplets, Thermometer, Wind, Power, Activity, Sparkles, Bot } from 'lucide-react';
import { translations } from '../utils/translations';

const SensorCards = ({ irrigationOn, setIrrigationOn, inputMode, setInputMode, sensorData, setSensorData, isAutoMode, setIsAutoMode, language }) => {
  const t = translations[language] || translations.en;
  
  const updateValue = (key, val) => {
    setSensorData(prev => ({ ...prev, [key]: Number(val) }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Mode Selector */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={() => setInputMode('sensor')}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              border: '1px solid ' + (inputMode === 'sensor' ? 'var(--primary)' : 'var(--glass-border)'),
              background: inputMode === 'sensor' ? 'var(--primary-glow)' : 'transparent',
              color: inputMode === 'sensor' ? 'var(--primary)' : 'var(--text-dim)',
              fontSize: '0.75rem',
              fontWeight: '800',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
          >
            {t.sensorFeed}
          </button>
          <button 
            onClick={() => setInputMode('manual')}
            style={{
              padding: '8px 20px',
              borderRadius: '20px',
              border: '1px solid ' + (inputMode === 'manual' ? 'var(--primary)' : 'var(--glass-border)'),
              background: inputMode === 'manual' ? 'var(--primary-glow)' : 'transparent',
              color: inputMode === 'manual' ? 'var(--primary)' : 'var(--text-dim)',
              fontSize: '0.75rem',
              fontWeight: '800',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
          >
            {t.manualOverride}
          </button>
        </div>

        <button 
          onClick={() => setIsAutoMode(!isAutoMode)}
          style={{
            padding: '8px 24px',
            borderRadius: '20px',
            border: '1px solid ' + (isAutoMode ? 'var(--accent)' : 'var(--glass-border)'),
            background: isAutoMode ? 'rgba(241, 196, 15, 0.1)' : 'transparent',
            color: isAutoMode ? 'var(--accent)' : 'var(--text-dim)',
            fontSize: '0.75rem',
            fontWeight: '800',
            cursor: 'pointer',
            transition: 'all 0.3s',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Sparkles size={14} color={isAutoMode ? 'var(--accent)' : 'var(--text-dim)'} />
          {t.autoMode}: {isAutoMode ? t.active : t.off}
        </button>
      </div>

      <div className="sensor-cards-scroller" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
        
        {/* Soil Moisture */}
        <div className="glass-card" style={{ position: 'relative', border: inputMode === 'manual' ? '1px dashed var(--secondary)' : '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-dim)', marginBottom: '15px' }}>
            <Droplets size={18} color="var(--secondary)" />
            <span style={{ fontSize: '0.8rem', fontWeight: '800', letterSpacing: '1px' }}>{t.soilMoisture}</span>
          </div>
          
          {inputMode === 'manual' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input 
                type="range" 
                min="0" max="100" 
                value={sensorData.moisture} 
                onChange={(e) => updateValue('moisture', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--secondary)' }}
              />
              <span style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--secondary)' }}>{sensorData.moisture}%</span>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
              <span style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--text-main)' }}>{sensorData.moisture}<span style={{ fontSize: '1.2rem', opacity: 0.5 }}>%</span></span>
              <span className="status-badge healthy">{t.optimal}</span>
            </div>
          )}
          
          <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', marginTop: '20px', overflow: 'hidden' }}>
            <div style={{ width: `${sensorData.moisture}%`, height: '100%', background: 'var(--secondary)', boxShadow: '0 0 10px var(--secondary)' }}></div>
          </div>
        </div>

        {/* Temperature */}
        <div className="glass-card" style={{ position: 'relative', border: inputMode === 'manual' ? '1px dashed var(--danger)' : '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-dim)', marginBottom: '15px' }}>
            <Thermometer size={18} color="var(--danger)" />
            <span style={{ fontSize: '0.8rem', fontWeight: '800', letterSpacing: '1px' }}>{t.temperature}</span>
          </div>
          
          {inputMode === 'manual' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input 
                type="range" 
                min="0" max="50" 
                value={sensorData.temperature} 
                onChange={(e) => updateValue('temperature', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--danger)' }}
              />
              <span style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--danger)' }}>{sensorData.temperature}°C</span>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
              <span style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--text-main)' }}>{sensorData.temperature}<span style={{ fontSize: '1.2rem', opacity: 0.5 }}>°C</span></span>
              <span className="status-badge warning">{t.stableStatus}</span>
            </div>
          )}
          
          <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', marginTop: '20px', overflow: 'hidden' }}>
            <div style={{ width: `${(sensorData.temperature/50)*100}%`, height: '100%', background: 'var(--danger)', boxShadow: '0 0 10px var(--danger)' }}></div>
          </div>
        </div>

        {/* Humidity */}
        <div className="glass-card" style={{ position: 'relative', border: inputMode === 'manual' ? '1px dashed var(--accent)' : '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-dim)', marginBottom: '15px' }}>
            <Activity size={18} color="var(--accent)" />
            <span style={{ fontSize: '0.8rem', fontWeight: '800', letterSpacing: '1px' }}>{t.humidity}</span>
          </div>
          
          {inputMode === 'manual' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input 
                type="range" 
                min="0" max="100" 
                value={sensorData.humidity} 
                onChange={(e) => updateValue('humidity', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--accent)' }}
              />
              <span style={{ fontSize: '2.5rem', fontWeight: '900', color: 'var(--accent)' }}>{sensorData.humidity}%</span>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
              <span style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--text-main)' }}>{sensorData.humidity}<span style={{ fontSize: '1.2rem', opacity: 0.5 }}>%</span></span>
              <span className="status-badge healthy">{t.adequate}</span>
            </div>
          )}
          
          <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', marginTop: '20px', overflow: 'hidden' }}>
            <div style={{ width: `${sensorData.humidity}%`, height: '100%', background: 'var(--accent)', boxShadow: '0 0 10px var(--accent)' }}></div>
          </div>
        </div>

        {/* Irrigation System Control */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: irrigationOn ? '1px solid var(--primary)' : '1px solid var(--glass-border)', background: irrigationOn ? 'rgba(46, 204, 113, 0.05)' : 'var(--bg-card)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--text-main)' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: '800', letterSpacing: '1px' }}>{t.irrigation}</span>
            <div className={irrigationOn ? 'green-dot pulse' : ''} style={{ background: irrigationOn ? 'var(--primary)' : 'var(--text-dim)' }}></div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px' }}>
            <div style={{ fontSize: '2.2rem', fontWeight: '900', color: irrigationOn ? 'var(--primary)' : 'var(--text-dim)' }}>
              {irrigationOn ? t.active : t.standby}
            </div>
            
            <div 
              onClick={() => setIrrigationOn(!irrigationOn)}
              style={{ 
                width: '60px', 
                height: '30px', 
                background: irrigationOn ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                borderRadius: '15px',
                padding: '3px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                display: 'flex',
                alignItems: 'center',
                border: '1px solid var(--glass-border)'
              }}
            >
              <div style={{
                width: '24px',
                height: '24px',
                background: '#fff',
                borderRadius: '50%',
                transform: `translateX(${irrigationOn ? '30px' : '0'})`,
                transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                 <Power size={12} color={irrigationOn ? 'var(--primary)' : '#999'} />
              </div>
            </div>
          </div>
          
          <div style={{ marginTop: '15px', padding: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', fontSize: '0.75rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
             <Bot size={14} color="var(--primary)" />
             <span>{irrigationOn ? 'Irrigation ON - Soil moisture critically low' : (sensorData.moisture > 60 ? 'Irrigation OFF - Soil moisture sufficient' : 'AI Monitoring - Conditions stable')}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SensorCards;
