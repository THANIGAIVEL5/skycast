import React, { Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Sunrise, Sunset } from 'lucide-react';
import AnimatedNumber from './AnimatedNumber';
import AnimatedUiIcon from './AnimatedUiIcon';
import WeatherIllustration from './WeatherIllustration';
import { formatClockTime, formatTemp, mapWmoCondition, uvCategory } from '../utils/weatherUtils';

const WeatherOrb3D = lazy(() => import('./WeatherOrb3D'));
const ORB_SIZES = { S: 136, M: 174, L: 214 };
const ORB_SIZE_KEY = 'atmos_orb_size_v1';

const CATEGORY_GLOW = {
  sunny: 'rgba(245, 184, 46, 0.45)',
  rainy: 'rgba(71, 153, 245, 0.45)',
  stormy: 'rgba(140, 89, 242, 0.45)',
  snowy: 'rgba(115, 199, 245, 0.45)',
  cloudy: 'rgba(143, 163, 199, 0.35)',
  night: 'rgba(122, 128, 224, 0.40)',
};

export default function MainWeatherCard({ city, weather, unit }) {
  const [orbSizeKey, setOrbSizeKey] = useState(() => {
    try {
      const saved = localStorage.getItem(ORB_SIZE_KEY);
      return saved && ORB_SIZES[saved] ? saved : 'M';
    } catch {
      return 'M';
    }
  });
  const orbPx = ORB_SIZES[orbSizeKey] || ORB_SIZES.M;

  const handleOrbSizeChange = (key) => {
    setOrbSizeKey(key);
    try {
      localStorage.setItem(ORB_SIZE_KEY, key);
    } catch {
      // Ignore storage failures
    }
  };
  const cur = weather.current;
  const today = weather.daily?.[0];
  const { category, label } = mapWmoCondition(cur.weather_code, cur.is_day === 1);
  const glowColor = CATEGORY_GLOW[category] || CATEGORY_GLOW.sunny;

  const updatedText = weather.fetchedAt
    ? new Date(weather.fetchedAt).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })
    : '--:--';

  return (
    <motion.section
      className="glass-card hero-stage"
      style={{
        borderColor: glowColor,
        boxShadow: `0 16px 40px -12px ${glowColor.replace(/[\d.]+\)$/, '0.24)')}`,
      }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Top location & timestamp strip */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '10px',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px 6px 8px',
            borderRadius: '999px',
            background: 'var(--pill-bg)',
            border: '1px solid var(--glass-border)',
          }}
        >
          <span
            style={{
              width: 26,
              height: 26,
              borderRadius: '50%',
              background: 'rgba(14, 165, 233, 0.18)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <AnimatedUiIcon icon={MapPin} size={14} color="#7DA6C9" variant="float" />
          </span>
          <span style={{ fontSize: '14px', fontWeight: 600 }}>{city.name}</span>
          {city.country && (
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {city.country}
            </span>
          )}
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            borderRadius: '999px',
            background: 'var(--pill-bg)',
            border: '1px solid var(--divider)',
            fontSize: '12px',
            color: 'var(--text-secondary)',
          }}
        >
          <AnimatedUiIcon icon={Clock} size={13} variant="pulse" />
          <span>Updated {updatedText}</span>
        </div>
      </div>

      {/* Open Atmospheric Hero (Image 3 inspired) */}
      <div className="hero-split">
        <div style={{ minWidth: 0 }}>
          <h1
            style={{
              fontSize: 'clamp(36px, 5.2vw, 58px)',
              fontWeight: 600,
              letterSpacing: '-1.4px',
              lineHeight: 1.04,
              overflowWrap: 'break-word',
            }}
          >
            {label}
          </h1>
          <p
            style={{
              fontSize: '15px',
              color: 'var(--text-secondary)',
              marginTop: '8px',
              maxWidth: '460px',
              lineHeight: 1.5,
            }}
          >
            Feels like <strong>{formatTemp(cur.apparent_temperature, unit, true)}</strong>,{' '}
            {Math.round(cur.relative_humidity_2m)}% humidity, UV index{' '}
            <strong>{(cur.uv_index ?? 0).toFixed(1)}</strong> ({uvCategory(cur.uv_index ?? 0)}).
          </p>

          <div className="hero-metrics-row">
            <span
              style={{
                fontSize: 'clamp(72px, 11vw, 108px)',
                fontWeight: 300,
                lineHeight: 0.9,
                letterSpacing: '-5px',
              }}
            >
              <AnimatedNumber
                value={unit === 'C' ? cur.temperature_2m : (cur.temperature_2m * 9) / 5 + 32}
              />
              °{unit}
            </span>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
                fontSize: '13px',
                color: 'var(--text-secondary)',
              }}
            >
              <div style={{ display: 'flex', gap: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>
                <span>High {formatTemp(today?.maxTemp, unit)}</span>
                <span style={{ color: 'var(--text-secondary)' }}>
                  Low {formatTemp(today?.minTemp, unit)}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '14px' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <AnimatedUiIcon icon={Sunrise} size={14} color="#D4A359" variant="float" />
                  {formatClockTime(today?.sunrise)}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <AnimatedUiIcon icon={Sunset} size={14} color="#C98A5B" variant="float" />
                  {formatClockTime(today?.sunset)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
          <Suspense fallback={<WeatherIllustration category={category} size={orbPx} />}>
            <WeatherOrb3D category={category} size={orbPx} />
          </Suspense>

          <div
            role="group"
            aria-label="Character size variation"
            style={{
              display: 'inline-flex',
              padding: '2px',
              borderRadius: '999px',
              background: 'var(--pill-bg)',
              border: '1px solid var(--glass-border)',
              gap: '2px',
            }}
          >
            {Object.keys(ORB_SIZES).map((k) => {
              const active = orbSizeKey === k;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => handleOrbSizeChange(k)}
                  title={`Character size ${k} (${ORB_SIZES[k]}px)`}
                  style={{
                    border: 'none',
                    borderRadius: '999px',
                    padding: '3px 9px',
                    fontSize: '10.5px',
                    fontWeight: active ? 700 : 500,
                    background: active ? 'var(--pill-active)' : 'transparent',
                    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                    cursor: 'pointer',
                  }}
                >
                  {k}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
