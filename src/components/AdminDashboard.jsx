import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, Activity, Droplets, Map, BarChart3, MessageSquare,
  LogOut, Shield, Plus, Trash2, Edit3, Save, X, User,
  Wifi, WifiOff, Settings, Bell, Database, TrendingUp,
  ChevronRight, AlertTriangle, CheckCircle, Clock, Zap,
  Eye, RefreshCw, ToggleLeft, ToggleRight, Bot,
  Leaf, Check, MoreVertical, Home, Sun, Cloud, Wind, Download, Droplet, Menu,
  Box
} from 'lucide-react';
import { translations } from '../utils/translations';
import Header from './Header';

// ─── Dummy farmers data seeded into localStorage ───────────────────────────
const seedFarmers = () => {
  const existing = localStorage.getItem('smartFarmUsers');
  let users = existing ? JSON.parse(existing) : {};
  // seed default farmers if none exist
  const defaults = {
    'ravi@farm.com': { name: 'Ravi Kumar', phone: '9876543210', location: 'Coimbatore', farmSize: '2 Acres', since: '2024', password: 'farm123', active: true },
    'meena@farm.com': { name: 'Meena Devi', phone: '9123456780', location: 'Salem', farmSize: '1 Acre', since: '2025', password: 'farm456', active: true },
    'arjun@farm.com': { name: 'Arjun Singh', phone: '9988776655', location: 'Madurai', farmSize: '3 Acres', since: '2024', password: 'farm789', active: false },
  };
  let changed = false;
  Object.entries(defaults).forEach(([email, data]) => {
    if (!users[email]) { users[email] = data; changed = true; }
  });
  if (changed) localStorage.setItem('smartFarmUsers', JSON.stringify(users));
  return users;
};

const getUsers = () => {
  const raw = localStorage.getItem('smartFarmUsers') || '{}';
  return JSON.parse(raw);
};

const saveUsers = (users) => {
  localStorage.setItem('smartFarmUsers', JSON.stringify(users));
};

