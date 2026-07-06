import React, { useState, useEffect } from 'react';
import { Bell, User, Moon, Sun as SunIcon, X, Globe, CloudSun, Wind, Droplets } from 'lucide-react';
import { translations } from '../utils/translations';

const Header = ({ profileName, theme, setTheme, language, setLanguage, notifications, temperature, humidity, hideWeather, hideLanguage }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [imgError, setImgError] = useState(false);
  
  const t = translations[language] || translations.en;
  const isAdmin = profileName?.toLowerCase() === 'anbarasi' || profileName?.toLowerCase() === 'admin';

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', width: '100%', padding: '10px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
        <h1 style={{ fontSize: '1.25rem', fontWeight: '800', background: 'linear-gradient(90deg, #fff, var(--primary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', margin: 0 }}>
          {t.brand}
        </h1>

        {/* Weather Hub */}
        {!hideWeather && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', background: 'rgba(255,255,255,0.03)', padding: '5px 15px', borderRadius: '15px', border: '1px solid var(--glass-border)' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CloudSun size={18} color="var(--primary)" />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                 <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontWeight: '700' }}>{t.temperature}</span>
                 <span style={{ fontSize: '0.85rem', fontWeight: '800' }}>{temperature || 24}°C</span>
              </div>
           </div>
           <div style={{ width: '1px', height: '20px', background: 'var(--glass-border)' }}></div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Droplets size={16} color="var(--secondary)" />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                 <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontWeight: '700' }}>{t.humidityLabel}</span>
                 <span style={{ fontSize: '0.85rem', fontWeight: '800' }}>{humidity || 56}%</span>
              </div>
           </div>
        </div>
        )}
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
        {/* Language Toggle */}
        {!hideLanguage && (
        <div 
          onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
          style={{ 
            cursor: 'pointer', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            padding: '8px 12px', 
            background: 'var(--glass-bg)', 
            borderRadius: '10px', 
            border: '1px solid var(--primary)',
            boxShadow: '0 0 10px rgba(46, 204, 113, 0.1)'
          }}
        >
          <Globe size={16} color="var(--primary)" />
          <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--primary)' }}>
            {language === 'en' ? 'தமிழ்' : 'English'}
          </span>
        </div>
        )}

        <div className="glass-card" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '10px', borderRadius: '30px', boxShadow: '0 0 15px rgba(46, 204, 113, 0.1)' }}>
          <span className="green-dot pulse"></span>
          <span style={{ fontSize: '0.85rem', fontWeight: '700', letterSpacing: '0.5px' }}>{t.liveFeed}</span>
        </div>
        
        <div style={{ fontSize: '1.1rem', fontWeight: '600', fontFamily: 'monospace', color: 'var(--primary)', minWidth: '100px', textAlign: 'center' }}>
          {time}
        </div>
        
        <div style={{ position: 'relative' }}>
          <div 
            onClick={() => setShowNotifications(!showNotifications)}
            style={{ cursor: 'pointer', position: 'relative', padding: '8px', background: 'var(--glass-bg)', borderRadius: '10px', border: '1px solid var(--glass-border)' }}
          >
            <Bell size={20} color="var(--text-main)" />
            {notifications.length > 0 && (
              <span style={{ position: 'absolute', top: '2px', right: '2px', width: '8px', height: '8px', background: 'var(--danger)', borderRadius: '50%', border: '2px solid var(--bg-dark)' }}></span>
            )}
          </div>

          {showNotifications && (
            <div className="glass-card" style={{ 
              position: 'absolute', top: '50px', right: '0', width: '300px', 
              padding: '20px', zIndex: 100, border: '1px solid var(--primary)',
              boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                 <h4 style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--primary)', letterSpacing: '1px' }}>{t.notifications}</h4>
                 <X size={14} onClick={() => setShowNotifications(false)} style={{ cursor: 'pointer', color: 'var(--text-dim)' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '300px', overflowY: 'auto' }}>
                {notifications.length > 0 ? notifications.map(n => (
                  <div key={n.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '10px' }}>
                     <div style={{ fontSize: '0.85rem', fontWeight: '700', color: n.type === 'error' ? 'var(--danger)' : 'var(--primary)' }}>{n.title}</div>
                     <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '4px' }}>{n.msg}</div>
                     <div style={{ fontSize: '0.65rem', color: 'rgba(255,147,147,0.3)', marginTop: '6px' }}>{n.time}</div>
                  </div>
                )) : (
                  <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-dim)', fontSize: '0.85rem' }}>{t.noNotifications}</div>
                )}
              </div>
            </div>
          )}
        </div>

        <div 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          style={{ cursor: 'pointer', padding: '8px', background: 'var(--glass-bg)', borderRadius: '10px', display: 'flex', alignItems: 'center', border: '1px solid var(--glass-border)' }}
        >
          {theme === 'dark' ? <SunIcon size={20} color="var(--accent)" /> : <Moon size={20} color="var(--secondary)" />}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '5px 15px', background: 'var(--glass-bg)', borderRadius: '30px', border: '1px solid var(--glass-border)' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            {isAdmin && !imgError ? (
              <img 
                src="https://i.pravatar.cc/150?img=5" 
                alt="Profile" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={() => setImgError(true)}
              />
            ) : (
              <User size={18} color="#fff" />
            )}
          </div>
          <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-main)' }}>{profileName}</div>
        </div>
      </div>
    </div>
  );
};

export default Header;
