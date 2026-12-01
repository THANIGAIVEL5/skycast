import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutDashboard, Smartphone, WifiOff } from 'lucide-react';
import AnimatedUiIcon from './components/AnimatedUiIcon';
import WeatherBackground, { BG_THEMES } from './components/WeatherBackground';
import TopBar from './components/TopBar';
import MainWeatherCard from './components/MainWeatherCard';
import HourlyForecast from './components/HourlyForecast';
import WeeklyForecast from './components/WeeklyForecast';
import WeatherDetailsGrid from './components/WeatherDetailsGrid';
import WindStatusCard from './components/WindStatusCard';
import SunriseSunsetCard from './components/SunriseSunsetCard';
import AirQualityCard from './components/AirQualityCard';
import WeatherAlerts from './components/WeatherAlerts';
import WidgetStudio from './components/WidgetStudio';
import InstallAppModal from './components/InstallAppModal';
import SettingsModal from './components/SettingsModal';
import LoadingSkeleton from './components/LoadingSkeleton';
import {
  detectBrowserLocation,
  fetchLiveWeatherBundle,
  getCachedWeather,
  isCacheFresh,
} from './services/weatherApi';
import {
  FALLBACK_CITIES,
  buildWeatherAlerts,
  mapWmoCondition,
} from './utils/weatherUtils';
import { applyPerfAttribute } from './utils/perfProfile';

const CITIES_KEY = 'atmosphere_cities_v1';
const UNIT_KEY = 'atmosphere_unit_v1';
const THEME_KEY = 'atmosphere_theme_v1';
const BG_THEME_KEY = 'atmosphere_bg_theme_v1';

