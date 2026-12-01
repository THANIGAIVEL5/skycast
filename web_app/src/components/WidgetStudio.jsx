import React, { Suspense, lazy, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Droplets, MapPin, Sun, Wind } from 'lucide-react';
import AnimatedNumber from './AnimatedNumber';
import AnimatedUiIcon from './AnimatedUiIcon';
import LiquidGlassSurface from './LiquidGlassSurface';
import LiquidLogoMark from './LiquidLogoMark';
import WeatherIcon from './WeatherIcon';
import WeatherIllustration from './WeatherIllustration';
import { formatTemp, mapWmoCondition, uvCategory } from '../utils/weatherUtils';

const LazyWeatherOrb3D = lazy(() => import('./WeatherOrb3D'));
const WeatherOrb3D = (props) => (
  <Suspense fallback={<WeatherIllustration category={props.category} size={props.size || 80} />}>
    <LazyWeatherOrb3D {...props} />
  </Suspense>
);

const WIDGET_LAYOUTS = [
  { id: 'pill', name: 'Pill 2×1' },
  { id: 'square', name: 'Tile 2×2' },
  { id: 'phone', name: 'Card 4×4' },
  { id: 'wide', name: 'Strip 4×2' },
];

const SURFACE_STYLES = [
  { id: 'frost', name: 'Frost' },
  { id: 'solar', name: 'Sand' },
  { id: 'slate', name: 'Slate' },
];