// ─── Admin Sidebar ─────────────────────────────────────────────────────────
const AdminSidebar = ({ activeTab, setActiveTab, language }) => {
  const navigate = useNavigate();
  const t = translations[language] || translations.en;
  
  // Dynamic counts for sidebar
  const farmersCount = Object.keys(getUsers()).filter(email => getUsers()[email].name).length;
  const sensorsCount = 6; 

  const menuItems = [
    { icon: <Home size={18} />, label: t.overview, id: 'overview' },
    { icon: <Cloud size={18} />, label: t.analytics, id: 'analytics' },
    { icon: <User size={18} />, label: t.farmers, id: 'farmers', count: farmersCount },
    { icon: <Droplets size={18} />, label: t.sensorsIrrigation, id: 'irrigation', count: sensorsCount },
    { icon: <BarChart3 size={18} />, label: t.reports, id: 'reports' },
    { icon: <Settings size={18} />, label: t.settings, id: 'settings' },
    { icon: <Shield size={18} />, label: t.chatbotAdmin, id: 'chatbot', detail: t.active },
  ];

  const handleLogout = () => {
    localStorage.removeItem('smartFarmCurrentUser');
    localStorage.removeItem('smartFarmRole');
    navigate('/login');
  };

  return (
    <div className="glass-card" style={{
      width: 'var(--sidebar-w)', border: 'none', borderRight: '1px solid var(--glass-border)', borderRadius: '0',
      display: 'flex', flexDirection: 'column', padding: '24px 16px', gap: '8px', flexShrink: 0, height: '100vh', overflowY: 'auto'
    }}>
      <div style={{ marginBottom: '30px', padding: '0 10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
         <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 15px var(--primary-glow)' }}>
            <Box color="#000" size={18} />
         </div>
         <h2 style={{ fontSize: '1.1rem', fontWeight: '900', color: '#fff', letterSpacing: '0.5px' }}>{t.adminPortal}</h2>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
        {menuItems.map(item => (
          <div key={item.id} onClick={() => setActiveTab(item.id)} style={{
            display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', borderRadius: '12px', cursor: 'pointer',
            background: activeTab === item.id ? 'var(--primary-glow)' : 'transparent',
            color: activeTab === item.id ? 'var(--primary)' : 'var(--text-dim)',
            fontWeight: activeTab === item.id ? '700' : '500', transition: 'all 0.2s',
            border: activeTab === item.id ? '1px solid var(--primary)' : '1px solid transparent',
            position: 'relative'
          }}>
            {item.icon}
            <span style={{ flex: 1 }}>{item.label}</span>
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

        <div style={{ marginTop: '20px', padding: '15px', borderRadius: '14px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)' }}>
          <div style={{ fontSize: '0.65rem', fontWeight: '800', color: 'var(--text-dim)', letterSpacing: '1px', marginBottom: '10px' }}>{t.systemMesh}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{t.nodes}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: '700' }}>12 {t.online}</span>
             </div>
             <div style={{ width: '100%', height: '3px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px' }}>
                <div style={{ width: '100%', height: '100%', background: 'var(--primary)', boxShadow: '0 0 5px var(--primary)' }}></div>
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{t.signals}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', fontWeight: '700' }}>{t.stable}</span>
             </div>
          </div>
        </div>
      </nav>

      <div style={{ marginTop: '20px', background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-glow)', border: '1px solid var(--primary)', overflow: 'hidden' }}>
             <img src="https://i.pravatar.cc/150?img=5" alt="Admin" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Admin</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.superAdmin}</div>
          </div>
        </div>
        <div onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 12px', borderRadius: '10px', cursor: 'pointer', background: 'var(--danger-light)', border: '1px solid var(--danger)', color: 'var(--danger)', fontWeight: '800', fontSize: '0.8rem', justifyContent: 'center' }}>
          <LogOut size={16} /> {t.logout}
        </div>
      </div>
    </div>
  );
};

// ─── Stat Card ─────────────────────────────────────────────────────────────
const StatCard = ({ icon, label, mainValue, subValues }) => (
  <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '20px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div style={{ background: 'var(--primary-glow)', padding: '8px', borderRadius: '10px', border: '1px solid var(--primary)' }}>
        {icon}
      </div>
      <div style={{ fontSize: '0.85rem', fontWeight: '800', color: 'var(--text-dim)', letterSpacing: '1px' }}>{label.toUpperCase()}</div>
    </div>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
      <span style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--text-main)' }}>{mainValue}</span>
      <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: '600' }}>{subValues[0]}</span>
    </div>
    <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{ width: '70%', height: '100%', background: 'var(--primary)', boxShadow: '0 0 10px var(--primary)' }}></div>
    </div>
  </div>
);

