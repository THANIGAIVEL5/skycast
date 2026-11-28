import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Cloud,
  Droplets,
  Eye,
  Gauge,
  Sun,
  Thermometer,
  Wind,
} from 'lucide-react';
import AnimatedUiIcon from './AnimatedUiIcon';
import { aqiMeta, formatTemp, uvCategory, windDirectionLabel } from '../utils/weatherUtils';

export default function WeatherDetailsGrid({ current, airQuality, unit }) {
  const visibilityKm =
    current.visibility !== undefined && current.visibility !== null
      ? (current.visibility / 1000).toFixed(1)
      : '--';
  const aqiValue = airQuality?.us_aqi ?? null;
  const aqiInfo = aqiValue !== null ? aqiMeta(aqiValue) : null;

  const cards = [
    {
      label: 'Humidity',
      value: `${Math.round(current.relative_humidity_2m)}%`,
      sub: current.relative_humidity_2m > 70 ? 'Humid air' : 'Comfortable',
      icon: Droplets,
      color: '#7DA6C9',
      variant: 'float',
    },
    {
      label: 'Wind',
      value: `${Math.round(current.wind_speed_10m)} km/h`,
      sub: `${windDirectionLabel(current.wind_direction_10m)} (${Math.round(current.wind_direction_10m || 0)}°)`,
      icon: Wind,
      color: '#77A896',
      variant: 'sway',
    },
    {
      label: 'Pressure',
      value: `${Math.round(current.surface_pressure)} hPa`,
      sub: current.surface_pressure >= 1013 ? 'Steady high' : 'Low system',
      icon: Gauge,
      color: '#9A92C2',
      variant: 'rock',
    },
    {
      label: 'UV index',
      value: (current.uv_index ?? 0).toFixed(1),
      sub: uvCategory(current.uv_index ?? 0),
      icon: Sun,
      color: '#D4A359',
      variant: 'spin',
    },
    {
      label: 'Visibility',
      value: `${visibilityKm} km`,
      sub: Number(visibilityKm) >= 10 ? 'Clear view' : 'Reduced range',
      icon: Eye,
      color: '#7E9EC2',
      variant: 'blink',
    },
    {
      label: 'Cloud cover',
      value: `${Math.round(current.cloud_cover ?? 0)}%`,
      sub: (current.cloud_cover ?? 0) > 60 ? 'Mostly overcast' : 'Open sky',
      icon: Cloud,
      color: '#94A3B8',
      variant: 'sway',
    },
    {
      label: 'Dew point',
      value: formatTemp(current.dew_point_2m, unit, true),
      sub: 'Condensation temp',
      icon: Thermometer,
      color: '#C98A5B',
      variant: 'pulse',
    },
    {
      label: 'Air quality',
      value: aqiValue !== null ? `${Math.round(aqiValue)} AQI` : '--',
      sub: aqiInfo ? aqiInfo.label : 'Unavailable',
      icon: Activity,
      color: aqiInfo ? aqiInfo.color : '#94A3B8',
      variant: 'pulse',
    },
  ];

  return (
    <motion.section
      className="details-grid"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.16 }}
    >
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <motion.div
            key={c.label}
            className="glass-card"
            whileHover={{ y: -2 }}
            style={{
              padding: '15px 16px',
              borderRadius: '22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '8px',
            }}
          >
            <div className="section-heading" style={{ fontSize: '12px' }}>
              <AnimatedUiIcon icon={Icon} size={14} color={c.color} variant={c.variant} />
              <span>{c.label}</span>
            </div>
            <div style={{ fontSize: '21px', fontWeight: 700, letterSpacing: '-0.4px' }}>
              {c.value}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{c.sub}</div>
          </motion.div>
        );
      })}
    </motion.section>
  );
}