export default function WidgetStudio({ city, weather, unit }) {
  const [layoutMode, setLayoutMode] = useState('square');
  const [surfaceMode, setSurfaceMode] = useState('frost');
  const containerRef = useRef(null);

  const cur = weather.current;
  const today = weather.daily?.[0];
  const { category, label } = mapWmoCondition(cur.weather_code, cur.is_day === 1);
  const hours = (weather.hourly || []).slice(0, 5);

  const formatHour = (iso, idx) => {
    if (idx === 0) return 'Now';
    const timePart = iso.split('T')[1];
    if (!timePart) return iso;
    const h = parseInt(timePart.split(':')[0], 10);
    return `${h % 12 || 12}${h >= 12 ? 'p' : 'a'}`;
  };

  const isSand = surfaceMode === 'solar';
  const isSlate = surfaceMode === 'slate';
  const tempVal = unit === 'C' ? cur.temperature_2m : (cur.temperature_2m * 9) / 5 + 32;

  const cardBg = isSand
    ? 'linear-gradient(165deg, rgba(235, 214, 178, 0.85) 0%, rgba(214, 173, 125, 0.82) 100%)'
    : isSlate
      ? 'linear-gradient(160deg, rgba(30, 38, 56, 0.82) 0%, rgba(10, 14, 23, 0.90) 100%)'
      : 'linear-gradient(160deg, rgba(255, 255, 255, 0.14) 0%, rgba(15, 23, 42, 0.58) 100%)';

  const cardText = isSand ? '#1E293B' : '#F8FAFC';
  const subSurface = isSand ? 'rgba(255,255,255,0.40)' : 'rgba(255,255,255,0.09)';
  const subBorder = isSand ? 'rgba(255,255,255,0.60)' : 'rgba(255,255,255,0.20)';

  const maxWidth =
    layoutMode === 'wide'
      ? 'min(100%, 600px)'
      : layoutMode === 'square'
        ? 'min(100%, 260px)'
        : layoutMode === 'pill'
          ? 'min(100%, 304px)'
          : 'min(100%, 320px)';

  return (
    <motion.section
      ref={containerRef}
      className="glass-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
        padding: '16px 16px 28px',
        borderRadius: '24px',
      }}
    >
      {/* Compact Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            padding: '3px',
            borderRadius: '999px',
            background: 'var(--pill-bg)',
            border: '1px solid var(--glass-border)',
            gap: '3px',
          }}
        >
          {WIDGET_LAYOUTS.map((opt) => {
            const active = layoutMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLayoutMode(opt.id)}
                style={{
                  position: 'relative',
                  padding: '5px 11px',
                  borderRadius: '999px',
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  fontSize: '12px',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="widgetLayoutPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '999px',
                      background: 'var(--pill-active)',
                      border: '1px solid var(--glass-highlight)',
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{opt.name}</span>
              </button>
            );
          })}
        </div>

        <div
          style={{
            display: 'inline-flex',
            padding: '3px',
            borderRadius: '999px',
            background: 'var(--pill-bg)',
            border: '1px solid var(--glass-border)',
            gap: '3px',
          }}
        >
          {SURFACE_STYLES.map((opt) => {
            const active = surfaceMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSurfaceMode(opt.id)}
                style={{
                  position: 'relative',
                  padding: '5px 11px',
                  borderRadius: '999px',
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  fontSize: '12px',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="widgetSurfacePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '999px',
                      background: 'var(--pill-active)',
                      border: '1px solid var(--glass-highlight)',
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{opt.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Morphing Compact Widget Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${layoutMode}-${surfaceMode}-${city.id}`}
          initial={{ opacity: 0, scale: 0.92, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: -8 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          style={{ width: '100%', maxWidth, display: 'flex', justifyContent: 'center' }}
        >
          <LiquidGlassSurface
            displacementScale={16}
            elasticity={0.25}
            cornerRadius={layoutMode === 'pill' ? 999 : 26}
            style={{ width: '100%' }}
          >
            {/* 1. COMPACT PILL WIDGET (2x1) */}
            {layoutMode === 'pill' && (
              <motion.div
                whileHover={{ y: -2 }}
                style={{
                  width: '100%',
                  borderRadius: '999px',
                  padding: '10px 18px',
                  background: cardBg,
                  border: `1px solid ${subBorder}`,
                  color: cardText,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <WeatherOrb3D category={category} size={46} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 700 }}>{city.name}</div>
                    <div style={{ fontSize: '11px', opacity: 0.78 }}>{label}</div>
                  </div>
                </div>
                <div style={{ fontSize: '26px', fontWeight: 300, letterSpacing: '-1px' }}>
                  <AnimatedNumber value={tempVal} />°{unit}
                </div>
              </motion.div>
            )}

            {/* 2. COMPACT SQUARE TILE WIDGET (2x2) */}
            {layoutMode === 'square' && (
              <motion.div
                whileHover={{ y: -3 }}
                style={{
                  width: '100%',
                  aspectRatio: '1 / 1',
                  borderRadius: '26px',
                  padding: '16px',
                  background: cardBg,
                  border: `1px solid ${subBorder}`,
                  color: cardText,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px', fontWeight: 700 }}>
                    <AnimatedUiIcon icon={MapPin} size={13} variant="float" />
                    <span>{city.name}</span>
                  </div>
                  <LiquidLogoMark size={22} />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontSize: '46px', fontWeight: 300, letterSpacing: '-2px', lineHeight: 1 }}>
                    <AnimatedNumber value={tempVal} />°
                  </div>
                  <WeatherOrb3D category={category} size={82} />
                </div>

                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>{label}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', opacity: 0.8, marginTop: '5px' }}>
                    <span>H {formatTemp(today?.maxTemp, unit)} / L {formatTemp(today?.minTemp, unit)}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                      <AnimatedUiIcon icon={Droplets} size={11} variant="float" />
                      {Math.round(cur.relative_humidity_2m)}%
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 3. COMPACT PHONE CARD WIDGET (4x4) */}
            {layoutMode === 'phone' && (
              <motion.div
                whileHover={{ y: -2 }}
                style={{
                  width: '100%',
                  borderRadius: '26px',
                  padding: '18px 16px',
                  background: cardBg,
                  border: `1px solid ${subBorder}`,
                  color: cardText,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: '10px',
                }}
              >
                <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '15px', fontWeight: 700 }}>
                    <AnimatedUiIcon icon={MapPin} size={14} variant="float" />
                    <span>{city.name}</span>
                  </div>
                  <LiquidLogoMark size={22} />
                </div>

                <WeatherOrb3D category={category} size={98} />

                <div>
                  <div style={{ fontSize: '50px', fontWeight: 300, lineHeight: 0.94, letterSpacing: '-2.5px' }}>
                    <AnimatedNumber value={tempVal} />°{unit}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 600, marginTop: '5px' }}>{label}</div>
                  <div style={{ fontSize: '11px', opacity: 0.78, marginTop: '2px' }}>
                    H {formatTemp(today?.maxTemp, unit)} / L {formatTemp(today?.minTemp, unit)}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', width: '100%' }}>
                  {hours.slice(0, 4).map((h, i) => (
                    <motion.div
                      key={h.time}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.06, type: 'spring', stiffness: 260, damping: 20 }}
                      whileHover={{ y: -2, scale: 1.04 }}
                      style={{
                        padding: '8px 4px',
                        borderRadius: '14px',
                        background: subSurface,
                        border: `1px solid ${subBorder}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '11px',
                      }}
                    >
                      <span style={{ fontSize: '10px', opacity: 0.82 }}>{formatHour(h.time, i)}</span>
                      <WeatherIcon code={h.weather_code} isDay={h.is_day} size={16} />
                      <strong>{formatTemp(h.temperature, unit)}</strong>
                    </motion.div>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', width: '100%' }}>
                  <motion.div whileHover={{ y: -2 }} style={{ padding: '7px 6px', borderRadius: '14px', background: subSurface, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', fontSize: '11px' }}>
                    <AnimatedUiIcon icon={Droplets} size={12} variant="float" />
                    <strong>{Math.round(cur.relative_humidity_2m)}%</strong>
                  </motion.div>
                  <motion.div whileHover={{ y: -2 }} style={{ padding: '7px 6px', borderRadius: '14px', background: subSurface, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', fontSize: '11px' }}>
                    <AnimatedUiIcon icon={Wind} size={12} variant="sway" />
                    <strong>{Math.round(cur.wind_speed_10m)}</strong>
                  </motion.div>
                  <motion.div whileHover={{ y: -2 }} style={{ padding: '7px 6px', borderRadius: '14px', background: subSurface, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', fontSize: '11px' }}>
                    <AnimatedUiIcon icon={Sun} size={12} variant="spin" />
                    <strong>{uvCategory(cur.uv_index ?? 0)}</strong>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {/* 4. COMPACT WIDE DESKTOP STRIP WIDGET (4x2) */}
            {layoutMode === 'wide' && (
              <motion.div
                whileHover={{ y: -2 }}
                style={{
                  width: '100%',
                  borderRadius: '26px',
                  padding: '14px 18px',
                  background: cardBg,
                  border: `1px solid ${subBorder}`,
                  color: cardText,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '14px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <WeatherOrb3D category={category} size={76} />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 700 }}>{city.name}</div>
                    <div style={{ fontSize: '38px', fontWeight: 300, lineHeight: 1, letterSpacing: '-1.5px', margin: '3px 0' }}>
                      <AnimatedNumber value={tempVal} />°{unit}
                    </div>
                    <div style={{ fontSize: '12px', opacity: 0.8 }}>{label}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {hours.map((h, i) => (
                    <motion.div
                      key={h.time}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05, type: 'spring', stiffness: 260, damping: 20 }}
                      whileHover={{ y: -2, scale: 1.05 }}
                      style={{
                        padding: '8px 10px',
                        borderRadius: '16px',
                        background: subSurface,
                        border: `1px solid ${subBorder}`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '11px',
                      }}
                    >
                      <span style={{ fontSize: '10px', opacity: 0.8 }}>{formatHour(h.time, i)}</span>
                      <WeatherIcon code={h.weather_code} isDay={h.is_day} size={16} />
                      <strong>{formatTemp(h.temperature, unit)}</strong>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </LiquidGlassSurface>
        </motion.div>
      </AnimatePresence>
    </motion.section>
  );
}