// ─── Overview Tab ──────────────────────────────────────────────────────────
const OverviewTab = ({ farmers }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
        <StatCard 
          icon={<Users size={20} color="var(--primary)" />} 
          label="Total Farmers" 
          mainValue="124" 
          subValues={['+12 this month']} 
        />
        <StatCard 
          icon={<Sun size={20} color="var(--accent)" />} 
          label="Avg Temperature" 
          mainValue="24°C" 
          subValues={['Nominal']} 
        />
        <StatCard 
          icon={<Droplet size={20} color="var(--secondary)" />} 
          label="Avg Humidity" 
          mainValue="57%" 
          subValues={['Stable']} 
        />
        <StatCard 
          icon={<Activity size={20} color="var(--primary)" />} 
          label="System Health" 
          mainValue="98%" 
          subValues={['Optimal']} 
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '25px', alignItems: 'start' }}>
        {/* Main Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          
          {/* Farm Overview Panel */}
          <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
            <div style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <h3 style={{ fontSize: '1rem', fontWeight: '800', letterSpacing: '1px' }}>FARM LIVE OVERVIEW</h3>
               <div className="status-badge healthy">Active Feed</div>
            </div>
            <div style={{ height: '300px', position: 'relative' }}>
              <img src="/src/assets/farm_mockup.png" alt="Farm Overview" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.8)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)' }} />
              <div style={{ position: 'absolute', bottom: '20px', left: '20px', display: 'flex', gap: '15px' }}>
                 <div style={{ background: 'rgba(5,8,7,0.8)', padding: '10px 15px', borderRadius: '12px', border: '1px solid var(--primary)' }}>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontWeight: '700' }}>CROP STATUS</div>
                    <div style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--primary)' }}>HEALTHY</div>
                 </div>
                 <div style={{ background: 'rgba(5,8,7,0.8)', padding: '10px 15px', borderRadius: '12px', border: '1px solid var(--secondary)' }}>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', fontWeight: '700' }}>WATER GRID</div>
                    <div style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--secondary)' }}>ONLINE</div>
                 </div>
              </div>
            </div>
          </div>

          {/* Farmer Analytics Performance */}
          <div className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: '800', letterSpacing: '1px' }}>SYSTEM PERFORMANCE</h3>
              <div style={{ display: 'flex', gap: '15px', fontSize: '0.75rem', fontWeight: '700' }}>
                <span style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--primary)' }} /> Moisture</span>
                <span style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)' }} /> Temp</span>
                <span style={{ color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--secondary)' }} /> Humidity</span>
              </div>
            </div>
            <div style={{ height: '180px', position: 'relative' }}>
               <svg width="100%" height="100%" viewBox="0 0 1000 120" preserveAspectRatio="none">
                 <path d="M0,80 Q150,40 300,70 T600,60 T1000,50" fill="none" stroke="var(--primary)" strokeWidth="3" opacity="0.8" />
                 <path d="M0,60 Q200,20 400,80 T800,40 T1000,30" fill="none" stroke="var(--accent)" strokeWidth="3" opacity="0.8" />
                 <path d="M0,100 Q250,90 500,40 T900,110 T1000,80" fill="none" stroke="var(--secondary)" strokeWidth="3" opacity="0.8" />
               </svg>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
           
           {/* Active Farmer Activity */}
           <div className="glass-card">
              <h3 style={{ fontSize: '0.9rem', fontWeight: '800', marginBottom: '20px', letterSpacing: '1px' }}>RECENT ACTIVITY</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  { user: 'Ravi Kumar', action: 'Irrigation Started', time: '2m ago', icon: <Droplets size={14} />, color: 'var(--primary)' },
                  { user: 'Meena Devi', action: 'Manual Override', time: '15m ago', icon: <Settings size={14} />, color: 'var(--secondary)' },
                  { user: 'Arjun Singh', action: 'System Offline', time: '45m ago', icon: <WifiOff size={14} />, color: 'var(--danger)' },
                  { user: 'System', action: 'Backup Complete', time: '1h ago', icon: <Database size={14} />, color: 'var(--accent)' },
                ].map((act, i) => (
                  <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <div style={{ padding: '8px', background: `${act.color}15`, borderRadius: '8px', color: act.color }}>{act.icon}</div>
                    <div style={{ flex: 1 }}>
                       <div style={{ fontSize: '0.85rem', fontWeight: '700' }}>{act.user}</div>
                       <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{act.action}</div>
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.2)' }}>{act.time}</div>
                  </div>
                ))}
              </div>
           </div>

           {/* System Alerts */}
           <div className="glass-card" style={{ border: '1px solid var(--danger)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '0.9rem', fontWeight: '800', color: 'var(--danger)', letterSpacing: '1px' }}>SYSTEM ALERTS</h3>
                <AlertTriangle size={18} color="var(--danger)" />
              </div>
              <div style={{ background: 'rgba(231,76,60,0.05)', padding: '15px', borderRadius: '12px', border: '1px solid rgba(231,76,60,0.2)' }}>
                <div style={{ fontWeight: '700', fontSize: '0.85rem', color: '#fff', marginBottom: '4px' }}>Zone B Connectivity</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>Gateway 03 experiencing packet loss. Auto-healing protocol initiated.</div>
              </div>
           </div>

           <div className="glass-card">
              <h3 style={{ fontSize: '0.9rem', fontWeight: '800', marginBottom: '15px', letterSpacing: '1px' }}>DATA MESH</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: 'var(--text-dim)' }}>Uptime:</span>
                    <span style={{ color: 'var(--primary)', fontWeight: '700' }}>99.98%</span>
                 </div>
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: 'var(--text-dim)' }}>Latency:</span>
                    <span style={{ color: 'var(--accent)', fontWeight: '700' }}>14ms</span>
                 </div>
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ color: 'var(--text-dim)' }}>Nodes:</span>
                    <span style={{ color: '#fff', fontWeight: '700' }}>1,240 Active</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

