import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, CloudSun, Info, Monitor, Moon, Palette, Sun, Wand2, X } from 'lucide-react';
import { BG_THEMES } from './WeatherBackground';

const APPEARANCE_MODES = [
  { id: 'system', label: 'Follow System', icon: Monitor, hint: 'Automatically matches your device display setting.' },
  { id: 'light', label: 'Light Mode', icon: Sun, hint: 'Bright airy sky palette with high-contrast ink.' },
  { id: 'dark', label: 'Dark Mode', icon: Moon, hint: 'Deep atmospheric night palette.' },
];

export default function SettingsModal({
  open,
  onClose,
  appearanceMode,
  onChangeAppearance,
  resolvedTheme,
  bgTheme,
  onChangeBgTheme,
}) {
  const activeBg = BG_THEMES.find((t) => t.id === bgTheme) || BG_THEMES[0];
  const accent = resolvedTheme === 'light' ? activeBg.accentLight : activeBg.accentDark;
  const activeMode = APPEARANCE_MODES.find((m) => m.id === appearanceMode) || APPEARANCE_MODES[0];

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
            background: 'rgba(2, 6, 15, 0.65)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            display: 'grid',
            placeItems: 'center',
            padding: '16px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card"
            style={{
              width: '100%',
              maxWidth: '460px',
              maxHeight: '88vh',
              overflowY: 'auto',
              padding: '22px',
              borderRadius: '26px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '-0.3px' }}>
                Settings
              </span>
              <button
                type="button"
                onClick={onClose}
                style={{
                  border: '1px solid var(--glass-border)',
                  background: 'var(--pill-bg)',
                  color: accent,
                  fontWeight: 600,
                  fontSize: '13px',
                  padding: '6px 14px',
                  borderRadius: '999px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span>Done</span>
                <X size={14} />
              </button>
            </div>

            {/* Appearance */}
            <section
              style={{
                padding: '16px',
                borderRadius: '20px',
                background: 'var(--pill-bg)',
                border: '1px solid var(--glass-border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div className="section-heading">
                <Palette size={13} />
                <span>Appearance</span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '6px',
                  padding: '4px',
                  borderRadius: '14px',
                  background: 'var(--track-bg)',
                }}
              >
                {APPEARANCE_MODES.map((m) => {
                  const Icon = m.icon;
                  const active = appearanceMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onChangeAppearance(m.id)}
                      style={{
                        border: 'none',
                        borderRadius: '10px',
                        padding: '8px 6px',
                        background: active ? 'var(--pill-active)' : 'transparent',
                        color: active ? accent : 'var(--text-secondary)',
                        fontSize: '12px',
                        fontWeight: active ? 700 : 500,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '5px',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <Icon size={13} />
                      <span>{m.id === 'system' ? 'System' : m.id === 'light' ? 'Light' : 'Dark'}</span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12px',
                  color: 'var(--text-secondary)',
                }}
              >
                <activeMode.icon size={13} style={{ color: accent, flexShrink: 0 }} />
                <span>{activeMode.hint}</span>
              </div>
            </section>

            {/* Theme */}
            <section
              style={{
                padding: '16px',
                borderRadius: '20px',
                background: 'var(--pill-bg)',
                border: '1px solid var(--glass-border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div className="section-heading">
                <Wand2 size={13} />
                <span>Theme</span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '10px',
                }}
              >
                {BG_THEMES.map((t) => {
                  const selected = bgTheme === t.id;
                  const swatchColors = resolvedTheme === 'light' ? t.light : t.dark;
                  const chipAccent = resolvedTheme === 'light' ? t.accentLight : t.accentDark;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onChangeBgTheme(t.id)}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        padding: 0,
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px',
                        transform: selected ? 'scale(1.03)' : 'scale(1)',
                        transition: 'transform 0.2s ease',
                      }}
                    >
                      <div
                        style={{
                          width: '100%',
                          height: '44px',
                          borderRadius: '12px',
                          background: `linear-gradient(135deg, ${swatchColors[0]}, ${swatchColors[1]})`,
                          border: selected ? `2px solid ${chipAccent}` : '1px solid var(--glass-border)',
                          display: 'grid',
                          placeItems: 'center',
                        }}
                      >
                        {selected && (
                          <span
                            style={{
                              width: '20px',
                              height: '20px',
                              borderRadius: '50%',
                              background: chipAccent,
                              color: resolvedTheme === 'light' ? '#fff' : '#08101c',
                              display: 'grid',
                              placeItems: 'center',
                            }}
                          >
                            <Check size={12} strokeWidth={3} />
                          </span>
                        )}
                      </div>
                      <span
                        style={{
                          fontSize: '11.5px',
                          fontWeight: selected ? 700 : 500,
                          color: selected ? chipAccent : 'var(--text-secondary)',
                        }}
                      >
                        {t.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* About */}
            <section
              style={{
                padding: '16px',
                borderRadius: '20px',
                background: 'var(--pill-bg)',
                border: '1px solid var(--glass-border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div className="section-heading">
                <Info size={13} />
                <span>About the App</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '14px',
                    background: `linear-gradient(135deg, ${(resolvedTheme === 'light' ? activeBg.light : activeBg.dark)[0]}, ${(resolvedTheme === 'light' ? activeBg.light : activeBg.dark)[1]})`,
                    border: `1px solid ${accent}66`,
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <CloudSun size={22} style={{ color: accent }} />
                </div>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 700 }}>Atmos Weather</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Version 1.0.0</div>
                </div>
              </div>

              <p
                style={{
                  margin: 0,
                  fontSize: '13px',
                  lineHeight: 1.45,
                  color: 'var(--text-secondary)',
                }}
              >
                Live local forecasts, US AQI air quality, interactive 3D weather orb, and home-screen
                widgets — powered by Open-Meteo.
              </p>
            </section>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
