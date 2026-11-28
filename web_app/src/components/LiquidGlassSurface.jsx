import React, { useId, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Mouse-reactive Apple-style Liquid Glass refraction surface with SVG displacement
 * and specular edge highlight (no external Tailwind class dependency).
 */
export default function LiquidGlassSurface({
  children,
  cornerRadius = 26,
  displacementScale = 18,
  elasticity = 0.2,
  style = {},
}) {
  const filterId = useId().replace(/:/g, '');
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 20 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (nx - 0.5) * 14 * elasticity,
      y: (ny - 0.5) * -14 * elasticity,
      gx: Math.round(nx * 100),
      gy: Math.round(ny * 100),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, gx: 50, gy: 20 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateY: tilt.x,
        rotateX: tilt.y,
      }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      style={{
        position: 'relative',
        borderRadius: `${cornerRadius}px`,
        transformPerspective: 900,
        overflow: 'hidden',
        boxShadow:
          '0 20px 44px rgba(2, 6, 23, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.36)',
        ...style,
      }}
    >
      {/* Subtle SVG Turbulence + Displacement Filter */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={displacementScale}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Frosted Refraction Layer */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backdropFilter: 'blur(26px) saturate(135%)',
          WebkitBackdropFilter: 'blur(26px) saturate(135%)',
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), transparent 55%)`,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </motion.div>
  );
}