// ─── Farmer Management Tab ─────────────────────────────────────────────────
const FarmersTab = () => {
  const [farmers, setFarmers] = useState({});
  const [showAdd, setShowAdd] = useState(false);
  const [editKey, setEditKey] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', location: '', farmSize: '', password: '', active: true });

  useEffect(() => {
    const u = seedFarmers(); setFarmers(u);
  }, []);

  const farmerList = Object.entries(farmers).filter(([, v]) => typeof v === 'object' && v.name);

  const handleAdd = () => {
    if (!form.email || !form.name || !form.password) { alert('Name, Email, Password are required.'); return; }
    const updated = { ...farmers, [form.email]: { ...form, since: new Date().getFullYear().toString() } };
    saveUsers(updated); setFarmers(updated); setShowAdd(false);
    setForm({ name: '', phone: '', email: '', location: '', farmSize: '', password: '', active: true });
  };

  const handleDelete = (key) => {
    if (!window.confirm(`Remove farmer ${farmers[key]?.name || key}?`)) return;
    const updated = { ...farmers }; delete updated[key];
    saveUsers(updated); setFarmers(updated);
  };

  const handleToggle = (key) => {
    const updated = { ...farmers, [key]: { ...farmers[key], active: !farmers[key].active } };
    saveUsers(updated); setFarmers(updated);
  };

  const handleEdit = (key) => {
    setEditKey(key); setForm({ ...farmers[key], email: key });
  };

  const handleSaveEdit = () => {
    const updated = { ...farmers, [editKey]: { ...form } };
    saveUsers(updated); setFarmers(updated); setEditKey(null);
    setForm({ name: '', phone: '', email: '', location: '', farmSize: '', password: '', active: true });
  };

  const inputSt = { width: '100%', padding: '10px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(46,204,113,0.2)', borderRadius: '8px', color: '#fff', fontSize: '0.9rem', outline: 'none' };

  const FormModal = ({ title, onSave, onClose }) => (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: '#0a0f0d', border: '1px solid rgba(46,204,113,0.3)', borderRadius: '16px', padding: '30px', width: '480px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ color: '#2ecc71', fontSize: '1.1rem', fontWeight: '700' }}>{title}</h3>
          <div onClick={onClose} style={{ cursor: 'pointer', color: 'rgba(255,255,255,0.4)' }}><X size={20} /></div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {[['Full Name *', 'name', 'text'], ['Phone', 'phone', 'tel'], ['Email *', 'email', 'email'], ['Location', 'location', 'text'], ['Farm Size', 'farmSize', 'text'], ['Password *', 'password', 'text']].map(([label, field, type]) => (
            <div key={field}>
              <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: '6px', display: 'block' }}>{label}</label>
              <input type={type} value={form[field] || ''} style={inputSt} onChange={e => setForm(p => ({ ...p, [field]: e.target.value }))} placeholder={label} />
            </div>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input type="checkbox" id="active" checked={form.active} onChange={e => setForm(p => ({ ...p, active: e.target.checked }))} style={{ accentColor: '#2ecc71' }} />
            <label htmlFor="active" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', cursor: 'pointer' }}>Active Account</label>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <button onClick={onSave} style={{ flex: 1, padding: '12px', background: '#2ecc71', color: '#000', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', fontSize: '0.9rem' }}>
            <Save size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} /> Save
          </button>
          <button onClick={onClose} style={{ flex: 1, padding: '12px', background: 'transparent', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>Cancel</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {(showAdd || editKey) && <FormModal title={editKey ? 'Edit Farmer' : 'Add New Farmer'} onSave={editKey ? handleSaveEdit : handleAdd} onClose={() => { setShowAdd(false); setEditKey(null); setForm({ name: '', phone: '', email: '', location: '', farmSize: '', password: '', active: true }); }} />}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#fff' }}>Farmer Management</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>{farmerList.length} farmers registered</p>
        </div>
        <button onClick={() => { setShowAdd(true); setEditKey(null); setForm({ name: '', phone: '', email: '', location: '', farmSize: '', password: '', active: true }); }}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: '#2ecc71', color: '#000', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer', fontSize: '0.9rem' }}>
          <Plus size={18} /> Add Farmer
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {farmerList.map(([key, f]) => (
          <div key={key} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(46,204,113,0.12)', borderRadius: '14px', padding: '18px', display: 'flex', alignItems: 'center', gap: '16px', transition: 'border-color 0.2s' }}
            onMouseOver={e => e.currentTarget.style.borderColor = 'rgba(46,204,113,0.3)'}
            onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(46,204,113,0.12)'}>
            <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: f.active ? 'rgba(46,204,113,0.15)' : 'rgba(255,255,255,0.05)', border: `2px solid ${f.active ? '#2ecc71' : 'rgba(255,255,255,0.1)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <User size={22} color={f.active ? '#2ecc71' : 'rgba(255,255,255,0.3)'} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', color: '#fff', fontSize: '0.95rem' }}>{f.name}</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', marginTop: '2px' }}>{key} · {f.phone || 'No phone'} · {f.location || 'No location'}</div>
              <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem', marginTop: '2px' }}>{f.farmSize || 'Unknown size'} · Since {f.since || '—'}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.75rem', padding: '4px 10px', borderRadius: '20px', fontWeight: '600', background: f.active ? 'rgba(46,204,113,0.15)' : 'rgba(231,76,60,0.15)', color: f.active ? '#2ecc71' : '#e74c3c', border: `1px solid ${f.active ? '#2ecc7150' : '#e74c3c50'}` }}>
                {f.active ? 'Active' : 'Inactive'}
              </span>
              <button onClick={() => handleToggle(key)} title="Toggle active" style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: f.active ? '#e67e22' : '#2ecc71', padding: '6px' }}>
                {f.active ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
              </button>
              <button onClick={() => handleEdit(key)} title="Edit" style={{ background: 'rgba(52,152,219,0.1)', border: '1px solid rgba(52,152,219,0.3)', color: '#3498db', borderRadius: '8px', padding: '6px 10px', cursor: 'pointer' }}>
                <Edit3 size={15} />
              </button>
              <button onClick={() => handleDelete(key)} title="Delete" style={{ background: 'rgba(231,76,60,0.1)', border: '1px solid rgba(231,76,60,0.3)', color: '#e74c3c', borderRadius: '8px', padding: '6px 10px', cursor: 'pointer' }}>
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Sensor Management Tab ─────────────────────────────────────────────────
const SensorsTab = () => {
  const [sensors, setSensors] = useState(() => {
    const saved = localStorage.getItem('smartFarmSensors');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Soil Moisture Sensor', zone: 'Zone A', type: 'Moisture', value: '67%', status: 'online', lastCheck: '2 min ago', alert: false },
      { id: 2, name: 'Temperature Sensor', zone: 'Zone A', type: 'Temperature', value: '24°C', status: 'online', lastCheck: '2 min ago', alert: false },
      { id: 3, name: 'Humidity Sensor', zone: 'Zone B', type: 'Humidity', value: '54%', status: 'online', lastCheck: '2 min ago', alert: false },
      { id: 4, name: 'Rain Gauge', zone: 'Zone B', type: 'Rainfall', value: 'N/A', status: 'offline', lastCheck: '15 min ago', alert: true },
      { id: 5, name: 'pH Sensor', zone: 'Zone C', type: 'pH', value: '6.8', status: 'online', lastCheck: '5 min ago', alert: false },
      { id: 6, name: 'Light Sensor', zone: 'Zone C', type: 'Light', value: '8200 lux', status: 'online', lastCheck: '3 min ago', alert: false },
    ];
  });

  useEffect(() => {
    localStorage.setItem('smartFarmSensors', JSON.stringify(sensors));
  }, [sensors]);

  const toggle = (id) => setSensors(prev => prev.map(s => s.id === id ? { ...s, status: s.status === 'online' ? 'offline' : 'online', alert: s.status === 'online' } : s));
  const reset = (id) => setSensors(prev => prev.map(s => s.id === id ? { ...s, lastCheck: 'Just now', alert: false } : s));

  const statusColor = s => s.status === 'online' ? '#2ecc71' : '#e74c3c';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#fff' }}>Sensor Management</h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>{sensors.filter(s => s.status === 'online').length}/{sensors.length} sensors online</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px' }}>
        {sensors.map(s => (
          <div key={s.id} style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${statusColor(s)}20`, borderRadius: '14px', padding: '18px', transition: 'border-color 0.2s' }}
            onMouseOver={e => e.currentTarget.style.borderColor = `${statusColor(s)}40`}
            onMouseOut={e => e.currentTarget.style.borderColor = `${statusColor(s)}20`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div>
                <div style={{ fontWeight: '600', color: '#fff', fontSize: '0.95rem' }}>{s.name}</div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>{s.zone} · {s.type}</div>
              </div>
              <span style={{ fontSize: '0.72rem', padding: '3px 10px', borderRadius: '20px', fontWeight: '700', background: `${statusColor(s)}15`, color: statusColor(s), border: `1px solid ${statusColor(s)}40` }}>
                {s.status.toUpperCase()}
              </span>
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: '800', color: statusColor(s), marginBottom: '10px' }}>{s.value}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
                <Clock size={11} style={{ marginRight: '4px', verticalAlign: 'middle' }} /> {s.lastCheck}
                {s.alert && <span style={{ marginLeft: '8px', color: '#e67e22' }}>⚠ Alert</span>}
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button onClick={() => reset(s.id)} title="Reset" style={{ background: 'rgba(52,152,219,0.1)', border: '1px solid rgba(52,152,219,0.2)', color: '#3498db', borderRadius: '6px', padding: '5px 8px', cursor: 'pointer' }}><RefreshCw size={13} /></button>
                <button onClick={() => toggle(s.id)} title="Toggle" style={{ background: s.status === 'online' ? 'rgba(231,76,60,0.1)' : 'rgba(46,204,113,0.1)', border: `1px solid ${s.status === 'online' ? 'rgba(231,76,60,0.2)' : 'rgba(46,204,113,0.2)'}`, color: s.status === 'online' ? '#e74c3c' : '#2ecc71', borderRadius: '6px', padding: '5px 8px', cursor: 'pointer' }}>
                  <Settings size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Irrigation Rules Tab ──────────────────────────────────────────────────
const IrrigationTab = () => {
  const [rules, setRules] = useState([
    { id: 1, name: 'Low Moisture Trigger', condition: 'Moisture < 35%', action: 'Start Irrigation', zone: 'All Zones', enabled: true, priority: 'High' },
    { id: 2, name: 'High Temperature Trigger', condition: 'Temperature > 40°C', action: 'Start Irrigation + Cool Mist', zone: 'Zone A', enabled: true, priority: 'High' },
    { id: 3, name: 'Rain Detection Stop', condition: 'Rainfall > 5mm', action: 'Stop All Irrigation', zone: 'All Zones', enabled: true, priority: 'Critical' },
    { id: 4, name: 'Optimal Moisture Reached', condition: 'Moisture > 75% & Temp < 35°C', action: 'Stop Irrigation', zone: 'All Zones', enabled: true, priority: 'Medium' },
    { id: 5, name: 'Scheduled Morning Irrigation', condition: 'Time = 06:00 AM', action: 'Start Irrigation (15 min)', zone: 'Zone B', enabled: false, priority: 'Low' },
  ]);

  const [thresholds, setThresholds] = useState(() => {
    const saved = localStorage.getItem('smartFarmIrrigationThresholds');
    return saved ? JSON.parse(saved) : { moisture: 35, temperature: 40, humidity: 30, duration: 15 };
  });
  const [saved, setSaved] = useState(false);

  const priorityColor = p => ({ High: '#e67e22', Critical: '#e74c3c', Medium: '#3498db', Low: '#9b59b6' }[p] || '#aaa');
  const toggle = id => setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  const saveThresholds = () => { 
    localStorage.setItem('smartFarmIrrigationThresholds', JSON.stringify(thresholds));
    setSaved(true); 
    setTimeout(() => setSaved(false), 2000); 
  };

  const sliderSt = { width: '100%', accentColor: '#2ecc71', cursor: 'pointer' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#fff' }}>Irrigation Rules</h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>Configure automatic irrigation logic for all farms</p>
      </div>

      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(46,204,113,0.15)', borderRadius: '16px', padding: '24px' }}>
        <h3 style={{ color: '#2ecc71', marginBottom: '20px', fontSize: '1rem', fontWeight: '600' }}>Threshold Settings</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
          {[['Soil Moisture Threshold', 'moisture', '%', 0, 100], ['Temperature Threshold', 'temperature', '°C', 20, 60], ['Humidity Threshold', 'humidity', '%', 0, 100], ['Irrigation Duration', 'duration', 'min', 5, 60]].map(([label, key, unit, min, max]) => (
            <div key={key}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>{label}</span>
                <span style={{ fontSize: '0.9rem', color: '#2ecc71', fontWeight: '700' }}>{thresholds[key]}{unit}</span>
              </div>
              <input type="range" min={min} max={max} value={thresholds[key]} style={sliderSt} onChange={e => setThresholds(p => ({ ...p, [key]: +e.target.value }))} />
            </div>
          ))}
        </div>
        <button onClick={saveThresholds} style={{ marginTop: '20px', padding: '10px 24px', background: saved ? '#1a8a4a' : '#2ecc71', color: '#000', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer', transition: 'background 0.3s', display: 'flex', alignItems: 'center', gap: '8px' }}>
          {saved ? <CheckCircle size={16} /> : <Save size={16} />} {saved ? 'Saved!' : 'Save Thresholds'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h3 style={{ color: '#fff', fontSize: '1rem', fontWeight: '600' }}>Automation Rules ({rules.filter(r => r.enabled).length} active)</h3>
        {rules.map(r => (
          <div key={r.id} style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${r.enabled ? 'rgba(46,204,113,0.15)' : 'rgba(255,255,255,0.06)'}`, borderRadius: '14px', padding: '16px', display: 'flex', alignItems: 'center', gap: '16px', opacity: r.enabled ? 1 : 0.6, transition: 'all 0.25s' }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                <span style={{ fontWeight: '600', color: '#fff', fontSize: '0.95rem' }}>{r.name}</span>
                <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '10px', fontWeight: '700', background: `${priorityColor(r.priority)}15`, color: priorityColor(r.priority) }}>{r.priority}</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.45)', marginBottom: '3px' }}>IF: {r.condition}</div>
              <div style={{ fontSize: '0.82rem', color: '#2ecc71' }}>THEN: {r.action}</div>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', marginTop: '3px' }}>Zone: {r.zone}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.8rem', color: r.enabled ? '#2ecc71' : 'rgba(255,255,255,0.3)' }}>{r.enabled ? 'ON' : 'OFF'}</span>
              <div onClick={() => toggle(r.id)} style={{ cursor: 'pointer', color: r.enabled ? '#2ecc71' : 'rgba(255,255,255,0.3)' }}>
                {r.enabled ? <ToggleRight size={28} /> : <ToggleLeft size={28} />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Analytics Tab ─────────────────────────────────────────────────────────
const AnalyticsTab = () => {
  const metrics = [
    { label: 'Water Saved This Month', value: '12,400 L', change: '+18%', up: true, color: '#3498db' },
    { label: 'Avg Crop Health Score', value: '85%', change: '+5%', up: true, color: '#2ecc71' },
    { label: 'Irrigation Triggers', value: '47', change: '-12%', up: false, color: '#e67e22' },
    { label: 'Sensor Uptime', value: '97.2%', change: '+1.2%', up: true, color: '#9b59b6' },
  ];

  const weeklyData = [
    { day: 'Mon', moisture: 62 }, { day: 'Tue', moisture: 58 }, { day: 'Wed', moisture: 71 },
    { day: 'Thu', moisture: 45 }, { day: 'Fri', moisture: 67 }, { day: 'Sat', moisture: 73 }, { day: 'Sun', moisture: 69 }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
        {metrics.map((m, i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${m.color}20`, borderRadius: '14px', padding: '18px' }}>
            <div style={{ fontSize: '1.6rem', fontWeight: '800', color: m.color, marginBottom: '4px' }}>{m.value}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>{m.label}</div>
          </div>
        ))}
      </div>
      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(46,204,113,0.15)', borderRadius: '16px', padding: '24px' }}>
        <h3 style={{ color: '#2ecc71', marginBottom: '20px', fontSize: '1rem', fontWeight: '600' }}>Weekly Soil Moisture Levels (%)</h3>
        {/* Placeholder for chart */}
        <div style={{ height: '100px', display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
           {weeklyData.map(d => <div key={d.day} style={{ flex: 1, height: `${d.moisture}%`, background: 'var(--primary)', borderRadius: '4px 4px 0 0', opacity: 0.6 }} />)}
        </div>
      </div>
    </div>
  );
};

// ─── Chatbot Settings Tab ──────────────────────────────────────────────────
const ChatbotTab = () => {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('smartFarmChatbotSettings');
    return saved ? JSON.parse(saved) : {
      enabled: true,
      voiceEnabled: true,
      defaultLanguage: 'en',
      tamilEnabled: true,
      englishEnabled: true,
      autoRespond: true,
      maxHistory: 50,
      greeting: 'Hello! I am your Smart Farm AI Assistant. How can I help you today?',
    };
  });

  const save = () => { localStorage.setItem('smartFarmChatbotSettings', JSON.stringify(settings)); };
  const inputSt = { width: '100%', padding: '10px 14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(46,204,113,0.2)', borderRadius: '8px', color: '#fff', fontSize: '0.85rem' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(46,204,113,0.15)', borderRadius: '16px', padding: '24px' }}>
        <h3 style={{ color: '#2ecc71', marginBottom: '16px', fontSize: '1rem', fontWeight: '600' }}>Greeting Message</h3>
        <textarea rows={3} value={settings.greeting} style={{ ...inputSt, resize: 'vertical' }} onChange={e => setSettings(p => ({ ...p, greeting: e.target.value }))} />
        <button onClick={save} style={{ marginTop: '10px', padding: '10px 20px', background: 'var(--primary)', color: '#000', border: 'none', borderRadius: '8px', fontWeight: '700' }}>Save Settings</button>
      </div>
    </div>
  );
};

const AdminDashboard = ({ language, setLanguage, theme, setTheme }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const t = translations[language] || translations.en;
  const [farmers, setFarmers] = useState({});

  useEffect(() => {
    const u = seedFarmers();
    setFarmers(u);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <OverviewTab farmers={farmers} />;
      case 'farmers': return <FarmersTab />;
      case 'irrigation': return <IrrigationTab />;
      case 'analytics': return <AnalyticsTab />;
      case 'chatbot': return <ChatbotTab />;
      default: return <div style={{ color: 'var(--text-dim)' }}>Module Under Construction</div>;
    }
  };

  return (
    <div className="dashboard-container">
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} language={language} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '0 30px' }}>
         <Header 
           profileName="Admin" 
           theme={theme} 
           setTheme={setTheme} 
           language={language}
           setLanguage={setLanguage}
           notifications={[]}
           hideWeather
           hideLanguage
         />
         <div style={{ flex: 1, overflowY: 'auto', padding: '20px 0' }}>
            <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h1 style={{ fontSize: '1.8rem', fontWeight: '900', color: '#fff', letterSpacing: '-0.5px' }}>
                  {t.adminPortal} <span style={{ color: 'var(--primary)', opacity: 0.8 }}>/ {activeTab.toUpperCase()}</span>
                </h1>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginTop: '4px' }}>Smart Farm AI Network • Central Administration</p>
              </div>
            </div>
            {renderContent()}
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
