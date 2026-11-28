import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Laptop, Share, Smartphone, X } from 'lucide-react';

export default function InstallAppModal({ open, onClose }) {
  const itemStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 16px',
    borderRadius: '16px',
    background: 'var(--pill-bg)',
    border: '1px solid var(--glass-border)',
    color: 'var(--text-primary)',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: 600,
    cursor: 'pointer',
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: 'rgba(4, 8, 18, 0.68)',
            WebkitBackdropFilter: 'blur(10px)',
            backdropFilter: 'blur(10px)',
            display: 'grid',
            placeItems: 'center',
            padding: '16px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card"
            style={{
              width: '100%',
              maxWidth: '400px',
              padding: '22px',
              borderRadius: '28px',
              background: 'var(--glass-surface)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src="./icon-192.svg"
                  alt="Atmos"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '12px',
                    border: '1px solid var(--glass-border)',
                  }}
                />
                <h2 style={{ fontSize: '18px', fontWeight: 700, lineHeight: 1.2 }}>
                  Download Atmos
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close install dialog"
                onClick={onClose}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '999px',
                  border: '1px solid var(--glass-border)',
                  background: 'var(--pill-bg)',
                  color: 'var(--text-primary)',
                  display: 'grid',
                  placeItems: 'center',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Single section: Windows, Android, iOS one-click downloads */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a
                href="./Atmos-Desktop-Widget.cmd"
                download="Atmos-Desktop-Widget.cmd"
                style={itemStyle}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Laptop size={18} color="#38BDF8" />
                  <span>Windows</span>
                </div>
                <Download size={16} color="#38BDF8" />
              </a>

              <a
                href="./Atmos-Weather.apk"
                download="Atmos-Weather.apk"
                style={itemStyle}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Smartphone size={18} color="#38BDF8" />
                  <span>Android</span>
                </div>
                <Download size={16} color="#38BDF8" />
              </a>

              <a
                href="./Atmosphere-Widget.html"
                download="Atmos-iOS-Widget.html"
                style={itemStyle}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Share size={18} color="#38BDF8" />
                  <span>iOS</span>
                </div>
                <Download size={16} color="#38BDF8" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
