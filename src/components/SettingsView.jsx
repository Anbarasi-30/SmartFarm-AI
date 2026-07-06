import React, { useState } from 'react';
import { 
  User, 
  Settings as SettingsIcon, 
  Droplets, 
  Thermometer, 
  Bell, 
  Globe, 
  Zap, 
  Moon, 
  Sun, 
  Database, 
  Languages, 
  Smartphone,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

import { translations } from '../utils/translations';

const SettingsView = ({ 
  profileData, 
  onUpdateProfile, 
  settings, 
  setSettings, 
  theme, 
  setTheme, 
  language, 
  setLanguage 
}) => {
  const [activeTab, setActiveTab] = useState('profile');
  const t = translations[language] || translations.en;

  const tabs = [
    { id: 'profile', label: t.profile, icon: User },
    { id: 'sensors', label: t.sensors, icon: SettingsIcon },
    { id: 'irrigation', label: t.irrigation, icon: Droplets },
    { id: 'notifications', label: t.notifications, icon: Bell },
    { id: 'simulation', label: t.simulation, icon: Zap },
    { id: 'chatbot', label: t.chatbotAdmin, icon: Languages },
    { id: 'system', label: t.system, icon: Database },
  ];

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleValueChange = (key, val) => {
    setSettings(prev => ({ ...prev, [key]: Number(val) }));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '10px' }}>
               <div style={{ width: '80px', height: '80px', borderRadius: '20px', background: 'var(--glass-bg)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <User size={40} color="var(--primary)" />
               </div>
               <div>
                  <h4 style={{ color: '#fff', fontSize: '1.2rem', fontWeight: '700' }}>{profileData.name}</h4>
                  <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>{profileData.email}</p>
                  <button style={{ marginTop: '10px', fontSize: '0.7rem', padding: '4px 10px', background: 'var(--primary-glow)', color: 'var(--primary)', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>{t.uploadPicture}</button>
               </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
               <div className="input-field">
                  <label>{t.fullName}</label>
                  <input type="text" value={profileData.name} onChange={(e) => onUpdateProfile({...profileData, name: e.target.value})} />
               </div>
               <div className="input-field">
                  <label>{t.emailAddress}</label>
                  <input type="email" value={profileData.email} onChange={(e) => onUpdateProfile({...profileData, email: e.target.value})} />
               </div>
               <div className="input-field">
                  <label>{t.farmLocation}</label>
                  <input type="text" value={profileData.location} onChange={(e) => onUpdateProfile({...profileData, location: e.target.value})} />
               </div>
               <div className="input-field">
                  <label>{t.farmSizeAcres}</label>
                  <input type="text" value={profileData.farmSize} onChange={(e) => onUpdateProfile({...profileData, farmSize: e.target.value})} />
               </div>
            </div>
          </div>
        );
      
      case 'sensors':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="setting-row">
               <div>
                  <h5>Enable Sensors</h5>
                  <p>Master switch for all telemetry collection</p>
               </div>
               <button onClick={() => handleToggle('sensorEnabled')} className={`btn-toggle ${settings.sensorEnabled ? 'active' : ''}`}>
                  {settings.sensorEnabled ? 'ENABLED' : 'DISABLED'}
               </button>
            </div>
            <div className="setting-row">
               <div>
                  <h5>Data Refresh Rate</h5>
                  <p>Current: {settings.sensorRefreshRate} seconds</p>
               </div>
               <input 
                  type="range" min="1" max="60" 
                  value={settings.sensorRefreshRate} 
                  onChange={(e) => handleValueChange('sensorRefreshRate', e.target.value)}
                  style={{ width: '200px' }}
               />
            </div>
            <div className="setting-row">
               <div>
                  <h5>Calibration Mode</h5>
                  <p>Fine-tune sensor accuracy (+/- 10%)</p>
               </div>
               <button className="btn-toggle">RE-CALIBRATE</button>
            </div>
          </div>
        );

      case 'irrigation':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
             <div className="setting-row">
               <div>
                  <h5>Smart Threshold</h5>
                  <p>Trigger irrigation when moisture drops below {settings.moistureThreshold}%</p>
               </div>
               <input 
                  type="range" min="10" max="80" 
                  value={settings.moistureThreshold} 
                  onChange={(e) => handleValueChange('moistureThreshold', e.target.value)}
                  style={{ width: '200px' }}
               />
            </div>
            <div className="setting-row">
               <div>
                  <h5>Irrigation Schedule</h5>
                  <p>Auto-watering during specific hours</p>
               </div>
               <select className="select-input">
                  <option>Anytime (Smart Only)</option>
                  <option>Morning (6am - 9am)</option>
                  <option>Evening (6pm - 9pm)</option>
                  <option>Night (10pm - 4am)</option>
               </select>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
             <div className="setting-row">
               <span>Low Soil Moisture Alerts</span>
               <button onClick={() => handleToggle('notificationsEnabled')} className={`btn-toggle s-small ${settings.notificationsEnabled ? 'active' : ''}`}>
                  {settings.notificationsEnabled ? 'ON' : 'OFF'}
               </button>
            </div>
            <div className="setting-row">
               <span>Thermal Stress Alerts ({'>'}35°C)</span>
               <button className="btn-toggle s-small active">ON</button>
            </div>
            <div className="setting-row">
               <span>System Failure Redundancy</span>
               <button className="btn-toggle s-small active">ON</button>
            </div>
          </div>
        );

      case 'chatbot':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
             <div className="setting-row">
               <div>
                  <h5>Select Language</h5>
                  <p>Currently: {language === 'en' ? 'English' : 'தமிழ்'}</p>
               </div>
               <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => setLanguage('en')} className={`btn-toggle ${language === 'en' ? 'active' : ''}`}>English</button>
                  <button onClick={() => setLanguage('ta')} className={`btn-toggle ${language === 'ta' ? 'active' : ''}`}>தமிழ்</button>
               </div>
            </div>
            <div className="setting-row">
               <div>
                  <h5>AI Knowledge Base</h5>
                  <p>Deep Learning scope for agriculture</p>
               </div>
               <select className="select-input">
                  <option>General Farming</option>
                  <option>Hydroponics Specialist</option>
                  <option>Tropical Crops</option>
               </select>
            </div>
          </div>
        );

      case 'system':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="setting-row">
               <div>
                  <h5>System Theme</h5>
                  <p>Dark mode is recommended for night monitoring</p>
               </div>
               <div style={{ display: 'flex', gap: '10px' }}>
                  <button onClick={() => setTheme('dark')} className={`btn-toggle ${theme === 'dark' ? 'active' : ''}`}>
                    <Moon size={14} /> DARK
                  </button>
                  <button onClick={() => setTheme('light')} className={`btn-toggle ${theme === 'light' ? 'active' : ''}`}>
                    <Sun size={14} /> LIGHT
                  </button>
               </div>
            </div>
            <div className="setting-row">
               <div>
                  <h5>Data Management</h5>
                  <p>Permanently clear all historical logs</p>
               </div>
               <button className="btn-toggle" style={{ color: '#e74c3c', borderColor: '#e74c3c33' }}>RESET DATA</button>
            </div>
          </div>
        );

      default:
        return <div>Category coming soon...</div>;
    }
  };

  return (
    <div className="glass-card" style={{ display: 'flex', height: '100%', padding: '0', overflow: 'hidden' }}>
      {/* Sidebar for Settings */}
      <div style={{ width: '240px', background: 'rgba(255,255,255,0.02)', borderRight: '1px solid var(--border)', padding: '24px 12px' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '800', padding: '0 12px', marginBottom: '25px', color: '#fff' }}>{t.settings}</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '12px',
                border: 'none',
                background: activeTab === tab.id ? 'var(--primary-glow)' : 'transparent',
                color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-dim)',
                cursor: 'pointer',
                textAlign: 'left',
                width: '100%',
                fontWeight: activeTab === tab.id ? '700' : '500',
                transition: 'all 0.2s'
              }}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, padding: '40px', overflowY: 'auto', display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ flex: 1 }}>
           {renderTabContent()}
        </div>
        
        <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.03)', display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
           <button className="btn-toggle" style={{ background: 'transparent' }}>{t.cancel.toUpperCase()}</button>
           <button className="btn-toggle active" style={{ padding: '10px 30px' }}>{t.saveChanges.toUpperCase()}</button>
        </div>
      </div>

      <style>{`
        .input-field { display: flex; flexDirection: column; gap: 8px; }
        .input-field label { font-size: 0.8rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.5px; fontWeight: 600; }
        .input-field input { 
          background: rgba(255,255,255,0.03); 
          border: 1px solid var(--border); 
          border-radius: 12px; 
          padding: 12px; 
          color: #fff; 
          outline: none;
          transition: border-color 0.3s;
        }
        .input-field input:focus { border-color: var(--primary); }
        .setting-row { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.03); padding-bottom: 20px; }
        .setting-row h5 { fontSize: 1rem; color: #fff; marginBottom: 5px; }
        .setting-row p { fontSize: 0.85rem; color: var(--text-dim); }
        .btn-toggle.s-small { padding: 6px 14px; fontSize: 0.75rem; }
        .select-input {
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--border);
          color: #fff;
          padding: 10px;
          border-radius: 10px;
          outline: none;
        }
        [data-theme='light'] .input-field input, [data-theme='light'] .select-input { color: #0f172a; }
        [data-theme='light'] .setting-row h5, [data-theme='light'] h3, [data-theme='light'] h4 { color: #0f172a; }
      `}</style>
    </div>
  );
};

export default SettingsView;
