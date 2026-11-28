import React, { useId } from 'react';
import { motion } from 'framer-motion';

/**
 * Animated SVG liquid-metal emblem with turbulence displacement and rotating halo
 * (uses zero WebGL contexts so 3D scenes never hit browser context limits).
 */
export default function LiquidLogoMark({ size = 32 }) {
  const uid = useId().replace(/:/g, '');

  return (
    <motion.div
      whileHover={{ scale: 1.12, rotate: 12 }}
      animate={{ y: [-1, 1, -1] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        position: 'relative',
        width: size,
        height: size,
        flexShrink: 0,
        display: 'grid',
        placeItems: 'center',
      }}
      aria-label="Atmosphere animated liquid metal logo"
    >
      {/* Rotating subtle dashed halo ring */}
      <motion.svg
        width={size + 8}
        height={size + 8}
        viewBox="0 0 40 40"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        style={{ position: 'absolute', pointerEvents: 'none' }}
      >
        <circle
          cx="20"
          cy="20"
          r="18"
          fill="none"
          stroke="var(--glass-highlight)"
          strokeWidth="1.2"
          strokeDasharray="4 5"
        />
      </motion.svg>

      {/* Liquid Metal Core */}
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        animate={{ rotate: -360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        style={{ borderRadius: '50%', display: 'block' }}
      >
        <defs>
          <radialGradient id={`${uid}-metal`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="45%" stopColor="#8fa8c2" />
            <stop offset="85%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </radialGradient>
          <filter id={`${uid}-liq`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
          </filter>
        </defs>
        <circle cx="20" cy="20" r="18" fill={`url(#${uid}-metal)`} />
        <path
          d="M9 22 C13 13, 27 27, 31 18"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="2.4"
          strokeLinecap="round"
          filter={`url(#${uid}-liq)`}
          opacity="0.85"
        />
      </motion.svg>
    </motion.div>
  );
}
