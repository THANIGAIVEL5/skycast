import React from 'react';
import { motion } from 'framer-motion';

export default function WeatherIllustration({ category = 'sunny', size = 104 }) {
  if (category === 'sunny') {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        <defs>
          <radialGradient id="sunCore" cx="35%" cy="35%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="65%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F59E0B" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="28" fill="rgba(251, 191, 36, 0.22)" />
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '50px 50px' }}
        >
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * 45 * Math.PI) / 180;
            const x1 = 50 + Math.cos(angle) * 26;
            const y1 = 50 + Math.sin(angle) * 26;
            const x2 = 50 + Math.cos(angle) * 37;
            const y2 = 50 + Math.sin(angle) * 37;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#FBBF24"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            );
          })}
        </motion.g>
        <circle cx="50" cy="50" r="19" fill="url(#sunCore)" />
      </motion.svg>
    );
  }

  if (category === 'night') {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <defs>
          <linearGradient id="moonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E0E7FF" />
            <stop offset="100%" stopColor="#A5B4FC" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="28" fill="rgba(129, 140, 248, 0.16)" />
        <path
          d="M61 29A22 22 0 1 0 71 63A17 17 0 1 1 61 29Z"
          fill="url(#moonGrad)"
        />
        <motion.circle
          cx="72"
          cy="30"
          r="2.2"
          fill="#E0E7FF"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />
        <motion.circle
          cx="78"
          cy="48"
          r="1.6"
          fill="#E0E7FF"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 2.8, repeat: Infinity }}
        />
      </motion.svg>
    );
  }

  if (category === 'rainy' || category === 'stormy') {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <motion.g
          animate={{ x: [-2, 2, -2] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="20" y="36" width="60" height="24" rx="12" fill="#CBD5E1" />
          <circle cx="38" cy="36" r="15" fill="#E2E8F0" />
          <circle cx="57" cy="39" r="12" fill="#CBD5E1" />
        </motion.g>
        {category === 'stormy' ? (
          <motion.polygon
            points="52,58 43,72 50,72 46,86 60,68 53,68"
            fill="#FACC15"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        ) : null}
        {[34, 48, 62].map((x, idx) => (
          <motion.line
            key={x}
            x1={x}
            y1="64"
            x2={x - 3}
            y2="78"
            stroke="#38BDF8"
            strokeWidth="3"
            strokeLinecap="round"
            animate={{ y: [0, 8, 0], opacity: [0.9, 0.25, 0.9] }}
            transition={{ duration: 1.1, delay: idx * 0.25, repeat: Infinity }}
          />
        ))}
      </motion.svg>
    );
  }

  if (category === 'snowy') {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <rect x="20" y="34" width="60" height="24" rx="12" fill="#E2E8F0" />
        <circle cx="38" cy="34" r="15" fill="#F8FAFC" />
        <circle cx="57" cy="37" r="12" fill="#E2E8F0" />
        {[34, 50, 66].map((x, idx) => (
          <motion.circle
            key={x}
            cx={x}
            cy="68"
            r="3"
            fill="#E0F2FE"
            animate={{ y: [0, 12, 0], opacity: [0.9, 0.2, 0.9] }}
            transition={{ duration: 1.8, delay: idx * 0.3, repeat: Infinity }}
          />
        ))}
      </motion.svg>
    );
  }

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      <circle cx="64" cy="34" r="13" fill="#FBBF24" />
      <motion.g
        animate={{ x: [-2, 3, -2] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="18" y="42" width="62" height="24" rx="12" fill="#E2E8F0" />
        <circle cx="37" cy="42" r="15" fill="#F8FAFC" />
        <circle cx="56" cy="45" r="12" fill="#E2E8F0" />
      </motion.g>
    </motion.svg>
  );
}
