import React, { Component, useEffect, useMemo, useState } from 'react';
import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react';
import { isLowPowerDevice, usePageVisible } from '../utils/perfProfile';

class WebGLBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export const BG_THEMES = [
  { id: 'auto', label: 'Live Weather', dark: ['#1E293B', '#0B0F17'], light: ['#DCEAFB', '#F5F8FC'], accentDark: '#38BDF8', accentLight: '#0284C7' },
  { id: 'midnight', label: 'Midnight', dark: ['#141C38', '#080D1F'], light: ['#C2D9FA', '#E8F0FE'], accentDark: '#7DBDFF', accentLight: '#296BD9' },
  { id: 'ocean', label: 'Ocean', dark: ['#0A3866', '#031733'], light: ['#ADE3FA', '#E0F7FF'], accentDark: '#4DD9F2', accentLight: '#0A85C2' },
  { id: 'aurora', label: 'Aurora', dark: ['#0A4238', '#140A33'], light: ['#B8F0E0', '#E0EDFC'], accentDark: '#4DF2B3', accentLight: '#0D9470' },
  { id: 'desert', label: 'Desert', dark: ['#4D240A', '#1F0F05'], light: ['#FADBBD', '#FFF2E3'], accentDark: '#FFAD40', accentLight: '#CC660F' },
  { id: 'rose', label: 'Rose', dark: ['#471229', '#1A0814'], light: ['#FAD1E0', '#FFF0F5'], accentDark: '#FF73A6', accentLight: '#D12E70' },
];

const SHADER_PRESETS = {
  dark: {
    sunny:    { c1: '#b8864b', c2: '#7c5c3e', c3: '#0b0f17', speed: 0.20 },
    cloudy:   { c1: '#526073', c2: '#323c4a', c3: '#0b101a', speed: 0.14 },
    rainy:    { c1: '#3b5c78', c2: '#2c4257', c3: '#080d16', speed: 0.24 },
    stormy:   { c1: '#3c4366', c2: '#28344a', c3: '#060911', speed: 0.30 },
    snowy:    { c1: '#94a8be', c2: '#505e78', c3: '#0b111c', speed: 0.12 },
    night:    { c1: '#262b47', c2: '#181c30', c3: '#060911', speed: 0.12 },
    midnight: { c1: '#26396b', c2: '#141c38', c3: '#080d1f', speed: 0.16 },
    ocean:    { c1: '#0e528a', c2: '#0a3866', c3: '#031733', speed: 0.17 },
    aurora:   { c1: '#0d6354', c2: '#1d144a', c3: '#09111e', speed: 0.16 },
    desert:   { c1: '#8f4719', c2: '#4d240a', c3: '#1a0c04', speed: 0.15 },
    rose:     { c1: '#7d2049', c2: '#471229', c3: '#180612', speed: 0.15 },
  },
  light: {
    sunny:    { c1: '#e6cfa3', c2: '#d8b48a', c3: '#f5efe6', speed: 0.18 },
    cloudy:   { c1: '#cbd5e1', c2: '#94a3b8', c3: '#eef2f6', speed: 0.14 },
    rainy:    { c1: '#9bb6cc', c2: '#7b97b0', c3: '#e2ebf2', speed: 0.22 },
    stormy:   { c1: '#8e97b0', c2: '#6b768c', c3: '#cfd6e0', speed: 0.28 },
    snowy:    { c1: '#e2ebf2', c2: '#cbd5e1', c3: '#f8fafc', speed: 0.12 },
    night:    { c1: '#9aa4c2', c2: '#7e88a3', c3: '#dfe4ee', speed: 0.12 },
    midnight: { c1: '#b8cff5', c2: '#c2d9fa', c3: '#e8f0fe', speed: 0.15 },
    ocean:    { c1: '#96d7f5', c2: '#ade3fa', c3: '#e0f7ff', speed: 0.15 },
    aurora:   { c1: '#9fe6d2', c2: '#b8d4f5', c3: '#edf7fb', speed: 0.14 },
    desert:   { c1: '#f2c89d', c2: '#fadbbd', c3: '#fff2e3', speed: 0.14 },
    rose:     { c1: '#f2b8cd', c2: '#fad1e0', c3: '#fff0f5', speed: 0.14 },
  },
};

