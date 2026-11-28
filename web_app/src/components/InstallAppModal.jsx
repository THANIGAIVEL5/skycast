import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  Laptop,
  Share,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';

function detectPlatform() {
  if (typeof navigator === 'undefined') return 'windows';
  const ua = navigator.userAgent || '';
  if (/iPad|iPhone|iPod/.test(ua)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'windows';
}

export default function InstallAppModal({
  open,
  onClose,
  canPromptInstall,
  isInstalled,
  onTriggerInstall,
}) {
  const [tab, setTab] = useState(detectPlatform);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    if (open) {
      setTab(detectPlatform());
    }
  }, [open]);

  const handleInstallClick = async () => {
    if (!canPromptInstall) return;
    setInstalling(true);
    try {
      await onTriggerInstall();
    } finally {
      setInstalling(false);
    }
  };

  const tabs = [
    { id: 'windows', label: 'Windows', icon: Laptop },
    { id: 'android', label: 'Android', icon: Smartphone },
    { id: 'ios', label: 'iPhone / iPad', icon: Share },
  ];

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
              maxWidth: '460px',
              padding: '24px',
              borderRadius: '28px',
              background: 'var(--glass-surface)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              position: 'relative',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img
                  src="./icon-192.svg"
                  alt="Atmosphere"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '12px',
                    border: '1px solid var(--glass-border)',
                  }}
                />
                <div>
                  <h2 style={{ fontSize: '18px', fontWeight: 700, lineHeight: 1.2 }}>
                    Download Atmos
                  </h2>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                    Install as a native app on Windows & Mobile
                  </p>
                </div>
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

            {/* Installed / Direct Install Banner */}
            {isInstalled ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 16px',
                  borderRadius: '16px',
                  background: 'rgba(16, 185, 129, 0.14)',
                  border: '1px solid rgba(16, 185, 129, 0.35)',
                  color: '#34D399',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={18} />
                <span>Atmos is already installed on this device!</span>
              </div>
            ) : canPromptInstall ? (
              <button
                type="button"
                onClick={handleInstallClick}
                disabled={installing}
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: '16px',
                  border: '1px solid rgba(56, 189, 248, 0.45)',
                  background: 'linear-gradient(135deg, #0284C7 0%, #0EA5E9 100%)',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  fontWeight: 700,
                  cursor: installing ? 'wait' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  fontFamily: 'inherit',
                  boxShadow: '0 8px 24px rgba(2, 132, 199, 0.30)',
                }}
              >
                <Download size={18} />
                <span>{installing ? 'Opening Installer...' : 'Install App Now (1-Click)'}</span>
              </button>
            ) : (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 14px',
                  borderRadius: '16px',
                  background: 'var(--pill-bg)',
                  border: '1px solid var(--glass-border)',
                  fontSize: '12px',
                  color: 'var(--text-secondary)',
                }}
              >
                <Sparkles size={16} color="#38BDF8" style={{ flexShrink: 0 }} />
                <span>
                  Offline-ready PWA enabled. Follow the quick steps below for your device.
                </span>
              </div>
            )}

            {/* Platform Tabs */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '6px',
                padding: '4px',
                borderRadius: '14px',
                background: 'var(--pill-bg)',
                border: '1px solid var(--glass-border)',
              }}
            >
              {tabs.map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      padding: '8px 10px',
                      borderRadius: '10px',
                      border: 'none',
                      background: active ? 'var(--pill-active)' : 'transparent',
                      color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                      fontSize: '12px',
                      fontWeight: active ? 700 : 500,
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                    }}
                  >
                    <Icon size={14} />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Platform Instructions */}
            <div
              style={{
                padding: '16px',
                borderRadius: '18px',
                background: 'var(--pill-bg)',
                border: '1px solid var(--glass-border)',
                fontSize: '13px',
                lineHeight: 1.6,
                color: 'var(--text-secondary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              {tab === 'windows' && (
                <>
                  <strong style={{ color: 'var(--text-primary)', fontSize: '14px' }}>
                    Windows 10 / 11 (Chrome or Microsoft Edge)
                  </strong>
                  <ol style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <li>
                      Click <strong>Install App Now</strong> above, or click the{' '}
                      <strong>Install icon (⊕ / 💻)</strong> on the right side of your address bar.
                    </li>
                    <li>
                      Or open browser menu (<strong>⋮ / ⋯</strong>) → <strong>Apps</strong> →{' '}
                      <strong>Install this site as an app</strong>.
                    </li>
                    <li>
                      Pin it to your <strong>Taskbar</strong> or <strong>Start Menu</strong> to launch it as a standalone desktop weather widget.
                    </li>
                  </ol>
                </>
              )}

              {tab === 'android' && (
                <>
                  <strong style={{ color: 'var(--text-primary)', fontSize: '14px' }}>
                    Android (Chrome, Edge, or Samsung Internet)
                  </strong>
                  <ol style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <li>
                      Tap <strong>Install App Now</strong> above if available.
                    </li>
                    <li>
                      Otherwise tap the browser menu (<strong>⋮</strong>) →{' '}
                      <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                    </li>
                    <li>
                      Atmos will appear on your home screen and app drawer with full offline caching.
                    </li>
                  </ol>
                </>
              )}

              {tab === 'ios' && (
                <>
                  <strong style={{ color: 'var(--text-primary)', fontSize: '14px' }}>
                    iPhone & iPad (Safari)
                  </strong>
                  <ol style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <li>
                      Open this page in <strong>Safari</strong>.
                    </li>
                    <li>
                      Tap the <strong>Share</strong> button (square with upward arrow) at the bottom bar.
                    </li>
                    <li>
                      Scroll down and tap <strong>Add to Home Screen</strong> → <strong>Add</strong>.
                    </li>
                  </ol>
                </>
              )}
            </div>

            {/* Portable single-file HTML download */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <a
                href="./Atmos-Desktop-Widget.cmd"
                download="Atmos-Desktop-Widget.cmd"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  borderRadius: '16px',
                  background: 'var(--pill-bg)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                <div>
                  <div>Windows Desktop Floating Widget (.cmd)</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 400 }}>
                    Opens a borderless weather widget directly on your Windows desktop
                  </div>
                </div>
                <Download size={16} color="#38BDF8" />
              </a>

              <a
                href="https://github.com/THANIGAIVEL5/skycast/actions/workflows/build-android-apk.yml"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  borderRadius: '16px',
                  background: 'var(--pill-bg)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                <div>
                  <div>Android Home-Screen Widget (.apk)</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 400 }}>
                    Download APK to add Atmos to your phone's Widgets picker
                  </div>
                </div>
                <Download size={16} color="#38BDF8" />
              </a>

              <a
                href="./Atmosphere-Widget.html"
                download="Atmosphere-Weather-Widget.html"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  borderRadius: '16px',
                  background: 'var(--pill-bg)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                <div>
                  <div>Download Portable Widget (.html)</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 400 }}>
                    1-click standalone file for Windows & Mobile browsers
                  </div>
                </div>
                <Download size={16} color="#38BDF8" />
              </a>

              <a
                href="./Atmosphere-Mobile-Native.zip"
                download="Atmosphere-Mobile-Native.zip"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  borderRadius: '16px',
                  background: 'var(--pill-bg)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                <div>
                  <div>Download Mobile Native App (.zip)</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 400 }}>
                    Android (Kotlin) & iOS (SwiftUI) project with bundled assets
                  </div>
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
