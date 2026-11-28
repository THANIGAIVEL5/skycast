import React, { useEffect, useState } from 'react';
import { animate } from 'framer-motion';

export default function AnimatedNumber({ value, decimals = 0 }) {
  const numeric = Number(value);
  const [display, setDisplay] = useState(Number.isFinite(numeric) ? numeric : 0);

  useEffect(() => {
    if (!Number.isFinite(numeric)) return;
    const controls = animate(display, numeric, {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [numeric]);

  if (!Number.isFinite(numeric)) return '--';
  return decimals > 0 ? display.toFixed(decimals) : Math.round(display);
}
