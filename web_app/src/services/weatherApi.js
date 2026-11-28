const CACHE_PREFIX = 'atmosphere_cache_v1_';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export function getCachedWeather(cityKey) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + cityKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed;
  } catch {
    return null;
  }
}

export function isCacheFresh(cached) {
  if (!cached?.fetchedAt) return false;
  return Date.now() - cached.fetchedAt < CACHE_TTL_MS;
}

export function setCachedWeather(cityKey, payload) {
  try {
    localStorage.setItem(
      CACHE_PREFIX + cityKey,
      JSON.stringify({ ...payload, fetchedAt: Date.now() })
    );
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchLiveWeatherBundle(city) {
  const lat = Number(city.latitude).toFixed(4);
  const lon = Number(city.longitude).toFixed(4);

  const forecastUrl = new URL('https://api.open-meteo.com/v1/forecast');
  forecastUrl.search = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'weather_code',
      'cloud_cover',
      'surface_pressure',
      'wind_speed_10m',
      'wind_direction_10m',
      'dew_point_2m',
      'visibility',
      'uv_index',
    ].join(','),
    hourly: [
      'temperature_2m',
      'precipitation_probability',
      'weather_code',
      'is_day',
      'wind_speed_10m',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_probability_max',
      'wind_speed_10m_max',
    ].join(','),
    timezone: 'auto',
    forecast_days: '7',
  });

  const aqiUrl = new URL('https://air-quality-api.open-meteo.com/v1/air-quality');
  aqiUrl.search = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: 'us_aqi,pm10,pm2_5,ozone,nitrogen_dioxide',
    timezone: 'auto',
  });

  const [weatherRes, aqiRes] = await Promise.all([
    fetch(forecastUrl.toString()),
    fetch(aqiUrl.toString()).catch(() => null),
  ]);

  if (!weatherRes.ok) {
    throw new Error(`Weather API error (${weatherRes.status})`);
  }

  const weatherJson = await weatherRes.json();
  let airQuality = null;
  if (aqiRes && aqiRes.ok) {
    const aqiJson = await aqiRes.json();
    airQuality = aqiJson.current || null;
  }

  // Filter hourly from current local hour in that city's timezone
  const currentIsoHour = weatherJson.current?.time?.slice(0, 13);
  const hourly = [];
  const times = weatherJson.hourly?.time || [];
  let startIndex = 0;
  if (currentIsoHour) {
    const found = times.findIndex((t) => t.slice(0, 13) >= currentIsoHour);
    if (found !== -1) startIndex = found;
  }

  for (let i = startIndex; i < times.length && hourly.length < 24; i++) {
    hourly.push({
      time: times[i],
      temperature: weatherJson.hourly.temperature_2m[i],
      precipitation_probability: weatherJson.hourly.precipitation_probability?.[i] ?? 0,
      weather_code: weatherJson.hourly.weather_code[i],
      is_day: weatherJson.hourly.is_day?.[i] === 1,
      wind_speed: weatherJson.hourly.wind_speed_10m?.[i] ?? 0,
    });
  }

  const daily = (weatherJson.daily?.time || []).map((date, i) => ({
    date,
    weather_code: weatherJson.daily.weather_code[i],
    maxTemp: weatherJson.daily.temperature_2m_max[i],
    minTemp: weatherJson.daily.temperature_2m_min[i],
    sunrise: weatherJson.daily.sunrise?.[i],
    sunset: weatherJson.daily.sunset?.[i],
    uvMax: weatherJson.daily.uv_index_max?.[i] ?? 0,
    rainProb: weatherJson.daily.precipitation_probability_max?.[i] ?? 0,
    windMax: weatherJson.daily.wind_speed_10m_max?.[i] ?? 0,
  }));

  const bundle = {
    current: weatherJson.current,
    timezone: weatherJson.timezone,
    timezoneAbbreviation: weatherJson.timezone_abbreviation,
    hourly,
    daily,
    airQuality,
    fetchedAt: Date.now(),
  };

  setCachedWeather(city.id || `${lat}_${lon}`, bundle);
  return bundle;
}

export async function searchCitiesApi(query) {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];
  const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
  url.search = new URLSearchParams({
    name: trimmed,
    count: '8',
    language: 'en',
    format: 'json',
  });
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error('City search failed');
  const data = await res.json();
  return (data.results || []).map((r) => ({
    id: `${r.latitude.toFixed(3)}_${r.longitude.toFixed(3)}`,
    name: r.name,
    admin1: r.admin1 || '',
    country: r.country || '',
    latitude: r.latitude,
    longitude: r.longitude,
  }));
}

export function detectBrowserLocation() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          id: 'gps_current',
          name: 'Current Location',
          admin1: 'GPS Detected',
          country: '',
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          isCurrentLocation: true,
        });
      },
      () => resolve(null),
      { enableHighAccuracy: false, timeout: 6000, maximumAge: 300000 }
    );
  });
}
