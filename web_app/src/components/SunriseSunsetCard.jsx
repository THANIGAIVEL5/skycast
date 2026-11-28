import React from 'react';
import { motion } from 'framer-motion';
import { Sunrise, Sunset } from 'lucide-react';
import AnimatedUiIcon from './AnimatedUiIcon';
import { formatClockTime } from '../utils/weatherUtils';

export default function SunriseSunsetCard({ today, currentIsoTime }) {
  if (!today?.sunrise || !today?.sunset) return null;

  const parseMinutes = (iso) => {
    const timePart = iso?.split('T')[1];
    if (!timePart) return 0;
    const [h, m] = timePart.split(':').map(Number);
    return h * 60 + m;
  };

  const riseMin = parseMinutes(today.sunrise);
  const setMin = parseMinutes(today.sunset);
  const nowMin = parseMinutes(currentIsoTime);

  const totalDaylight = Math.max(1, setMin - riseMin);
  const progress = Math.min(1, Math.max(0, (nowMin - riseMin) / totalDaylight));

  const daylightHours = Math.floor(totalDaylight / 60);
  const daylightMins = totalDaylight % 60;

  // Semi-circle arc math (cx=120, cy=96, r=76)
  const angle = Math.PI * (1 - progress);
  const sunX = 120 + 76 * Math.cos(angle);
  const sunY = 96 - 76 * Math.sin(angle);

  return (
    <motion.section
      className="glass-card"
      style={{ padding: '18px 20px' }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.2 }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '6px',
        }}
      >
        <span className="section-heading">
          Sunrise and sunset
        </span>
        <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
          {daylightHours}h {daylightMins}m daylight
        </span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', margin: '4px 0' }}>
        <svg width="240" height="112" viewBox="0 0 240 112">
          <defs>
            <linearGradient id="solarArc" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#FB923C" />
            </linearGradient>
          </defs>
          {/* Horizon line */}
          <line
            x1="24"
            y1="96"
            x2="216"
            y2="96"
            stroke="var(--divider)"
            strokeWidth="1.5"
          />
          {/* Dotted full arc */}
          <path
            d="M 44 96 A 76 76 0 0 1 196 96"
            fill="none"
            stroke="var(--track-bg)"
            strokeWidth="2.5"
            strokeDasharray="4 4"
          />
          {/* Elapsed arc */}
          <path
            d={`M 44 96 A 76 76 0 0 1 ${sunX.toFixed(1)} ${sunY.toFixed(1)}`}
            fill="none"
            stroke="url(#solarArc)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Sun indicator */}
          <circle cx={sunX} cy={sunY} r="10" fill="rgba(251, 191, 36, 0.25)" />
          <circle cx={sunX} cy={sunY} r="5.5" fill="#FBBF24" stroke="#FFFBEB" strokeWidth="1.5" />
        </svg>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '13px',
          marginTop: '2px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AnimatedUiIcon icon={Sunrise} size={16} color="#D4A359" variant="float" />
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Sunrise</div>
            <strong>{formatClockTime(today.sunrise)}</strong>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', textAlign: 'right' }}>
          <div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Sunset</div>
            <strong>{formatClockTime(today.sunset)}</strong>
          </div>
          <AnimatedUiIcon icon={Sunset} size={16} color="#C98A5B" variant="float" />
        </div>
      </div>
    </motion.section>
  );
}
