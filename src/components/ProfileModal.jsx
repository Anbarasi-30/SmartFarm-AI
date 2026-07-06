import React, { useState } from 'react';
import { X, User, MapPin, Maximize } from 'lucide-react';

const ProfileModal = ({ isOpen, onClose, profileData, onSave }) => {
  const [formData, setFormData] = useState({ ...profileData });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: 'rgba(0, 0, 0, 0.6)',
      backdropFilter: 'blur(5px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div className="glass-card" style={{ width: '400px', padding: '30px', position: 'relative' }}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '15px', right: '15px', background: 'transparent', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}
        >
          <X size={24} />
        </button>

        <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <User size={24} /> Edit Profile
        </h2>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '5px' }}>Name</label>
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '8px' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '5px' }}>Email</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '8px' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <MapPin size={14} /> Location
            </label>
            <input 
              type="text" 
              name="location"
              value={formData.location}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '8px' }}
            />
          </div>

          <div>
            <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Maximize size={14} /> Farm Size
            </label>
            <input 
              type="text" 
              name="farmSize"
              value={formData.farmSize}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '8px' }}
            />
          </div>

          <button 
            type="submit"
            style={{ 
              marginTop: '15px', 
              padding: '12px', 
              background: 'var(--primary)', 
              color: '#000', 
              border: 'none', 
              borderRadius: '8px', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              transition: 'box-shadow 0.3s'
            }}
            onMouseOver={(e) => e.target.style.boxShadow = '0 0 15px rgba(46, 204, 113, 0.5)'}
            onMouseOut={(e) => e.target.style.boxShadow = 'none'}
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileModal;