const CSS_FALLBACK = {
  dark: {
    sunny:    'radial-gradient(circle at 82% 10%, rgba(184, 134, 75, 0.25), transparent 48%), linear-gradient(180deg, #0B0F17 0%, #141923 100%)',
    cloudy:   'radial-gradient(circle at 75% 15%, rgba(100, 116, 139, 0.20), transparent 50%), linear-gradient(180deg, #0B101A 0%, #161E2C 100%)',
    rainy:    'radial-gradient(circle at 78% 12%, rgba(59, 92, 120, 0.24), transparent 50%), linear-gradient(180deg, #080D16 0%, #101A28 100%)',
    stormy:   'radial-gradient(circle at 70% 10%, rgba(60, 67, 102, 0.24), transparent 48%), linear-gradient(180deg, #060911 0%, #121728 100%)',
    snowy:    'radial-gradient(circle at 80% 14%, rgba(148, 168, 190, 0.22), transparent 50%), linear-gradient(180deg, #0B111C 0%, #172030 100%)',
    night:    'radial-gradient(circle at 80% 12%, rgba(55, 65, 105, 0.24), transparent 50%), linear-gradient(180deg, #060911 0%, #0E1322 100%)',
    midnight: 'radial-gradient(circle at 75% 15%, rgba(79, 125, 255, 0.22), transparent 52%), linear-gradient(180deg, #141C38 0%, #080D1F 100%)',
    ocean:    'radial-gradient(circle at 78% 14%, rgba(56, 189, 248, 0.22), transparent 52%), linear-gradient(180deg, #0A3866 0%, #031733 100%)',
    aurora:   'radial-gradient(circle at 78% 14%, rgba(52, 211, 153, 0.22), transparent 52%), linear-gradient(180deg, #0A4238 0%, #140A33 100%)',
    desert:   'radial-gradient(circle at 80% 15%, rgba(251, 146, 60, 0.22), transparent 52%), linear-gradient(180deg, #4D240A 0%, #1F0F05 100%)',
    rose:     'radial-gradient(circle at 78% 14%, rgba(244, 114, 182, 0.22), transparent 52%), linear-gradient(180deg, #471229 0%, #1A0814 100%)',
  },
  light: {
    sunny:    'linear-gradient(180deg, #F5EFE6 0%, #E6CFA3 100%)',
    cloudy:   'linear-gradient(180deg, #EEF2F6 0%, #CBD5E1 100%)',
    rainy:    'linear-gradient(180deg, #E2EBF2 0%, #9BB6CC 100%)',
    stormy:   'linear-gradient(180deg, #CFD6E0 0%, #8E97B0 100%)',
    snowy:    'linear-gradient(180deg, #F8FAFC 0%, #CBD5E1 100%)',
    night:    'linear-gradient(180deg, #DFE4EE 0%, #9AA4C2 100%)',
    midnight: 'linear-gradient(180deg, #C2D9FA 0%, #E8F0FE 100%)',
    ocean:    'linear-gradient(180deg, #ADE3FA 0%, #E0F7FF 100%)',
    aurora:   'linear-gradient(180deg, #B8F0E0 0%, #E0EDFC 100%)',
    desert:   'linear-gradient(180deg, #FADBBD 0%, #FFF2E3 100%)',
    rose:     'linear-gradient(180deg, #FAD1E0 0%, #FFF0F5 100%)',
  },
};

