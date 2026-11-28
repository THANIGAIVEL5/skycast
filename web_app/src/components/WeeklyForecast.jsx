import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, ChevronDown, Droplets, Sun, Wind } from 'lucide-react';
import AnimatedUiIcon from './AnimatedUiIcon';
import WeatherIcon from './WeatherIcon';
import { formatTemp, mapWmoCondition } from '../utils/weatherUtils';

export default function WeeklyForecast({ daily = [], unit }) {
  const [expandedIdx, setExpandedIdx] = useState(null);

  if (!daily.length) return null;

  const weekMin = Math.min(...daily.map((d) => d.minTemp));
  const weekMax = Math.max(...daily.map((d) => d.maxTemp));
  const span = Math.max(1, weekMax - weekMin);

  const formatDayDate = (isoDate, idx) => {
    const d = new Date(`${isoDate}T00:00:00`);
    const dayName = idx === 0 ? 'Today' : d.toLocaleDateString([], { weekday: 'short' });
    const dateStr = d.toLocaleDateString([], { month: 'short', day: 'numeric' });
    return { dayName, dateStr };
  };

  return (
    <motion.section
      className="glass-card"
      style={{ padding: '18px 20px' }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.14 }}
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
          <AnimatedUiIcon icon={CalendarDays} size={14} variant="pulse" />
          <span>7-day forecast</span>
        </div>
        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
          Tap a day for details
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {daily.map((day, idx) => {
          const { dayName, dateStr } = formatDayDate(day.date, idx);
          const leftPct = ((day.minTemp - weekMin) / span) * 100;
          const widthPct = Math.max(10, ((day.maxTemp - day.minTemp) / span) * 100);
          const isExpanded = expandedIdx === idx;
          const { label } = mapWmoCondition(day.weather_code, true);

          return (
            <div
              key={day.date}
              style={{
                borderBottom: idx < daily.length - 1 ? '1px solid var(--divider)' : 'none',
              }}
            >
              <button
                type="button"
                className="daily-row-btn"
                onClick={() => setExpandedIdx(isExpanded ? null : idx)}
              >
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 600 }}>{dayName}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{dateStr}</div>
                </div>

                <WeatherIcon code={day.weather_code} isDay size={20} />

                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: day.rainProb > 0 ? '#38BDF8' : 'var(--text-muted)',
                  }}
                >
                  {day.rainProb > 0 ? `${day.rainProb}%` : '0%'}
                </span>

                <span
                  style={{
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    textAlign: 'right',
                  }}
                >
                  {formatTemp(day.minTemp, unit)}
                </span>

                <div
                  style={{
                    height: '6px',
                    borderRadius: '999px',
                    background: 'var(--track-bg)',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      left: `${leftPct}%`,
                      width: `${Math.min(100 - leftPct, widthPct)}%`,
                      borderRadius: '999px',
                      background: 'linear-gradient(90deg, #38BDF8, #FBBF24, #F97316)',
                    }}
                  />
                </div>

                <span style={{ fontSize: '13px', fontWeight: 700, textAlign: 'right' }}>
                  {formatTemp(day.maxTemp, unit)}
                </span>

                <ChevronDown
                  size={15}
                  style={{
                    color: 'var(--text-muted)',
                    transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div
                      style={{
                        margin: '0 4px 12px',
                        padding: '10px 14px',
                        borderRadius: '16px',
                        background: 'var(--pill-bg)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        gap: '12px',
                        fontSize: '12px',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <span>Condition: <strong>{label}</strong></span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <AnimatedUiIcon icon={Droplets} size={13} color="#7DA6C9" variant="float" /> Rain: <strong>{day.rainProb}%</strong>
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <AnimatedUiIcon icon={Wind} size={13} color="#77A896" variant="sway" /> Max Wind: <strong>{Math.round(day.windMax)} km/h</strong>
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <AnimatedUiIcon icon={Sun} size={13} color="#D4A359" variant="spin" /> Max UV: <strong>{day.uvMax.toFixed(1)}</strong>
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
