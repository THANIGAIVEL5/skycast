import { useEffect, useState } from 'react';

export function isLowPowerDevice() {
  if (typeof window === 'undefined') return false;
  try {
    if (window.AtmosAndroid?.isLowPowerDevice?.() === true) return true;
  } catch {
    // Ignore non-Android environments
  }
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const saveData = navigator.connection?.saveData === true;
  const lowMem = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4;
  const lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;
  return Boolean(reducedMotion || saveData || lowMem || lowCores);
}

export function applyPerfAttribute() {
  if (typeof document === 'undefined') return false;
  const low = isLowPowerDevice();
  document.documentElement.setAttribute('data-perf', low ? 'low' : 'high');
  return low;
}

export function usePageVisible() {
  const [visible, setVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  useEffect(() => {
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  return visible;
}
