import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Lock, User, Leaf, Eye, EyeOff, Mail, Phone, MapPin, Map, Home, Sprout, Droplets, Camera } from 'lucide-react';
import farmBg from '../assets/farm_healthy.png'; 

const Login = () => {
  const navigate = useNavigate();
  
  // Login State
  const [username, setUsername] = useState('farmer');
  const [password, setPassword] = useState('1234');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Registration State
  const [isRegistering, setIsRegistering] = useState(false);
  const [regData, setRegData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    location: '',
    allowLocation: false
  });

  const handleRegChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRegData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const getLocation = async () => {
    if (!regData.allowLocation) {
      alert("Please check 'Allow location access' first.");
      return;
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10`);
            const data = await response.json();
            
            if (data && data.address) {
              const city = data.address.city || data.address.town || data.address.village || '';
              const state = data.address.state || '';
              const locationStr = [city, state].filter(Boolean).join(', ');
              
              setRegData(prev => ({ 
                ...prev, 
                location: locationStr || `Lat: ${latitude.toFixed(2)}, Lng: ${longitude.toFixed(2)}` 
              }));
            } else {
              setRegData(prev => ({ ...prev, location: `Lat: ${latitude.toFixed(2)}, Lng: ${longitude.toFixed(2)}` }));
            }
          } catch (error) {
            console.error("Error with reverse geocoding:", error);
            setRegData(prev => ({ ...prev, location: `Lat: ${latitude.toFixed(2)}, Lng: ${longitude.toFixed(2)}` }));
          }
        },
        (error) => {
          console.error("Error getting location: ", error);
          alert("Could not fetch location. Please ensure location services are enabled.");
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegistering) {
      if (!regData.fullName || !regData.password || !regData.email) {
        alert("Please fill in the required fields (Name, Email, Password).");
        return;
      }
      if (regData.password !== regData.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      const users = JSON.parse(localStorage.getItem('smartFarmUsers') || '{}');
      users[regData.email] = {
        name: regData.fullName,
        phone: regData.phone,
        location: regData.location,
        farmSize: '1 Acre', // Default
        since: new Date().getFullYear().toString(),
        password: regData.password,
        active: true
      };
      localStorage.setItem('smartFarmUsers', JSON.stringify(users));

      alert(`Registration successful for ${regData.fullName}! You can now login.`);
      setIsRegistering(false);
    } else {
      // ── Admin login ──────────────────────────────────────────────
      if (username === 'anbu123@gmail.com' && password === '1234') {
        localStorage.setItem('smartFarmCurrentUser', 'Anbarasi');
        localStorage.setItem('smartFarmRole', 'admin');
        navigate('/admin');
        return;
      }
      // ── Farmer login ─────────────────────────────────────────────
      const users = JSON.parse(localStorage.getItem('smartFarmUsers') || '{}');
      const user = users[username];
      const isCorrectPassword = typeof user === 'object' ? user.password === password : user === password;

      if ((username === 'farmer' && password === '1234') || isCorrectPassword) {
        localStorage.setItem('smartFarmCurrentUser', username);
        localStorage.setItem('smartFarmRole', 'farmer');
        navigate('/dashboard');
      } else {
        alert('Invalid credentials. Please verify your username and password.');
      }
    }
  };

  const inputStyle = {
    width: '100%', 
    padding: '12px 15px 12px 45px', 
    background: 'rgba(255, 255, 255, 0.05)', 
    border: '1px solid var(--glass-border)', 
    borderRadius: '8px',
    color: 'var(--text-main)',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.3s'
  };

  const iconStyle = { position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' };

  return (
    <div style={{ 
      height: '100vh', 
      width: '100vw', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundImage: `linear-gradient(rgba(10, 15, 13, 0.8), rgba(10, 15, 13, 0.9)), url(${farmBg})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '20px'
    }}>
      <div style={{ position: 'absolute', top: '5%', left: '5%', opacity: 0.1 }}><Leaf size={150} color="var(--primary)" /></div>
      <div style={{ position: 'absolute', bottom: '10%', right: '10%', opacity: 0.05 }}><Leaf size={250} color="var(--primary)" /></div>

      <div className="glass-card custom-scrollbar" style={{ 
        width: '400px', 
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: '40px', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center',
        background: 'rgba(10, 15, 13, 0.75)',
        border: '1px solid rgba(46, 204, 113, 0.3)',
        boxShadow: '0 0 40px rgba(46, 204, 113, 0.1)',
        transition: 'height 0.3s ease'
      }}>
        
        <div style={{ 
          width: '60px', height: '60px', background: 'var(--primary)', 
          borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: '20px', boxShadow: '0 0 20px var(--primary-glow)', flexShrink: 0
        }}>
          <Box color="#000" size={32} />
        </div>
        
        <h2 className="glow-text" style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '5px' }}>SMART FARM</h2>
        <p style={{ color: 'var(--text-dim)', marginBottom: '30px', fontSize: '0.9rem' }}>
          {isRegistering ? 'Create Your Farm Profile' : 'Monitoring System Access'}
        </p>

        <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {!isRegistering ? (
            // LOGIN FORM
            <>
              <div style={{ position: 'relative' }}>
                <User size={18} style={iconStyle} />
                <input type="text" placeholder="Username or Email" value={username} onChange={(e) => setUsername(e.target.value)} style={inputStyle} onFocus={(e) => e.target.style.borderColor = 'var(--primary)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
              </div>

              <div style={{ position: 'relative' }}>
                <Lock size={18} style={iconStyle} />
                <input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} onFocus={(e) => e.target.style.borderColor = 'var(--primary)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
                <div onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'var(--text-dim)' }}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: 'var(--text-dim)' }}>
                <input type="checkbox" id="remember" defaultChecked style={{ accentColor: 'var(--primary)' }} />
                <label htmlFor="remember" style={{ cursor: 'pointer' }}>Remember me</label>
              </div>

            </>
          ) : (
            // REGISTRATION FORM
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={iconStyle} />
                  <input type="text" name="fullName" placeholder="____________________" required value={regData.fullName} onChange={handleRegChange} style={inputStyle} onFocus={(e) => e.target.style.borderColor = 'var(--primary)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Phone Number</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={18} style={iconStyle} />
                  <input type="tel" name="phone" placeholder="____________________" value={regData.phone} onChange={handleRegChange} style={inputStyle} onFocus={(e) => e.target.style.borderColor = 'var(--primary)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={iconStyle} />
                  <input type="email" name="email" placeholder="____________________" required value={regData.email} onChange={handleRegChange} style={inputStyle} onFocus={(e) => e.target.style.borderColor = 'var(--primary)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={iconStyle} />
                  <input type={showPassword ? "text" : "password"} name="password" placeholder="____________________" required value={regData.password} onChange={handleRegChange} style={inputStyle} onFocus={(e) => e.target.style.borderColor = 'var(--primary)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
                  <div onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'var(--text-dim)' }}>
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Confirm Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={iconStyle} />
                  <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" placeholder="____________________" required value={regData.confirmPassword} onChange={handleRegChange} style={inputStyle} onFocus={(e) => e.target.style.borderColor = 'var(--primary)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
                  <div onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'var(--text-dim)' }}>
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                 <label style={{ fontSize: '0.9rem', color: 'var(--text-dim)' }}>Location 📍</label>
                 
                 <div style={{ position: 'relative', display: 'flex', gap: '10px' }}>
                  <div style={{ position: 'relative', flex: 1 }}>
                     <MapPin size={18} style={iconStyle} />
                     <input type="text" name="location" placeholder="____________________" readOnly value={regData.location} style={{...inputStyle, background: 'rgba(255, 255, 255, 0.02)', color: 'var(--text-dim)'}} />
                  </div>
                  <button 
                    type="button" 
                    onClick={getLocation}
                    style={{ 
                      padding: '0 15px', background: 'transparent', color: 'var(--primary)', 
                      border: '1px solid var(--primary)', borderRadius: '8px', fontSize: '0.85rem', 
                      fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s', whiteSpace: 'nowrap'
                    }}
                    onMouseOver={(e) => { e.target.style.background = 'var(--primary-glow)'; }}
                    onMouseOut={(e) => { e.target.style.background = 'transparent'; }}
                  >
                    Get My Location
                  </button>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: 'var(--text-dim)', paddingLeft: '5px', marginTop: '5px' }}>
                  <input type="checkbox" name="allowLocation" id="allowLoc" checked={regData.allowLocation} onChange={handleRegChange} style={{ accentColor: 'var(--primary)' }} />
                  <label htmlFor="allowLoc" style={{ cursor: 'pointer' }}>Allow location access</label>
                </div>
              </div>

            </div>
          )}

          <button 
            type="submit" 
            style={{ 
              width: '100%', padding: '14px', background: 'var(--primary)', color: '#000', 
              border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: 'bold', 
              cursor: 'pointer', marginTop: '10px', transition: 'all 0.3s',
              boxShadow: '0 0 15px rgba(46, 204, 113, 0.3)'
            }}
            onMouseOver={(e) => e.target.style.boxShadow = '0 0 25px rgba(46, 204, 113, 0.6)'}
            onMouseOut={(e) => e.target.style.boxShadow = '0 0 15px rgba(46, 204, 113, 0.3)'}
          >
            {isRegistering ? 'Register' : 'Login'}
          </button>
          
          <button 
            type="button" 
            onClick={() => {
               setIsRegistering(!isRegistering);
               // Reset scroll position when toggling
               document.querySelector('.custom-scrollbar').scrollTop = 0;
            }}
            style={{ 
              width: '100%', padding: '12px', background: 'transparent', color: 'var(--primary)', 
              border: '1px solid var(--primary)', borderRadius: '8px', fontSize: '1rem', 
              fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s'
            }}
            onMouseOver={(e) => { e.target.style.background = 'var(--primary-glow)'; }}
            onMouseOut={(e) => { e.target.style.background = 'transparent'; }}
          >
            {isRegistering ? 'Back to Login' : 'Create an Account'}
          </button>

        </form>
      </div>
    </div>
  );
};

export default Login;
