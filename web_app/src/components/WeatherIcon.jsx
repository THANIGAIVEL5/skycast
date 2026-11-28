import React from 'react';
import { motion } from 'framer-motion';
import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from 'lucide-react';

export default function WeatherIcon({ code, isDay = true, size = 20, style = {} }) {
  let Icon = Cloud;
  let color = '#CBD5E1';
  let animate = { x: [-1.5, 1.5, -1.5] };
  let transition = { duration: 3.6, repeat: Infinity, ease: 'easeInOut' };

  if (code === 0 || code === 1) {
    if (isDay) {
      Icon = Sun;
      color = '#D4A359';
      animate = { rotate: 360, scale: [1, 1.08, 1] };
      transition = {
        rotate: { duration: 16, repeat: Infinity, ease: 'linear' },
        scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
      };
    } else {
      Icon = Moon;
      color = '#A5B4FC';
      animate = { rotate: [-8, 8, -8], opacity: [0.85, 1, 0.85] };
      transition = { duration: 4, repeat: Infinity, ease: 'easeInOut' };
    }
  } else if (code === 2) {
    Icon = CloudSun;
    color = '#D9B675';
    animate = { x: [-1.5, 1.5, -1.5], y: [-1, 1, -1] };
    transition = { duration: 3.8, repeat: Infinity, ease: 'easeInOut' };
  } else if (code === 3) {
    Icon = Cloud;
    color = '#CBD5E1';
    animate = { x: [-2, 2, -2] };
    transition = { duration: 4.2, repeat: Infinity, ease: 'easeInOut' };
  } else if (code === 45 || code === 48) {
    Icon = CloudFog;
    color = '#94A3B8';
    animate = { x: [-2, 2, -2], opacity: [0.75, 1, 0.75] };
    transition = { duration: 3.4, repeat: Infinity, ease: 'easeInOut' };
  } else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    Icon = CloudRain;
    color = '#7DA6C9';
    animate = { y: [-1.5, 2, -1.5] };
    transition = { duration: 1.8, repeat: Infinity, ease: 'easeInOut' };
  } else if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    Icon = CloudSnow;
    color = '#CBD8E6';
    animate = { y: [-1.5, 1.5, -1.5], rotate: [-10, 10, -10] };
    transition = { duration: 3.2, repeat: Infinity, ease: 'easeInOut' };
  } else if (code >= 95) {
    Icon = CloudLightning;
    color = '#D9B85F';
    animate = { scale: [1, 1.12, 1], opacity: [0.8, 1, 0.8] };
    transition = { duration: 2.0, repeat: Infinity, ease: 'easeInOut' };
  }

  return (
    <motion.span
      animate={animate}
      transition={transition}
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
