import React from 'react';
import { motion } from 'framer-motion';
import { Wind } from 'lucide-react';
import AnimatedUiIcon from './AnimatedUiIcon';
import { aqiMeta } from '../utils/weatherUtils';

export default function AirQualityCard({ airQuality }) {
  if (!airQuality || airQuality.us_aqi === null || airQuality.us_aqi === undefined) {
    return null;
  }

  const aqi = Math.round(airQuality.us_aqi);
  const meta = aqiMeta(aqi);
  const pct = Math.min(100, Math.max(4, (aqi / 250) * 100));

  const pollutants = [
    { label: 'PM2.5', val: airQuality.pm2_5?.toFixed(1) },
    { label: 'PM10', val: airQuality.pm10?.toFixed(1) },
    { label: 'O₃', val: airQuality.ozone?.toFixed(0) },
    { label: 'NO₂', val: airQuality.nitrogen_dioxide?.toFixed(1) },
  ];

  return (
    <motion.section
      className="glass-card"
      style={{ padding: '18px 20px' }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.24 }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
        }}
      >
        <div className="section-heading">
          <AnimatedUiIcon icon={Wind} size={14} variant="sway" />
          <span>Air quality index</span>
        </div>

        <span
          style={{
            padding: '4px 10px',
            borderRadius: '999px',
            fontSize: '12px',
            fontWeight: 600,
            background: `${meta.color}22`,
            color: meta.color,
            border: `1px solid ${meta.color}55`,
          }}
        >
          {meta.label}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '12px' }}>
        <span style={{ fontSize: '32px', fontWeight: 700, letterSpacing: '-0.8px' }}>
          {aqi}
        </span>
        <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
          {meta.advice}
        </span>
      </div>

      {/* Gradient AQI bar */}
      <div
        style={{
          height: '7px',
          borderRadius: '999px',
          background:
            'linear-gradient(90deg, #34D399 0%, #FBBF24 35%, #FB923C 60%, #F87171 80%, #C084FC 100%)',
          position: 'relative',
          marginBottom: '16px',
        }}
      >
        <motion.div
          initial={{ left: '4%' }}
          animate={{ left: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 140, damping: 18 }}
          style={{
            position: 'absolute',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            width: '13px',
            height: '13px',
            borderRadius: '50%',
            background: '#fff',
            border: '2.5px solid #0F172A',
            boxShadow: '0 2px 6px rgba(0,0,0,0.4)',
          }}
        />
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: '8px',
        }}
      >
        {pollutants.map((p) => (
          <div
            key={p.label}
            style={{
              padding: '8px 10px',
              borderRadius: '14px',
              background: 'var(--pill-bg)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{p.label}</div>
            <div style={{ fontSize: '14px', fontWeight: 700, marginTop: '2px' }}>
              {p.val ?? '--'}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
