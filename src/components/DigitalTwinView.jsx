import React from 'react';
import { Sun, CloudRain, Zap, Wind, Droplets, Activity, Moon, Leaf } from 'lucide-react';
import farmRealistic from '../assets/farm_mockup.png';
import { translations } from '../utils/translations';

const DigitalTwinView = ({ weather, setWeather, sensorData, irrigationOn, location, language }) => {
  const t = translations[language] || translations.en;

  // Per-mode visual config
  const modes = {
    Sun: {
      imgFilter: 'brightness(1.05) saturate(1.1)',
      imgOpacity: 1,
      overlay: null,
      badge: { bg: 'rgba(241,196,15,0.15)', color: '#f1c40f', border: 'rgba(241,196,15,0.3)', text: 'DAY MODE — CLEAR SKY' },
      gradient: 'linear-gradient(to top, rgba(5,8,7,0.7) 0%, transparent 50%)',
    },
    Night: {
      imgFilter: 'brightness(0.3) saturate(0.5) hue-rotate(200deg)',
      imgOpacity: 1,
      overlay: (
        <>
          {/* Stars */}
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,10,30,0.55)', pointerEvents: 'none' }} />
          {/* Moon glow */}
          <div style={{ position: 'absolute', top: '10%', right: '15%', width: 60, height: 60, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,200,0.9) 0%, rgba(255,255,200,0.2) 50%, transparent 70%)', pointerEvents: 'none' }} />
          {/* Night shimmer on canal */}
          <div style={{ position: 'absolute', bottom: '30%', left: '10%', right: '10%', height: 4, background: 'linear-gradient(90deg, transparent, rgba(255,255,200,0.3), transparent)', pointerEvents: 'none', borderRadius: 4 }} />
        </>
      ),
      badge: { bg: 'rgba(100,120,200,0.2)', color: '#a0b4f0', border: 'rgba(100,120,200,0.3)', text: 'NIGHT MODE — MOON: FULL' },
      gradient: 'linear-gradient(to top, rgba(5,8,30,0.85) 0%, transparent 50%)',
    },
    Rain: {
      imgFilter: 'brightness(0.75) saturate(0.8) hue-rotate(195deg)',
      imgOpacity: 1,
      overlay: (
        <>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(30,60,100,0.3)', pointerEvents: 'none' }} />
          {/* Rain streaks */}
          <div className="rain-streaks" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
            {Array.from({ length: 40 }).map((_, i) => (
              <div key={i} style={{
                position: 'absolute',
                top: `${Math.random() * 100}%`,
                left: `${(i / 40) * 120 - 10}%`,
                width: 1,
                height: `${20 + Math.random() * 30}px`,
                background: 'rgba(180,220,255,0.5)',
                transform: 'rotate(15deg)',
                animation: `rain-fall ${0.5 + Math.random() * 0.5}s linear infinite`,
                animationDelay: `${Math.random() * 1}s`
              }} />
            ))}
          </div>
        </>
      ),
      badge: { bg: 'rgba(52,152,219,0.2)', color: '#5dade2', border: 'rgba(52,152,219,0.4)', text: 'RAIN SIMULATION — ACTIVE' },
      gradient: 'linear-gradient(to top, rgba(10,20,50,0.85) 0%, transparent 50%)',
    },
    Drought: {
      imgFilter: 'brightness(0.9) saturate(0.4) sepia(0.7) contrast(1.1)',
      imgOpacity: 1,
      overlay: (
        <>
          {/* Heat shimmer */}
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(200,80,0,0.12)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(255,120,0,0.2) 0%, transparent 60%)', pointerEvents: 'none' }} />
          {/* Crack texture */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(to top, rgba(100,60,20,0.4) 0%, transparent 80%)', pointerEvents: 'none' }} />
        </>
      ),
      badge: { bg: 'rgba(200,80,0,0.2)', color: '#e67e22', border: 'rgba(200,80,0,0.4)', text: '⚠ DROUGHT SIMULATION — CRITICAL' },
      gradient: 'linear-gradient(to top, rgba(60,30,10,0.85) 0%, transparent 50%)',
    },
    Growth: {
      imgFilter: 'brightness(1.0) saturate(2) contrast(1.05)',
      imgOpacity: 1,
      overlay: (
        <>
          {/* Lush green glow */}
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 80%, rgba(46,204,113,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
          {/* Sparkle particles */}
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} style={{
              position: 'absolute',
              top: `${30 + Math.random() * 50}%`,
              left: `${10 + (i / 12) * 80}%`,
              width: 6, height: 6,
              borderRadius: '50%',
              background: '#2ecc71',
              opacity: 0.7,
              animation: `sparkle 2s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
              pointerEvents: 'none'
            }} />
          ))}
        </>
      ),
      badge: { bg: 'rgba(46,204,113,0.2)', color: '#2ecc71', border: 'rgba(46,204,113,0.4)', text: '🌱 CROP GROWTH — ACCELERATED' },
      gradient: 'linear-gradient(to top, rgba(5,30,15,0.85) 0%, transparent 50%)',
    },
    Live: {
      imgFilter: 'brightness(1.0) saturate(1.15)',
      imgOpacity: 1,
      overlay: null,
      badge: { bg: 'rgba(46,204,113,0.15)', color: '#2ecc71', border: 'rgba(46,204,113,0.3)', text: 'LIVE FEED — SENSOR MODE' },
      gradient: 'linear-gradient(to top, rgba(5,8,7,0.8) 0%, transparent 45%)',
    },
  };

  const currentMode = modes[weather] || modes.Live;

  const DataTag = ({ icon: Icon, label, value, color, top, left }) => (
    <div style={{
      position: 'absolute', top, left,
      display: 'flex', alignItems: 'center', gap: '8px',
      background: 'rgba(5, 8, 7, 0.85)',
      backdropFilter: 'blur(10px)',
      padding: '8px 12px', borderRadius: '12px',
      border: `1px solid ${color}55`,
      boxShadow: `0 0 20px ${color}33`,
      zIndex: 10, transition: 'transform 0.3s ease', cursor: 'default'
    }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.06) translateY(-4px)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      <div style={{ padding: '6px', background: `${color}22`, borderRadius: '8px' }}>
        <Icon size={13} color={color} />
      </div>
      <div>
        <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</div>
        <div style={{ fontSize: '0.88rem', color: '#fff', fontWeight: '800' }}>{value}</div>
      </div>
    </div>
  );

  const isAlert = sensorData?.temperature > 40 || sensorData?.moisture < 20;
  
  const solarKw = (weather === 'Night' || sensorData?.sunlight === 'night') ? '0.0 kW' : 
                  (weather === 'Rain' || sensorData?.rain) ? '1.2 kW' : 
                  sensorData?.temperature > 35 ? '12.4 kW' : '8.1 kW';
                  
  const windText = `${sensorData?.windSpeed || 8.2} km/h`;
  const soilHp = weather === 'Drought' ? '34%' : `${sensorData?.moisture || 98}%`;

  return (
    <div className="glass-card" style={{ padding: '0', display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Header toolbar */}
      <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', gap: '12px', flexWrap: 'wrap' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '800', letterSpacing: '-0.5px', color: 'var(--text-main)' }}>{t.farmLiveView}</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '2px' }}>{t.realTimeMonitoring} • {location || 'Coimbatore, India'}</p>
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {[
            { id: 'Sun', icon: Sun, label: t.day },
            { id: 'Night', icon: Moon, label: t.night },
            { id: 'Rain', icon: CloudRain, label: t.rain },
            { id: 'Drought', icon: Activity, label: t.drought },
            { id: 'Growth', icon: Leaf, label: t.growth },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              className={`btn-toggle ${weather === id ? 'active' : ''}`}
              onClick={() => setWeather(id)}
              style={{ padding: '7px 12px', fontSize: '0.75rem' }}
            >
              <Icon size={12} /> {label}
            </button>
          ))}
        </div>
      </div>

      {/* Farm Image + Overlays */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: '#020a04', minHeight: 280 }}>
        <img
          src={farmRealistic}
          alt="Smart Farm View"
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            opacity: currentMode.imgOpacity,
            filter: currentMode.imgFilter,
            transition: 'filter 1s ease-in-out, opacity 1s ease-in-out'
          }}
        />

        {/* Mode-specific overlays */}
        {currentMode.overlay}

        {/* Bottom gradient for readability */}
        <div style={{ position: 'absolute', inset: 0, background: currentMode.gradient, pointerEvents: 'none', transition: 'background 1s ease-in-out' }} />

        {/* Data Tags */}
        <DataTag icon={Zap} label={t.solargrid.toUpperCase()} value={solarKw} color="#f1c40f" top="18%" left="12%" />
        <DataTag icon={Wind} label={t.windSpeed.toUpperCase()} value={windText} color="#3498db" top="16%" left="68%" />
        <DataTag icon={Droplets} label={t.irrigation.toUpperCase()} value={irrigationOn ? t.flowing + ' 💧' : t.standby} color={irrigationOn ? '#2ecc71' : '#94a3b8'} top="52%" left="42%" />
        <DataTag icon={Activity} label={t.soilhealth.toUpperCase()} value={soilHp} color="#a29bfe" top="72%" left="22%" />

        {/* Mode badge */}
        <div style={{
          position: 'absolute', top: '16px', right: '16px',
          background: currentMode.badge.bg, color: currentMode.badge.color,
          border: `1px solid ${currentMode.badge.border}`,
          fontSize: '0.65rem', fontWeight: '800', letterSpacing: '0.5px',
          padding: '5px 10px', borderRadius: '20px',
          backdropFilter: 'blur(10px)',
          transition: 'all 0.6s ease',
          zIndex: 12
        }}>
          {currentMode.badge.text}
        </div>

        {/* Coordinates */}
        <div style={{ position: 'absolute', bottom: '16px', right: '16px', fontFamily: 'monospace', fontSize: '0.65rem', color: 'var(--primary)', opacity: 0.7, textAlign: 'right', lineHeight: 1.6 }}>
          <div>LAT: 11.0168° N</div>
          <div>LON: 76.9558° E</div>
        </div>

        {/* Security / alert status */}
        <div style={{ position: 'absolute', bottom: '16px', left: '16px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            background: isAlert ? 'rgba(231,76,60,0.15)' : 'rgba(46,204,113,0.1)',
            padding: '5px 12px', borderRadius: '20px',
            border: isAlert ? '1px solid rgba(231,76,60,0.3)' : '1px solid rgba(46,204,113,0.25)',
            backdropFilter: 'blur(8px)'
          }}>
            <div className={isAlert ? 'red-dot' : 'green-dot'} style={{ width: '6px', height: '6px' }} />
            <span style={{ fontSize: '0.62rem', color: isAlert ? '#e74c3c' : '#2ecc71', fontWeight: '800', letterSpacing: '0.5px' }}>
              {isAlert ? '⚠ CRITICAL ENV ALERT' : 'SECURE LINK ESTABLISHED'}
            </span>
          </div>
        </div>
      </div>

      {/* Rain + Sparkle animations */}
      <style>{`
        @keyframes rain-fall {
          0% { transform: translateY(-60px) rotate(15deg); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translateY(100vh) rotate(15deg); opacity: 0.4; }
        }
        @keyframes sparkle {
          0%, 100% { transform: scale(0.5); opacity: 0.3; }
          50% { transform: scale(1.5); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default DigitalTwinView;
