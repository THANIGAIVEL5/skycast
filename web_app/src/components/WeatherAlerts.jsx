import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, X } from 'lucide-react';
import AnimatedUiIcon from './AnimatedUiIcon';

export default function WeatherAlerts({ alerts = [] }) {
  const [dismissed, setDismissed] = useState([]);

  const activeAlerts = alerts.filter((a) => !dismissed.includes(a.id));

  return (
    <motion.section
      className="glass-card"
      style={{ padding: '16px 20px' }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.28 }}
    >
      <div className="section-heading" style={{ marginBottom: '10px' }}>
        <AnimatedUiIcon
          icon={AlertTriangle}
          size={14}
          color={activeAlerts.length ? '#D4A359' : '#77A896'}
          variant="pulse"
        />
        <span>Weather alerts</span>
      </div>

      {activeAlerts.length === 0 ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px 14px',
            borderRadius: '16px',
            background: 'var(--pill-bg)',
            fontSize: '13px',
            color: 'var(--text-secondary)',
          }}
        >
          <AnimatedUiIcon icon={CheckCircle2} size={18} color="#77A896" variant="pulse" />
          <span>No severe weather advisories active for this location.</span>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <AnimatePresence>
            {activeAlerts.map((alert) => {
              const isHigh = alert.severity === 'high';
              const accent = isHigh ? '#F87171' : '#FBBF24';
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '16px',
                    background: `${accent}18`,
                    border: `1px solid ${accent}44`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '10px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: accent }}>
                      {alert.title}
                    </div>
                    <div
                      style={{
                        fontSize: '12px',
                        color: 'var(--text-secondary)',
                        marginTop: '3px',
                        lineHeight: 1.4,
                      }}
                    >
                      {alert.description}
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Dismiss alert"
                    onClick={() => setDismissed((prev) => [...prev, alert.id])}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      padding: '2px',
                    }}
                  >
                    <X size={15} />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </motion.section>
  );
}