/* Aurora orb configs per weather category */
const AURORA_ORBS = {
  sunny: [
    { cx: '72%', cy: '8%',  r: '55%', color: 'rgba(245,158,11,0.18)', dur: '14s', delay: '0s'   },
    { cx: '15%', cy: '70%', r: '45%', color: 'rgba(234,88,12,0.12)',  dur: '18s', delay: '-6s'  },
    { cx: '50%', cy: '45%', r: '38%', color: 'rgba(251,191,36,0.10)', dur: '22s', delay: '-10s' },
  ],
  cloudy: [
    { cx: '60%', cy: '20%', r: '50%', color: 'rgba(100,116,139,0.18)', dur: '20s', delay: '0s'  },
    { cx: '25%', cy: '60%', r: '42%', color: 'rgba(71,85,105,0.14)',   dur: '26s', delay: '-8s' },
  ],
  rainy: [
    { cx: '65%', cy: '10%', r: '48%', color: 'rgba(56,189,248,0.14)', dur: '18s', delay: '0s'   },
    { cx: '20%', cy: '55%', r: '40%', color: 'rgba(14,165,233,0.10)', dur: '24s', delay: '-7s'  },
    { cx: '80%', cy: '75%', r: '32%', color: 'rgba(99,102,241,0.08)', dur: '30s', delay: '-14s' },
  ],
  stormy: [
    { cx: '55%', cy: '15%', r: '55%', color: 'rgba(99,102,241,0.16)',  dur: '12s', delay: '0s'  },
    { cx: '20%', cy: '65%', r: '44%', color: 'rgba(139,92,246,0.12)', dur: '16s', delay: '-5s'  },
    { cx: '75%', cy: '80%', r: '38%', color: 'rgba(60,67,102,0.14)',  dur: '20s', delay: '-9s'  },
  ],
  snowy: [
    { cx: '70%', cy: '12%', r: '50%', color: 'rgba(186,230,253,0.18)', dur: '22s', delay: '0s'  },
    { cx: '25%', cy: '55%', r: '42%', color: 'rgba(147,197,253,0.12)', dur: '28s', delay: '-9s' },
  ],
  night: [
    { cx: '75%', cy: '10%', r: '45%', color: 'rgba(99,102,241,0.14)',  dur: '24s', delay: '0s'  },
    { cx: '20%', cy: '60%', r: '38%', color: 'rgba(55,65,105,0.12)',   dur: '32s', delay: '-11s'},
    { cx: '55%', cy: '85%', r: '30%', color: 'rgba(139,92,246,0.08)',  dur: '28s', delay: '-18s'},
  ],
  midnight: [
    { cx: '70%', cy: '12%', r: '48%', color: 'rgba(51,65,85,0.18)',    dur: '20s', delay: '0s'  },
    { cx: '18%', cy: '65%', r: '40%', color: 'rgba(30,41,59,0.14)',    dur: '28s', delay: '-9s' },
  ],
  sand: [
    { cx: '78%', cy: '8%',  r: '52%', color: 'rgba(217,119,6,0.16)',   dur: '16s', delay: '0s'  },
    { cx: '15%', cy: '70%', r: '44%', color: 'rgba(180,83,9,0.12)',    dur: '22s', delay: '-7s' },
  ],
  forest: [
    { cx: '65%', cy: '12%', r: '50%', color: 'rgba(52,211,153,0.12)',  dur: '20s', delay: '0s'  },
    { cx: '20%', cy: '60%', r: '42%', color: 'rgba(16,185,129,0.09)',  dur: '26s', delay: '-8s' },
  ],
  arctic: [
    { cx: '72%', cy: '10%', r: '48%', color: 'rgba(125,211,252,0.16)', dur: '22s', delay: '0s'  },
    { cx: '22%', cy: '62%', r: '40%', color: 'rgba(56,189,248,0.10)',  dur: '28s', delay: '-10s'},
    { cx: '50%', cy: '90%', r: '34%', color: 'rgba(99,102,241,0.08)',  dur: '34s', delay: '-16s'},
  ],
};

