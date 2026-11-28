import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Download,
  LocateFixed,
  Moon,
  Palette,
  Plus,
  RefreshCw,
  Search,
  Sun,
  X,
} from 'lucide-react';
import AnimatedUiIcon from './AnimatedUiIcon';
import LiquidLogoMark from './LiquidLogoMark';
import { BG_THEMES } from './WeatherBackground';
import { searchCitiesApi } from '../services/weatherApi';

export default function TopBar({
  cities,
  activeCityId,
  onSelectCity,
  onAddCity,
  onRemoveCity,
  onDetectGps,
  onRefresh,
  isRefreshing,
  unit,
  onToggleUnit,
  theme,
  onToggleTheme,
  bgTheme,
  onCycleBgTheme,
  onOpenInstall,
  canPromptInstall,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [searchOpen]);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const list = await searchCitiesApi(trimmed);
        setResults(list);
      } catch {
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const iconBtnStyle = {
    width: 42,
    height: 42,
    borderRadius: '999px',
    border: '1px solid var(--glass-border)',
    background: 'var(--pill-bg)',
    color: 'var(--text-primary)',
    display: 'grid',
    placeItems: 'center',
    cursor: 'pointer',
    flexShrink: 0,
  };

  return (
    <header style={{ position: 'relative', zIndex: 10 }}>
      <div
        className="glass-card"
        style={{
          padding: '10px 14px',
          borderRadius: '22px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        {/* Brand Liquid Logo + Horizontally scrollable pinned cities for phone ergonomics */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flex: '1 1 220px',
            minWidth: 0,
          }}
        >
          <LiquidLogoMark size={30} />
          <div className="city-chips-scroll">
          {cities.map((c) => {
            const active = c.id === activeCityId;
            return (
              <div
                key={c.id}
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 12px',
                  borderRadius: '999px',
                  fontSize: '13px',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
                onClick={() => onSelectCity(c.id)}
              >
                {active && (
                  <motion.span
                    layoutId="activeCityPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '999px',
                      background: 'var(--pill-active)',
                      border: '1px solid var(--glass-highlight)',
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{c.name}</span>
                {cities.length > 1 && (
                  <button
                    type="button"
                    aria-label={`Remove ${c.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveCity(c.id);
                    }}
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            );
          })}
          </div>
        </div>

        {/* Action controls */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            maxWidth: '100%',
          }}
        >
          <button
            type="button"
            title="Search city"
            onClick={() => setSearchOpen((v) => !v)}
            style={iconBtnStyle}
          >
            <AnimatedUiIcon icon={Search} size={16} variant="pulse" />
          </button>

          <button
            type="button"
            title="Detect my location"
            onClick={onDetectGps}
            style={iconBtnStyle}
          >
            <AnimatedUiIcon icon={LocateFixed} size={16} variant="rock" />
          </button>

          <button
            type="button"
            title="Toggle °C / °F"
            onClick={onToggleUnit}
            style={{
              ...iconBtnStyle,
              width: 'auto',
              padding: '0 12px',
              fontSize: '13px',
              fontWeight: 700,
              fontFamily: 'inherit',
            }}
          >
            °{unit}
          </button>

          <button
            type="button"
            title={`Background theme: ${BG_THEMES.find((t) => t.id === bgTheme)?.label || 'Live Weather'}`}
            onClick={onCycleBgTheme}
            style={{
              ...iconBtnStyle,
              width: 'auto',
              padding: '0 12px',
              gap: '6px',
              display: 'inline-flex',
              fontSize: '12px',
              fontWeight: 600,
            }}
          >
            <AnimatedUiIcon icon={Palette} size={15} variant="rock" />
            <span>{BG_THEMES.find((t) => t.id === bgTheme)?.label || 'Live'}</span>
          </button>

          <button
            type="button"
            title="Toggle light/dark theme"
            onClick={onToggleTheme}
            style={iconBtnStyle}
          >
            {theme === 'dark' ? (
              <AnimatedUiIcon icon={Sun} size={16} variant="spin" />
            ) : (
              <AnimatedUiIcon icon={Moon} size={16} variant="rock" />
            )}
          </button>

          <button
            type="button"
            title="Download / Install App (Mobile & Windows)"
            onClick={onOpenInstall}
            style={{
              ...iconBtnStyle,
              width: 'auto',
              padding: '0 12px',
              gap: '6px',
              display: 'inline-flex',
              fontSize: '12px',
              fontWeight: 600,
              borderColor: canPromptInstall ? 'rgba(56, 189, 248, 0.55)' : 'var(--glass-border)',
            }}
          >
            <AnimatedUiIcon icon={Download} size={15} variant="float" />
            <span>Install</span>
          </button>

          <button
            type="button"
            title="Refresh weather"
            onClick={onRefresh}
            style={iconBtnStyle}
          >
            <motion.span
              animate={{ rotate: isRefreshing ? 360 : 0 }}
              transition={
                isRefreshing
                  ? { duration: 1, repeat: Infinity, ease: 'linear' }
                  : { duration: 0.3 }
              }
              whileHover={{ rotate: 90 }}
              style={{ display: 'inline-flex' }}
            >
              <RefreshCw size={16} />
            </motion.span>
          </button>
        </div>
      </div>

      {/* Expandable Search Dropdown */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass-card"
            style={{
              position: 'absolute',
              top: 'calc(100% + 10px)',
              left: 0,
              right: 0,
              padding: '14px',
              borderRadius: '22px',
              background: 'var(--glass-surface)',
              zIndex: 30,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Search size={16} color="var(--text-muted)" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any city worldwide (e.g. Tokyo, London, Mumbai)..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text-primary)',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                }}
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                }}
              >
                <X size={16} />
              </button>
            </div>

            {searching && (
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', padding: '12px 4px' }}>
                Searching cities...
              </div>
            )}

            {!searching && results.length > 0 && (
              <div
                style={{
                  marginTop: '10px',
                  borderTop: '1px solid var(--divider)',
                  paddingTop: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  maxHeight: '260px',
                  overflowY: 'auto',
                }}
              >
                {results.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      onAddCity(r);
                      setSearchOpen(false);
                    }}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 12px',
                      borderRadius: '14px',
                      background: 'var(--pill-bg)',
                      border: 'none',
                      color: 'var(--text-primary)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontFamily: 'inherit',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 600 }}>{r.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {[r.admin1, r.country].filter(Boolean).join(', ')}
                      </div>
                    </div>
                    <Plus size={16} color="#38BDF8" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
