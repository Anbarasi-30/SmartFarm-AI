import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SensorCards from './components/SensorCards';
import DigitalTwinView from './components/DigitalTwinView';
import LiveChart from './components/LiveChart';
import StatusPanel from './components/StatusPanel';
import Chatbot from './components/Chatbot';
import Login from './components/Login';
import ProfileModal from './components/ProfileModal';
import SettingsView from './components/SettingsView';
import AdminDashboard from './components/AdminDashboard';
import FarmConditions from './components/FarmConditions';
import { Settings, Home, Activity, Droplets, Bot } from 'lucide-react';

const Dashboard = ({ theme, setTheme, language, setLanguage }) => {
  const [irrigationOn, setIrrigationOn] = useState(false);
  const [weather, setWeather] = useState('Live');
  const [inputMode, setInputMode] = useState('sensor'); // 'sensor' or 'manual'
  const [sensorData, setSensorData] = useState({
    moisture: 67,
    temperature: 24,
    humidity: 54,
    sunlight: 'day',
    rain: false,
    windSpeed: 12
  });
  const [isAutoMode, setIsAutoMode] = useState(true);
  
  const [settings, setSettings] = useState(() => {
    const savedIrrigation = localStorage.getItem('smartFarmIrrigationThresholds');
    const irrigationSettings = savedIrrigation ? JSON.parse(savedIrrigation) : {
      moistureThreshold: 35,
      tempThreshold: 40,
    };

    return {
      sensorRefreshRate: 5,
      moistureThreshold: irrigationSettings.moistureThreshold || 35,
      tempThreshold: irrigationSettings.tempThreshold || 40,
      humidityThreshold: irrigationSettings.humidityThreshold || 30,
      notificationsEnabled: true,
      sensorEnabled: true,
      chatbotEnabled: true,
    };
  });

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Network Optimized', msg: 'Quantum link established with sensor mesh.', time: 'Just now', type: 'success' },
    { id: 2, title: 'Battery Low', msg: 'Drone 04 returning to base for charging.', time: '10m ago', type: 'warning' },
  ]);


  // Automatic Irrigation Logic
  useEffect(() => {
    if (isAutoMode) {
      if (sensorData.rain && irrigationOn) {
        setIrrigationOn(false);
        return;
      }

      const isStressed = sensorData.temperature > settings.tempThreshold || sensorData.moisture < settings.moistureThreshold;
      const isOptimal = sensorData.moisture > 75 && sensorData.temperature <= (settings.tempThreshold - 5);

      if (isStressed && !irrigationOn) {
        setIrrigationOn(true);
      } else if (isOptimal && irrigationOn) {
        setIrrigationOn(false);
      }
    }
  }, [sensorData.moisture, sensorData.temperature, sensorData.rain, isAutoMode, irrigationOn, settings]);
  
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'Smart Farmer',
    email: 'farmer@example.com',
    location: 'Coimbatore, India',
    farmSize: '1/2 Acres',
    memberSince: '2025'
  });

  useEffect(() => {
    const savedName = localStorage.getItem('smartFarmCurrentUser');
    if (savedName) {
      setProfileData(prev => ({
        ...prev,
        name: savedName.charAt(0).toUpperCase() + savedName.slice(1)
      }));
    }
  }, []);

  // Fetch live weather data based on profile location (with offline presentation fallback)
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const query = profileData.location ? profileData.location.split(',')[0].trim() : 'Coimbatore';
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${query}&units=metric&appid=f86c1ad6b42e443aabe54729261803`);
        const data = await response.json();
        
        if (data && data.main) {
          const isNight = data.dt < data.sys.sunrise || data.dt > data.sys.sunset;
          const weatherMain = data.weather[0].main.toLowerCase();
          const isRain = weatherMain.includes('rain') || weatherMain.includes('drizzle') || weatherMain.includes('thunderstorm');
          
          setSensorData(prev => ({
            ...prev,
            temperature: Math.round(data.main.temp),
            humidity: data.main.humidity,
            windSpeed: Math.round(data.wind.speed * 3.6),
            sunlight: isNight ? 'night' : 'day',
            rain: isRain
          }));
          setWeather(isNight ? 'Night' : isRain ? 'Rain' : 'Sun');
        } else {
          throw new Error('Fallback to Simulation Engine (API Key Expired/Empty)');
        }
      } catch (error) {
        console.warn("Weather API Error:", error.message);
        console.warn("Generating robust simulated weather telemetry for Viva presentation.");
        
        const locLower = profileData.location ? profileData.location.toLowerCase() : 'coimbatore';
        let sTemp = 28;
        let sHum = 60;
        let sRain = false;
        
        if (locLower.includes('chennai') || locLower.includes('madras')) { sTemp = 35; sHum = 76; }
        else if (locLower.includes('bangalore') || locLower.includes('bengaluru')) { sTemp = 23; sHum = 65; sRain = true; }
        else if (locLower.includes('delhi')) { sTemp = 38; sHum = 40; }
        else if (locLower.includes('mumbai')) { sTemp = 31; sHum = 80; }
        else if (locLower.includes('pune')) { sTemp = 26; sHum = 55; }
        else if (locLower.includes('kerala')) { sTemp = 29; sHum = 85; sRain = true; }
        else if (locLower.includes('ooty') || locLower.includes('kodaikanal')) { sTemp = 16; sHum = 82; }
        
        // Random live variance (-1 to +2)
        const vTemp = Math.floor(Math.random() * 4) - 1;
        const vHum = Math.floor(Math.random() * 6) - 3;
        
        setSensorData(prev => ({
          ...prev,
          temperature: sTemp + vTemp,
          humidity: sHum + vHum,
          windSpeed: 8 + Math.floor(Math.random() * 6),
          sunlight: 'day',
          rain: sRain
        }));
        setWeather(sRain ? 'Rain' : 'Sun');
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 5 * 60 * 1000); // 5 min refresh
    return () => clearInterval(interval);
  }, [profileData.location]);

  // Automatic Irrigation Logic
  useEffect(() => {
    if (isAutoMode) {
      if (sensorData.rain && irrigationOn) {
        setIrrigationOn(false);
        return;
      }
      
      if (sensorData.moisture < 40 && !irrigationOn) {
        setIrrigationOn(true);
      } else if (sensorData.moisture > 60 && irrigationOn) {
        setIrrigationOn(false);
      }
    }
  }, [sensorData.moisture, sensorData.rain, isAutoMode, irrigationOn]);

  const handleWeatherSimulation = (mode) => {
    setWeather(mode);
    setSensorData(prev => {
      let newState = { ...prev };
      switch(mode) {
        case 'Rain':
          newState.moisture = Math.min(95, prev.moisture + 40);
          newState.temperature = Math.max(18, prev.temperature - 8);
          newState.humidity = 88;
          newState.rain = true;
          newState.sunlight = 'cloudy';
          break;
        case 'Drought':
          newState.moisture = Math.max(12, prev.moisture - 40);
          newState.temperature = Math.min(45, prev.temperature + 10);
          newState.humidity = 20;
          newState.rain = false;
          newState.sunlight = 'day';
          break;
        case 'Night':
          newState.temperature = Math.max(12, prev.temperature - 8);
          newState.sunlight = 'night';
          newState.rain = false;
          break;
        case 'Sun':
        case 'Day':
        case 'Live':
          newState.temperature = Math.min(38, prev.temperature + 5);
          newState.moisture = Math.max(30, prev.moisture - 10);
          newState.sunlight = 'day';
          newState.rain = false;
          newState.humidity = 50;
          break;
        case 'Growth':
          newState.moisture = 65;
          newState.temperature = 24;
          newState.humidity = 60;
          newState.rain = false;
          newState.sunlight = 'day';
          break;
      }
      return newState;
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px', paddingBottom: '30px' }}>
            <SensorCards 
              irrigationOn={irrigationOn} 
              setIrrigationOn={setIrrigationOn}
              inputMode={inputMode}
              setInputMode={setInputMode}
              sensorData={sensorData}
              setSensorData={setSensorData}
              isAutoMode={isAutoMode}
              setIsAutoMode={setIsAutoMode}
              language={language}
            />

            <FarmConditions sensorData={sensorData} language={language} />

            <div className="dashboard-main-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 380px', gap: '25px', alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                <div style={{ height: '400px' }}>
                  <DigitalTwinView 
                    weather={weather} 
                    setWeather={handleWeatherSimulation} 
                    sensorData={sensorData}
                    irrigationOn={irrigationOn}
                    location={profileData.location}
                    language={language}
                  />
                </div>
                <div className="dashboard-sub-grid" style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.6fr', gap: '25px', height: '400px' }}>
                  <LiveChart sensorData={sensorData} language={language} />
                  <StatusPanel sensorData={sensorData} language={language} />
                </div>
              </div>
              <div className={`chatbot-container ${activeTab === 'chatbot' ? 'active-mobile' : 'chatbot-container-desktop'}`} style={{ height: '825px' }}>
                 <Chatbot 
                   irrigationOn={irrigationOn} 
                   setIrrigationOn={setIrrigationOn} 
                   sensorData={sensorData}
                   isAutoMode={isAutoMode}
                   language={language}
                 />
              </div>
            </div>
          </div>
        );
      case 'farmview':
        return <div style={{ height: '85vh' }}><DigitalTwinView weather={weather} setWeather={handleWeatherSimulation} sensorData={sensorData} irrigationOn={irrigationOn} location={profileData.location} language={language} /></div>;
      case 'sensors':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <SensorCards irrigationOn={irrigationOn} setIrrigationOn={setIrrigationOn} inputMode={inputMode} setInputMode={setInputMode} sensorData={sensorData} setSensorData={setSensorData} isAutoMode={isAutoMode} setIsAutoMode={setIsAutoMode} language={language} />
            <div style={{ height: '500px' }}><LiveChart sensorData={sensorData} language={language} /></div>
          </div>
        );
      case 'analytics':
        return (
           <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
             <div style={{ height: '500px' }}><LiveChart sensorData={sensorData} language={language} /></div>
             <div style={{ height: '350px' }}><StatusPanel sensorData={sensorData} language={language} /></div>
           </div>
        );
      case 'chatbot':
        return <div style={{ height: '85vh' }}><Chatbot irrigationOn={irrigationOn} setIrrigationOn={setIrrigationOn} sensorData={sensorData} isAutoMode={isAutoMode} language={language} /></div>;
      case 'settings':
        return <SettingsView profileData={profileData} onUpdateProfile={setProfileData} settings={settings} setSettings={setSettings} theme={theme} setTheme={setTheme} language={language} setLanguage={setLanguage} />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        profileData={profileData}
        language={language}
        onEditProfile={() => setIsProfileModalOpen(true)}
      />
      <div className="main-content-column" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '0 30px' }}>
        <Header 
          profileName={profileData.name} 
          theme={theme} 
          setTheme={setTheme} 
          language={language}
          setLanguage={setLanguage}
          notifications={notifications}
          temperature={sensorData.temperature}
          humidity={sensorData.humidity}
        />
        
        <div style={{ flex: 1, height: 0, overflowY: 'auto', paddingRight: '10px' }}>
          {renderContent()}
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="mobile-bottom-nav">
        <div className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
          <Home size={22} /><span>Home</span>
        </div>
        <div className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
          <Activity size={22} /><span>Analytics</span>
        </div>
        <div className={`nav-item ${activeTab === 'sensors' ? 'active' : ''}`} onClick={() => setActiveTab('sensors')}>
          <Droplets size={22} /><span>Irrigation</span>
        </div>
        <div className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
          <Settings size={22} /><span>Settings</span>
        </div>
      </div>

      {/* Mobile Floating Chatbot FAB */}
      <div className="mobile-chatbot-btn" onClick={() => setActiveTab('chatbot')}>
        <Bot size={28} />
      </div>

      <ProfileModal 
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profileData={profileData}
        onSave={setProfileData}
      />
    </div>
  );
};

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('smartFarmTheme') || 'dark');
  const [language, setLanguage] = useState(() => localStorage.getItem('smartFarmLanguage') || 'en');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('smartFarmTheme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('smartFarmLanguage', language);
  }, [language]);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard theme={theme} setTheme={setTheme} language={language} setLanguage={setLanguage} />} />
        <Route path="/admin" element={<AdminDashboard theme={theme} setTheme={setTheme} language={language} setLanguage={setLanguage} />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