export default function WeatherBackground({
  category = 'sunny',
  theme = 'dark',
  bgTheme = 'auto',
}) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const activeKey = bgTheme === 'auto' ? category : bgTheme;
  const preset = SHADER_PRESETS[theme]?.[activeKey] || SHADER_PRESETS[theme].sunny;
  const fallbackBg = CSS_FALLBACK[theme]?.[activeKey] || CSS_FALLBACK[theme].sunny;
  const orbs = AURORA_ORBS[activeKey] || AURORA_ORBS.sunny;

  const isLowPower = useMemo(() => isLowPowerDevice(), []);
  const pageVisible = usePageVisible();

  const isPhoneChip = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768 || isLowPower;
  }, [isLowPower]);

  /* Rain / snow particles — 10 on low-power, 20 on phone chip, 36 on laptop/desktop */
  const particleCount = isLowPower ? 10 : (isPhoneChip ? 20 : 36);
  const particles = useMemo(
    () =>
      Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        left: `${(i * (100 / particleCount)) % 100}%`,
        delay: `${(i * 0.11) % 4}s`,
        angle: category === 'stormy' ? (i % 2 === 0 ? '-15deg' : '-22deg') : '0deg',
      })),
    [category, particleCount]
  );

  /* Stars for night */
  const starCount = isLowPower ? 24 : 55;
  const stars = useMemo(
    () =>
      Array.from({ length: starCount }, (_, i) => ({
        id: i,
        left: `${(i * 7.3 + 11) % 100}%`,
        top:  `${(i * 5.7 + 5)  % 60}%`,
        size: i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : 1.5,
        dur:  `${2.4 + (i % 5) * 0.6}s`,
        delay:`${(i * 0.17) % 3}s`,
      })),
    [starCount]
  );

  /* Cloud wisps for cloudy */
  const clouds = useMemo(
    () =>
      Array.from({ length: 4 }, (_, i) => ({
        id: i,
        top:  `${8 + i * 14}%`,
        w:    `${220 + i * 60}px`,
        h:    `${38 + i * 8}px`,
        dur:  `${38 + i * 12}s`,
        delay:`${i * -9}s`,
        opacity: 0.045 + i * 0.012,
      })),
    []
  );

  const isDark = theme === 'dark';

  const staticLayer = (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        background: fallbackBg,
        pointerEvents: 'none',
      }}
    />
  );

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        background: fallbackBg,
        pointerEvents: 'none',
        overflow: 'hidden',
        transition: 'background 0.6s ease',
      }}
    >
      {/* ── ShaderGradient layer (skipped on low-power / hidden tab to save GPU & battery) ── */}
      {!reducedMotion && !isLowPower && pageVisible && (
        <WebGLBoundary fallback={staticLayer}>
          <ShaderGradientCanvas
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              opacity: isDark ? 0.52 : 0.62,
              pointerEvents: 'none',
            }}
            pixelDensity={isPhoneChip ? 0.85 : 1}
            fov={45}
          >
            <ShaderGradient
              control="props"
              animate="on"
              type="waterPlane"
              uSpeed={preset.speed}
              uStrength={2.0}
              uDensity={1.3}
              uFrequency={4.2}
              color1={preset.c1}
              color2={preset.c2}
              color3={preset.c3}
              brightness={isDark ? 0.85 : 1.12}
              grain="off"
              cDistance={3.2}
              cPolarAngle={115}
              cAzimuthAngle={180}
            />
          </ShaderGradientCanvas>
        </WebGLBoundary>
      )}

      {/* ── Animated aurora orbs ── */}
      {!reducedMotion && orbs.map((orb, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: orb.cx,
            top:  orb.cy,
            width:  orb.r,
            height: orb.r,
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: 'blur(48px)',
            animation: `auroraFloat ${orb.dur} ease-in-out ${orb.delay} infinite alternate`,
            willChange: 'transform, opacity',
          }}
        />
      ))}

      {/* ── Sunny glow pulse ── */}
      {!reducedMotion && (activeKey === 'sunny' || activeKey === 'sand') && (
        <div
          style={{
            position: 'absolute',
            right: '12%',
            top: '6%',
            width: '28vw',
            height: '28vw',
            maxWidth: 320,
            maxHeight: 320,
            borderRadius: '50%',
            background: isDark
              ? 'radial-gradient(circle, rgba(251,191,36,0.22) 0%, transparent 68%)'
              : 'radial-gradient(circle, rgba(251,191,36,0.38) 0%, transparent 68%)',
            filter: 'blur(24px)',
            animation: 'sunGlow 6s ease-in-out 0s infinite alternate',
            willChange: 'transform, opacity',
          }}
        />
      )}

      {/* ── Cloud wisps ── */}
      {!reducedMotion && (activeKey === 'cloudy' || activeKey === 'rainy') &&
        clouds.map((c) => (
          <div
            key={c.id}
            style={{
              position: 'absolute',
              top: c.top,
              left: '-25%',
              width: c.w,
              height: c.h,
              borderRadius: '50%',
              background: isDark
                ? `rgba(148,163,184,${c.opacity})`
                : `rgba(255,255,255,${c.opacity + 0.08})`,
              filter: 'blur(32px)',
              animation: `driftCloud ${c.dur} linear ${c.delay} infinite`,
              willChange: 'transform',
            }}
          />
        ))}

      {/* ── Stars for night ── */}
      {!reducedMotion && (activeKey === 'night' || activeKey === 'midnight') &&
        stars.map((s) => (
          <div
            key={s.id}
            style={{
              position: 'absolute',
              left: s.left,
              top:  s.top,
              width:  s.size,
              height: s.size,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.90)',
              animation: `twinkleStar ${s.dur} ease-in-out ${s.delay} infinite`,
              willChange: 'opacity, transform',
            }}
          />
        ))}

      {/* ── Rain drops ── */}
      {(activeKey === 'rainy' || activeKey === 'stormy') &&
        particles.map((p) => (
          <span
            key={p.id}
            style={{
              position: 'absolute',
              left: p.left,
              top: '-10%',
              width: '1.5px',
              height: activeKey === 'stormy' ? '24px' : '18px',
              background: 'linear-gradient(to bottom, transparent, rgba(148, 179, 206, 0.52))',
              transform: `rotate(${p.angle})`,
              animation: `rainFall ${0.75 + (p.id % 5) * 0.18}s linear ${p.delay} infinite`,
              willChange: 'transform, opacity',
            }}
          />
        ))}

      {/* ── Lightning flash ── */}
      {!reducedMotion && activeKey === 'stormy' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(170, 185, 255, 1)',
            animation: 'lightningFlash 5.5s ease-in-out 0s infinite',
            willChange: 'opacity',
          }}
        />
      )}

      {/* ── Snow flakes ── */}
      {activeKey === 'snowy' &&
        particles.map((p) => (
          <span
            key={p.id}
            style={{
              position: 'absolute',
              left: p.left,
              top: '-6%',
              width: p.id % 7 === 0 ? '5px' : '3.5px',
              height: p.id % 7 === 0 ? '5px' : '3.5px',
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.78)',
              animation: `snowFall ${3.5 + (p.id % 5) * 0.9}s linear ${p.delay} infinite`,
              willChange: 'transform, opacity',
            }}
          />
        ))}

      {/* ── Arctic shimmer band ── */}
      {!reducedMotion && activeKey === 'arctic' && (
        <>
          <div
            style={{
              position: 'absolute',
              top: '30%',
              left: '-20%',
              width: '140%',
              height: '18%',
              background: isDark
                ? 'linear-gradient(90deg, transparent, rgba(56,189,248,0.07), rgba(99,102,241,0.09), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(56,189,248,0.12), rgba(147,197,253,0.14), transparent)',
              filter: 'blur(18px)',
              animation: 'auroraFloat 10s ease-in-out 0s infinite alternate',
              willChange: 'transform, opacity',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '48%',
              left: '-20%',
              width: '140%',
              height: '14%',
              background: isDark
                ? 'linear-gradient(90deg, transparent, rgba(139,92,246,0.06), rgba(56,189,248,0.07), transparent)'
                : 'linear-gradient(90deg, transparent, rgba(139,92,246,0.10), rgba(56,189,248,0.10), transparent)',
              filter: 'blur(14px)',
              animation: 'auroraFloat 14s ease-in-out -5s infinite alternate',
              willChange: 'transform, opacity',
            }}
          />
        </>
      )}

      {/* ── Forest mist wisps ── */}
      {!reducedMotion && activeKey === 'forest' && (
        <div
          style={{
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '100%',
            height: '28%',
            background: isDark
              ? 'linear-gradient(to top, rgba(16,185,129,0.09), transparent)'
              : 'linear-gradient(to top, rgba(52,211,153,0.14), transparent)',
            filter: 'blur(22px)',
            animation: 'auroraFloat 16s ease-in-out 0s infinite alternate',
            willChange: 'transform, opacity',
          }}
        />
      )}
    </div>
  );
}
