import React from 'react';
import { ShieldCheck, Activity, Droplets, Zap, Cpu } from 'lucide-react';
import { translations } from '../utils/translations';

const StatusPanel = ({ sensorData, language }) => {
  const t = translations[language] || translations.en;
  const isAlert = sensorData.temperature > 40 || sensorData.moisture < 25;

  return (
    <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary)' }}>
        <ShieldCheck size={20} />
        <h3 style={{ fontSize: '1rem', fontWeight: '800', letterSpacing: '1px' }}>{t.systemStatus}</h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {[
          { label: t.securityNet, val: t.active, icon: <Zap size={16} />, color: 'var(--primary)' },
          { label: t.cloudLink, val: t.nominal, icon: <Activity size={16} />, color: 'var(--primary)' },
          { label: t.dataMesh, val: t.synchronized, icon: <Cpu size={16} />, color: 'var(--primary)' },
          { label: t.drainage, val: t.close, icon: <Droplets size={16} />, color: 'var(--text-dim)' },
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: item.color }}>{item.icon}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)', fontWeight: '600' }}>{item.label}</span>
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: '700', color: item.color === 'var(--primary)' ? 'var(--primary)' : 'var(--text-dim)' }}>{item.val}</span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 'auto', padding: '15px', borderRadius: '15px', background: isAlert ? 'rgba(231, 76, 60, 0.05)' : 'rgba(46, 204, 113, 0.05)', border: `1px solid ${isAlert ? 'var(--danger)' : 'var(--primary)'}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <div className={isAlert ? 'red-dot pulse' : 'green-dot'} />
          <span style={{ fontSize: '0.8rem', fontWeight: '800', color: isAlert ? 'var(--danger)' : 'var(--primary)' }}>
            {isAlert ? t.anomalyDetected : 'ALL SYSTEMS GO'}
          </span>
        </div>
        <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', lineHeight: '1.4' }}>
          {isAlert ? t.anomalyDesc : 'Monitoring 12 sub-nodes. Stability at delta 0.04.'}
        </p>
      </div>
    </div>
  );
};

export default StatusPanel;