export default function App() {
  const [cities, setCities] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CITIES_KEY) || 'null');
      return saved?.length ? saved : FALLBACK_CITIES;
    } catch {
      return FALLBACK_CITIES;
    }
  });

  const [activeCityId, setActiveCityId] = useState(() => cities[0]?.id || FALLBACK_CITIES[0].id);
  const [unit, setUnit] = useState(() => localStorage.getItem(UNIT_KEY) || 'C');
  const [appearanceMode, setAppearanceMode] = useState(() => localStorage.getItem(THEME_KEY) || 'system');
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ?? true
      : true
  );
  const theme = appearanceMode === 'system' ? (systemDark ? 'dark' : 'light') : appearanceMode;
  const [bgTheme, setBgTheme] = useState(() => {
    const saved = localStorage.getItem(BG_THEME_KEY) || 'auto';
    return BG_THEMES.some((t) => t.id === saved) ? saved : 'auto';
  });
  const isStandaloneWidget =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('mode') === 'widget';

  const [viewMode, setViewMode] = useState(isStandaloneWidget ? 'widget' : 'dashboard'); // 'dashboard' | 'widget'
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia?.('(display-mode: standalone)')?.matches ||
      window.navigator?.standalone === true
    );
  });

  const [weatherByCity, setWeatherByCity] = useState({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const activeCity = cities.find((c) => c.id === activeCityId) || cities[0];
  const activeWeather = weatherByCity[activeCity?.id];

  useEffect(() => {
    applyPerfAttribute();
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return undefined;
    const onChange = (e) => setSystemDark(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, appearanceMode);
    try {
      window.AtmosAndroid?.setAppearance?.(theme);
    } catch {
      // Non-Android browser
    }
  }, [theme, appearanceMode]);

  useEffect(() => {
    localStorage.setItem(CITIES_KEY, JSON.stringify(cities));
  }, [cities]);

  useEffect(() => {
    localStorage.setItem(UNIT_KEY, unit);
  }, [unit]);

  useEffect(() => {
    localStorage.setItem(BG_THEME_KEY, bgTheme);
  }, [bgTheme]);

  useEffect(() => {
    const onBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setIsInstalled(true);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const handleTriggerInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setInstallModalOpen(false);
    }
  };

  const handleCycleBgTheme = () => {
    setBgTheme((curr) => {
      const idx = BG_THEMES.findIndex((t) => t.id === curr);
      return BG_THEMES[(idx + 1) % BG_THEMES.length].id;
    });
  };

  const loadCityWeather = useCallback(async (city, { force = false } = {}) => {
    if (!city) return;
    setError(null);

    const cached = getCachedWeather(city.id);
    if (cached && !force) {
      setWeatherByCity((prev) => ({ ...prev, [city.id]: cached }));
      setLoading(false);
      if (isCacheFresh(cached)) return;
    } else if (!cached) {
      setLoading(true);
    }

    if (force) setRefreshing(true);

    try {
      const live = await fetchLiveWeatherBundle(city);
      setWeatherByCity((prev) => ({ ...prev, [city.id]: live }));
      setError(null);
    } catch (err) {
      if (!cached) {
        setError(err.message || 'Unable to fetch weather data.');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadCityWeather(activeCity);
    const interval = setInterval(() => {
      loadCityWeather(activeCity, { force: true });
    }, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, [activeCity, loadCityWeather]);

  useEffect(() => {
    let mounted = true;
    detectBrowserLocation().then((gpsCity) => {
      if (!mounted || !gpsCity) return;
      setCities((prev) => {
        const withoutOldGps = prev.filter((c) => c.id !== 'gps_current');
        return [gpsCity, ...withoutOldGps].slice(0, 6);
      });
      setActiveCityId(gpsCity.id);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleDetectGps = async () => {
    setRefreshing(true);
    const gpsCity = await detectBrowserLocation();
    if (gpsCity) {
      setCities((prev) => {
        const rest = prev.filter((c) => c.id !== 'gps_current');
        return [gpsCity, ...rest].slice(0, 6);
      });
      setActiveCityId(gpsCity.id);
      await loadCityWeather(gpsCity, { force: true });
    } else {
      setRefreshing(false);
    }
  };

  const handleAddCity = (city) => {
    setCities((prev) => {
      if (prev.some((c) => c.id === city.id)) return prev;
      return [city, ...prev].slice(0, 6);
    });
    setActiveCityId(city.id);
  };

  const handleRemoveCity = (id) => {
    setCities((prev) => {
      if (prev.length <= 1) return prev;
      const filtered = prev.filter((c) => c.id !== id);
      if (activeCityId === id) {
        setActiveCityId(filtered[0].id);
      }
      return filtered;
    });
  };

  const conditionInfo = activeWeather
    ? mapWmoCondition(activeWeather.current.weather_code, activeWeather.current.is_day === 1)
    : { category: 'sunny' };

  useEffect(() => {
    if (activeWeather && activeCity) {
      const t = Math.round(
        unit === 'C'
          ? activeWeather.current.temperature_2m
          : (activeWeather.current.temperature_2m * 9) / 5 + 32
      );
      document.title = `${t}°${unit} ${activeCity.name} — Atmos`;
    } else {
      document.title = 'Atmos — Weather Widget';
    }
  }, [activeWeather, activeCity, unit]);

  const alerts = activeWeather
    ? buildWeatherAlerts(activeWeather, activeWeather.airQuality)
    : [];

  return (
    <div className="app-shell">
      <WeatherBackground category={conditionInfo.category} theme={theme} bgTheme={bgTheme} />

      <main className="dashboard-container">
        {!isStandaloneWidget && (
          <>
            <TopBar
              cities={cities}
              activeCityId={activeCity?.id}
              onSelectCity={setActiveCityId}
              onAddCity={handleAddCity}
              onRemoveCity={handleRemoveCity}
              onDetectGps={handleDetectGps}
              onRefresh={() => loadCityWeather(activeCity, { force: true })}
              isRefreshing={refreshing}
              unit={unit}
              onToggleUnit={() => setUnit((u) => (u === 'C' ? 'F' : 'C'))}
              onOpenSettings={() => setSettingsOpen(true)}
              onOpenInstall={() => setInstallModalOpen(true)}
              canPromptInstall={Boolean(deferredPrompt)}
            />

            {/* View Mode Switcher: Full Dashboard vs Compact Widget */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  display: 'inline-flex',
                  padding: '4px',
                  borderRadius: '999px',
                  background: 'var(--pill-bg)',
                  border: '1px solid var(--glass-border)',
                  gap: '4px',
                }}
              >
                <button
                  type="button"
                  onClick={() => setViewMode('dashboard')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 14px',
                    borderRadius: '999px',
                    border: 'none',
                    background: viewMode === 'dashboard' ? 'var(--pill-active)' : 'transparent',
                    color: 'var(--text-primary)',
                    fontSize: '12px',
                    fontWeight: viewMode === 'dashboard' ? 700 : 500,
                    cursor: 'pointer',
                  }}
                >
                  <AnimatedUiIcon icon={LayoutDashboard} size={14} variant="pulse" />
                  <span>Dashboard</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('widget')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 14px',
                    borderRadius: '999px',
                    border: 'none',
                    background: viewMode === 'widget' ? 'var(--pill-active)' : 'transparent',
                    color: 'var(--text-primary)',
                    fontSize: '12px',
                    fontWeight: viewMode === 'widget' ? 700 : 500,
                    cursor: 'pointer',
                  }}
                >
                  <AnimatedUiIcon icon={Smartphone} size={14} variant="float" />
                  <span>Widget preview</span>
                </button>
              </div>
            </div>
          </>
        )}

        {loading && !activeWeather ? (
          <LoadingSkeleton />
        ) : error && !activeWeather ? (
          <div
            className="glass-card"
            style={{
              padding: '40px 24px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <WifiOff size={34} color="#38BDF8" />
            <h2 style={{ fontSize: '19px', fontWeight: 700 }}>
              Unable to load {activeCity?.name}
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', maxWidth: 380 }}>
              {error}
            </p>
            <button
              type="button"
              onClick={() => loadCityWeather(activeCity, { force: true })}
              style={{
                marginTop: '6px',
                padding: '10px 20px',
                borderRadius: '999px',
                border: '1px solid var(--glass-border)',
                background: 'var(--pill-active)',
                color: 'var(--text-primary)',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Try Again
            </button>
          </div>
        ) : activeWeather ? (
          <AnimatePresence mode="wait">
            {viewMode === 'widget' ? (
              <WidgetStudio
                key={`widget-${activeCity.id}`}
                city={activeCity}
                weather={activeWeather}
                unit={unit}
              />
            ) : (
              <motion.div
                key={`dash-${activeCity.id}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                <MainWeatherCard city={activeCity} weather={activeWeather} unit={unit} />

                <div className="dashboard-grid">
                  <div className="col-stack">
                    <HourlyForecast hourly={activeWeather.hourly} unit={unit} />
                    <WeeklyForecast daily={activeWeather.daily} unit={unit} />
                    <WeatherAlerts alerts={alerts} />
                  </div>

                  <div className="col-stack">
                    <WindStatusCard
                      current={activeWeather.current}
                      hourly={activeWeather.hourly}
                    />
                    <SunriseSunsetCard
                      today={activeWeather.daily?.[0]}
                      currentIsoTime={activeWeather.current?.time}
                    />
                    <WeatherDetailsGrid
                      current={activeWeather.current}
                      airQuality={activeWeather.airQuality}
                      unit={unit}
                    />
                    <AirQualityCard airQuality={activeWeather.airQuality} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        ) : null}
      </main>

      <InstallAppModal
        open={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        canPromptInstall={Boolean(deferredPrompt)}
        isInstalled={isInstalled}
        onTriggerInstall={handleTriggerInstall}
      />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        appearanceMode={appearanceMode}
        onChangeAppearance={setAppearanceMode}
        resolvedTheme={theme}
        bgTheme={bgTheme}
        onChangeBgTheme={setBgTheme}
      />
    </div>
  );
}
