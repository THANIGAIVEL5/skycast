import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Droplets } from 'lucide-react';
import AnimatedUiIcon from './AnimatedUiIcon';
import WeatherIcon from './WeatherIcon';
import { formatTemp } from '../utils/weatherUtils';

export default function HourlyForecast({ hourly = [], unit }) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!hourly.length) return null;

  const formatHour = (iso, idx) => {
    if (idx === 0) return 'Now';
    const timePart = iso.split('T')[1];
    if (!timePart) return iso;
    const h = parseInt(timePart.split(':')[0], 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    return `${h % 12 || 12} ${ampm}`;
  };

  // Build smooth SVG spline over first 12 hours
  const slice = hourly.slice(0, 12);
  const temps = slice.map((h) => h.temperature);
  const minT = Math.min(...temps);
  const maxT = Math.max(...temps);
  const span = Math.max(1, maxT - minT);

  const W = 600;
  const H = 88;
  const padX = 20;
  const padY = 16;

  const points = slice.map((h, i) => {
    const x = padX + (i / Math.max(1, slice.length - 1)) * (W - padX * 2);
    const y = padY + (1 - (h.temperature - minT) / span) * (H - padY * 2);
    return { x, y, item: h, i };
  });

  const linePath = points.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = arr[i - 1];
    const cx = (prev.x + pt.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${H} L ${points[0].x} ${H} Z`;
  const selected = points[Math.min(activeIdx, points.length - 1)];

  return (
    <motion.section
      className="glass-card"
      style={{ padding: '20px' }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.08 }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
          gap: '12px',
        }}
      >
        <div className="section-heading">
          <AnimatedUiIcon icon={Clock} size={14} variant="pulse" />
          <span>Hourly temperature curve (24h)</span>
        </div>
        {selected && (
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 600 }}>
            {formatHour(selected.item.time, selected.i)} —{' '}
            {formatTemp(selected.item.temperature, unit, true)} ({selected.item.precipitation_probability}% rain)
          </div>
        )}
      </div>

      {/* Smooth Spline Area Chart */}
      <div style={{ width: '100%', overflow: 'hidden', marginBottom: '12px' }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: '84px', display: 'block' }}>
          <defs>
            <linearGradient id="hourlyArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7da6c9" stopOpacity="0.30" />
              <stop offset="100%" stopColor="#7da6c9" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <motion.path
            d={areaPath}
            fill="url(#hourlyArea)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
          <motion.path
            d={linePath}
            fill="none"
            stroke="#7da6c9"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
          {points.map((pt) => {
            const isSel = pt.i === activeIdx;
            return (
              <circle
                key={pt.i}
                cx={pt.x}
                cy={pt.y}
                r={isSel ? 5.5 : 3}
                fill={isSel ? '#d4a359' : '#7da6c9'}
                stroke="#0B0F19"
                strokeWidth="1.5"
                style={{ cursor: 'pointer' }}
                onClick={() => setActiveIdx(pt.i)}
              />
            );
          })}
        </svg>
      </div>

      {/* Scrollable Hour Capsules */}
      <div className="hourly-scroll">
        {hourly.map((item, idx) => {
          const isNow = idx === 0;
          const isSelected = idx === activeIdx;
          return (
            <button
              key={item.time}
              type="button"
              onClick={() => setActiveIdx(idx)}
              style={{
                minWidth: '72px',
                padding: '12px 8px',
                borderRadius: '20px',
                background: isSelected || isNow ? 'var(--pill-active)' : 'var(--pill-bg)',
                border: isSelected
                  ? '1px solid var(--glass-highlight)'
                  : '1px solid var(--divider)',
                color: 'var(--text-primary)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                flexShrink: 0,
                cursor: 'pointer',
              }}
            >
              <span
                style={{
                  fontSize: '12px',
                  fontWeight: isNow ? 700 : 500,
                  color: isNow ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                {formatHour(item.time, idx)}
              </span>

              <WeatherIcon code={item.weather_code} isDay={item.is_day} size={22} />

              <span style={{ fontSize: '15px', fontWeight: 700 }}>
                {formatTemp(item.temperature, unit)}
              </span>

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '3px',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: item.precipitation_probability > 0 ? '#38BDF8' : 'var(--text-muted)',
                }}
              >
                <AnimatedUiIcon icon={Droplets} size={10} variant="float" />
                {item.precipitation_probability}%
              </span>
            </button>
          );
        })}
      </div>
    </motion.section>
  );
}
