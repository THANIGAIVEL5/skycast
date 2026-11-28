import React from 'react';
import { motion } from 'framer-motion';

const VARIANTS = {
  pulse: {
    animate: { scale: [1, 1.12, 1], opacity: [0.85, 1, 0.85] },
    transition: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
  },
  spin: {
    animate: { rotate: 360 },
    transition: { duration: 14, repeat: Infinity, ease: 'linear' },
  },
  float: {
    animate: { y: [-1.5, 1.5, -1.5] },
    transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
  },
  sway: {
    animate: { x: [-1.8, 1.8, -1.8] },
    transition: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' },
  },
  rock: {
    animate: { rotate: [-8, 8, -8] },
    transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
  },
  blink: {
    animate: { scaleY: [1, 1, 0.25, 1, 1] },
    transition: { duration: 4.2, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] },
  },
};

export default function AnimatedUiIcon({
  icon: Icon,
  size = 16,
  color,
  variant = 'float',
  style = {},
}) {
  const preset = VARIANTS[variant] || VARIANTS.float;
  return (
    <motion.span
      animate={preset.animate}
      transition={preset.transition}
      whileHover={{ scale: 1.18 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        ...style,
      }}
    >
      <Icon size={size} color={color} />
    </motion.span>
  );
}
