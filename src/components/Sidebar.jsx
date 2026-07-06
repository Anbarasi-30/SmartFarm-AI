import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Box, Activity, BarChart3, MessageSquare, Settings, LogOut, User, MapPin, Maximize, Calendar, Leaf } from 'lucide-react';
import { translations } from '../utils/translations';

const Sidebar = ({ activeTab, setActiveTab, profileData, onEditProfile, language }) => {
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);
  const t = translations[language] || translations.en;
  
  const isAdmin = profileData.email === 'anbu123@gmail.com' || profileData.name.toLowerCase() === 'anbarasi' || profileData.name.toLowerCase() === 'admin';

  // Dynamic counts for sidebar
  const sensorsCount = 6; 

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: t.overview, id: 'dashboard' },
    { icon: <Box size={20} />, label: t.farmerPortal, id: 'farmview' },
    { icon: <Activity size={20} />, label: t.sensorsIrrigation, id: 'sensors', count: sensorsCount },
    { icon: <BarChart3 size={20} />, label: t.analytics, id: 'analytics' },
    { icon: <MessageSquare size={20} />, label: t.chatbotAdmin, id: 'chatbot', detail: t.active },
    { icon: <Settings size={20} />, label: t.settings, id: 'settings' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('smartFarmCurrentUser');
    navigate('/login');
  };

  return (
    <div className="glass-card custom-scrollbar" style={{ width: 'var(--sidebar-w)', display: 'flex', flexDirection: 'column', gap: '20px', height: '100vh', overflowY: 'auto', borderRadius: '0', border: 'none', borderRight: '1px solid var(--glass-border)', padding: '24px 16px' }}>
      
      {/* Brand Section */}
      <div style={{ padding: '0 10px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
         <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 15px var(--primary-glow)' }}>
            <Leaf color="#000" size={18} />
         </div>
         <h2 style={{ fontSize: '1.2rem', fontWeight: '900', color: '#fff', letterSpacing: '0.5px' }}>{isAdmin ? t.adminPortal : t.farmerPortal}</h2>
      </div>

      {/* Profile Section */}
      <div style={{ 
        background: 'rgba(255, 255, 255, 0.03)', 
        borderRadius: '16px', 
        padding: '20px', 
        border: '1px solid var(--glass-border)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px'
      }}>
        <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'var(--primary-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--primary)', overflow: 'hidden', boxShadow: '0 0 20px rgba(46, 204, 113, 0.2)' }}>
          {isAdmin && !imgError ? (
            <img 
              src="https://i.pravatar.cc/150?img=5" 
              alt="Admin Profile" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={() => setImgError(true)}
            />
          ) : (
            <div style={{ background: 'var(--primary)', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <User size={35} color="#000" />
            </div>
          )}
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 4px 0' }}>{profileData.name}</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', margin: '0' }}>{profileData.email}</p>
        </div>

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px', padding: '12px 15px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.75rem', color: 'var(--text-main)' }}>
             <MapPin size={14} color="var(--primary)" /> {profileData.location}
           </div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.75rem', color: 'var(--text-main)' }}>
             <Maximize size={14} color="var(--primary)" /> {profileData.farmSize}
           </div>
        </div>
        
        <button 
          onClick={onEditProfile}
          style={{ 
            marginTop: '4px',
            padding: '8px 16px',
            background: 'transparent',
            border: '1px solid var(--primary)',
            color: 'var(--primary)',
            borderRadius: '12px',
            fontSize: '0.8rem',
            fontWeight: '700',
            cursor: 'pointer',
            transition: 'all 0.2s',
            width: '100%'
          }}
          onMouseOver={(e) => { e.target.style.background = 'var(--primary-glow)'; }}
          onMouseOut={(e) => { e.target.style.background = 'transparent'; }}
        >
          {t.editProfile}
        </button>
      </div>

      {/* Navigation */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
        {menuItems.map((item) => (
          <div 
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px',
              padding: '10px 14px',
              borderRadius: '12px',
              cursor: 'pointer',
              background: activeTab === item.id ? 'var(--primary-glow)' : 'transparent',
              border: activeTab === item.id ? '1px solid var(--primary)' : '1px solid transparent',
              color: activeTab === item.id ? 'var(--primary)' : 'var(--text-dim)',
              transition: 'all 0.2s'
            }}
          >
            {item.icon}
            <span style={{ fontWeight: activeTab === item.id ? '700' : '500', fontSize: '0.9rem', flex: 1 }}>{item.label}</span>
            {item.count !== undefined && (
              <span style={{ fontSize: '0.7rem', background: activeTab === item.id ? 'var(--primary)' : 'rgba(255,255,255,0.05)', color: activeTab === item.id ? '#000' : 'var(--text-dim)', padding: '2px 8px', borderRadius: '10px', fontWeight: '800' }}>
                {item.count}
              </span>
            )}
            {item.detail && (
              <span style={{ fontSize: '0.65rem', color: 'var(--primary)', fontWeight: '800', opacity: 0.8 }}>{item.detail}</span>
            )}
          </div>
        ))}

        {/* System Status Block for Farmer peace of mind */}
        <div style={{ marginTop: '20px', padding: '15px', borderRadius: '14px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)' }}>
          <div style={{ fontSize: '0.65rem', fontWeight: '800', color: 'var(--text-dim)', letterSpacing: '1px', marginBottom: '10px' }}>{t.farmNetwork}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{t.signals}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '700' }}>{t.stable}</span>
             </div>
             <div style={{ width: '100%', height: '3px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}>
                <div style={{ width: '100%', height: '100%', background: 'var(--primary)', boxShadow: '0 0 5px var(--primary)' }}></div>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{t.gateway}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', fontWeight: '700' }}>{t.connected}</span>
             </div>
          </div>
        </div>
      </nav>

      {/* Logout */}
      <div 
        onClick={handleLogout}
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px',
          padding: '12px',
          borderRadius: '12px',
          cursor: 'pointer',
          color: 'var(--danger)',
          background: 'rgba(231, 76, 60, 0.05)',
          border: '1px solid rgba(231, 76, 60, 0.1)',
          transition: 'all 0.2s',
          marginTop: 'auto',
          justifyContent: 'center',
          fontWeight: '800',
          fontSize: '0.85rem'
        }}
        onMouseOver={(e) => { e.currentTarget.style.background = 'var(--danger-light)'; e.currentTarget.style.borderColor = 'var(--danger)'; }}
        onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(231, 76, 60, 0.05)'; e.currentTarget.style.borderColor = 'rgba(231, 76, 60, 0.1)'; }}
      >
        <LogOut size={18} />
        <span>{t.logoutSession}</span>
      </div>

    </div>
  );
};

export default Sidebar;
