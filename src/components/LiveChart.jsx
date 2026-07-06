import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from 'recharts';
import { translations } from '../utils/translations';

const data = [
  { time: '08:00', moisture: 45, temperature: 20, humidity: 65 },
  { time: '10:00', moisture: 52, temperature: 22, humidity: 60 },
  { time: '12:00', moisture: 48, temperature: 26, humidity: 55 },
  { time: '14:00', moisture: 42, temperature: 28, humidity: 50 },
  { time: '16:00', moisture: 60, temperature: 25, humidity: 58 },
  { time: '18:00', moisture: 67, temperature: 23, humidity: 62 },
  { time: '20:00', moisture: 65, temperature: 21, humidity: 68 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(5, 8, 7, 0.95)',
        backdropFilter: 'blur(10px)',
        border: '1px solid var(--border)',
        padding: '15px',
        borderRadius: '16px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        zIndex: 100
      }}>
        <p style={{ margin: '0 0 12px 0', fontWeight: '800', color: '#fff', fontSize: '0.9rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>TIMESTAMP: {label} HRS</p>
        {payload.map((entry, index) => (
          <div key={index} style={{ color: entry.color, margin: '8px 0', fontSize: '0.85rem', display: 'flex', justifyContent: 'space-between', gap: '20px', alignItems: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-dim)', fontWeight: '500' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: entry.color }}></div>
              {entry.name}
            </span>
            <span style={{ fontWeight: '800', color: '#fff' }}>{entry.value}{entry.name === 'Temperature' ? '°C' : '%'}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const LiveChart = ({ sensorData, language }) => {
  const t = translations[language] || translations.en;
  
  const chartData = useMemo(() => {
    const newData = [...data];
    if (sensorData) {
      newData[newData.length - 1] = {
        ...newData[newData.length - 1],
        moisture: sensorData.moisture,
        temperature: sensorData.temperature,
        humidity: sensorData.humidity
      };
    }
    return newData;
  }, [sensorData]);

  return (
    <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#fff' }}>{t.liveTelemetry}</h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{t.sensorDataAggregated}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
             <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }}></div>
             <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: '600' }}>{t.soilMoisture.toUpperCase()}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
             <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--secondary)' }}></div>
             <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', fontWeight: '600' }}>{t.humidityLabel.toUpperCase()}</span>
          </div>
        </div>
      </div>
      
      <div style={{ width: '100%', height: '250px', marginTop: '10px' }}>
        <ResponsiveContainer width="99%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorHumidity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="var(--text-dim)" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              dy={15}
              fontWeight={600}
            />
            <YAxis 
              stroke="var(--text-dim)" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              dx={-5}
              fontWeight={600}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }} />
            <Area 
              type="monotone" 
              dataKey="moisture" 
              name={t.soilMoisture} 
              stroke="var(--primary)" 
              fillOpacity={1} 
              fill="url(#colorMoisture)" 
              strokeWidth={3}
            />
            <Area 
              type="monotone" 
              dataKey="humidity" 
              name={t.humidityLabel} 
              stroke="var(--secondary)" 
              fillOpacity={1} 
              fill="url(#colorHumidity)" 
              strokeWidth={3}
            />
            <Line 
              type="monotone" 
              dataKey="temperature" 
              name={t.temperature} 
              stroke="#e74c3c" 
              strokeWidth={2} 
              strokeDasharray="5 5"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default LiveChart;
