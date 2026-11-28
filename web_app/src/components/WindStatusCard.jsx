import React from 'react';
import { motion } from 'framer-motion';
import { Wind } from 'lucide-react';
import AnimatedUiIcon from './AnimatedUiIcon';
import { windDirectionLabel } from '../utils/weatherUtils';

export default function WindStatusCard({ current, hourly = [] }) {
  const speeds = hourly.slice(0, 14).map((h) => h.wind_speed || 0);
  const maxWind = Math.max(15, ...speeds);

  return (
    <motion.section
      className="glass-card"
      style={{ padding: '18px 20px' }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.18 }}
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
          <AnimatedUiIcon icon={Wind} size={14} color="#77A896" variant="sway" />
          <span>Wind status</span>
        </div>
        <span style={{ fontSize: '18px', fontWeight: 700 }}>
          {Number(current.wind_speed_10m).toFixed(1)}{' '}
          <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-muted)' }}>
            km/h {windDirectionLabel(current.wind_direction_10m)}
          </span>
        </span>
      </div>

      {/* 14-hour animated wind bar visualization */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: '6px',
          height: '56px',
          paddingTop: '8px',
        }}
      >
        {speeds.map((spd, idx) => {
          const hPct = Math.max(14, (spd / maxWind) * 100);
          return (
            <motion.div
              key={idx}
              title={`${Math.round(spd)} km/h`}
              initial={{ scaleY: 0, opacity: 0.4 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 20,
                delay: idx * 0.03,
              }}
              style={{
                flex: 1,
                height: `${hPct}%`,
                transformOrigin: 'bottom',
                borderRadius: '999px',
                background:
                  idx === 0
                    ? 'linear-gradient(180deg, #7da6c9, #5a7d9c)'
                    : 'var(--track-bg)',
              }}
            />
          );
        })}
      </div>
    </motion.section>
  );
}
