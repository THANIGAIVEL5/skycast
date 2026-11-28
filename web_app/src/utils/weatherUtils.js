export const FALLBACK_CITIES = [
  {
    id: 'chennai',
    name: 'Chennai',
    admin1: 'Tamil Nadu',
    country: 'India',
    latitude: 13.0827,
    longitude: 80.2707,
  },
  {
    id: 'new-delhi',
    name: 'New Delhi',
    admin1: 'Delhi',
    country: 'India',
    latitude: 28.6139,
    longitude: 77.209,
  },
  {
    id: 'reykjavik',
    name: 'Reykjavik',
    admin1: 'Capital Region',
    country: 'Iceland',
    latitude: 64.1466,
    longitude: -21.9426,
  },
];

export function formatTemp(celsius, unit = 'C', includeUnit = false) {
  if (celsius === null || celsius === undefined || Number.isNaN(celsius)) return '--';
  const val = unit === 'C' ? celsius : (celsius * 9) / 5 + 32;
  const rounded = Math.round(val);
  return includeUnit ? `${rounded}°${unit}` : `${rounded}°`;
}

export function mapWmoCondition(code, isDay = true) {
  if (code === 0 || code === 1) {
    return {
      category: isDay ? 'sunny' : 'night',
      label: isDay ? (code === 0 ? 'Sunny' : 'Mostly Sunny') : 'Clear Night',
    };
  }
  if (code === 2) {
    return {
      category: isDay ? 'cloudy' : 'night',
      label: 'Partly Cloudy',
    };
  }
  if (code === 3) {
    return { category: 'cloudy', label: 'Cloudy' };
  }
  if (code === 45 || code === 48) {
    return { category: 'cloudy', label: 'Misty Fog' };
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { category: 'rainy', label: code >= 63 ? 'Heavy Rain' : 'Rainy' };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { category: 'snowy', label: 'Snowy' };
  }
  if (code >= 95) {
    return { category: 'stormy', label: 'Thunderstorms' };
  }
  return { category: 'cloudy', label: 'Cloudy' };
}

export function windDirectionLabel(deg) {
  if (deg === null || deg === undefined) return 'N/A';
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}

export function aqiMeta(aqi) {
  if (aqi <= 50) return { label: 'Good', color: '#34D399', advice: 'Clean air. Ideal for outdoor activities.' };
  if (aqi <= 100) return { label: 'Moderate', color: '#FBBF24', advice: 'Acceptable air quality; sensitive groups should pace exertion.' };
  if (aqi <= 150) return { label: 'Sensitive', color: '#FB923C', advice: 'Sensitive individuals should reduce prolonged outdoor activity.' };
  if (aqi <= 200) return { label: 'Unhealthy', color: '#F87171', advice: 'Limit outdoor exertion; consider wearing a mask.' };
  return { label: 'Very Unhealthy', color: '#C084FC', advice: 'Avoid outdoor physical activity.' };
}

export function uvCategory(uv) {
  if (uv < 3) return 'Low';
  if (uv < 6) return 'Moderate';
  if (uv < 8) return 'High';
  if (uv < 11) return 'Very High';
  return 'Extreme';
}

export function formatClockTime(isoString) {
  if (!isoString) return '--:--';
  const timePart = isoString.split('T')[1];
  if (!timePart) return isoString;
  const [hStr, mStr] = timePart.split(':');
  const h = parseInt(hStr, 10);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${mStr} ${ampm}`;
}

export function buildWeatherAlerts(weather, airQuality) {
  const alerts = [];
  const cur = weather?.current;
  if (!cur) return alerts;

  if (cur.weather_code >= 95) {
    alerts.push({
      id: 'storm',
      severity: 'high',
      title: 'Thunderstorm Advisory',
      description: 'Active convective storm cells detected. Expect lightning, gusty winds, and sudden downpours.',
    });
  } else if ((cur.weather_code >= 63 && cur.weather_code <= 67) || (weather.hourly?.[0]?.precipitation_probability ?? 0) >= 80) {
    alerts.push({
      id: 'rain',
      severity: 'medium',
      title: 'Heavy Rain & Runoff Watch',
      description: 'High precipitation probability over the next few hours. Plan travel accordingly.',
    });
  }

  if (cur.wind_speed_10m >= 38) {
    alerts.push({
      id: 'wind',
      severity: 'medium',
      title: 'Strong Wind Gusts',
      description: `Sustained winds around ${Math.round(cur.wind_speed_10m)} km/h from ${windDirectionLabel(cur.wind_direction_10m)}.`,
    });
  }

  if ((cur.uv_index ?? 0) >= 8) {
    alerts.push({
      id: 'uv',
      severity: 'medium',
      title: 'High UV Exposure',
      description: `UV Index is ${cur.uv_index.toFixed(1)} (${uvCategory(cur.uv_index)}). Wear SPF 30+ and sunglasses.`,
    });
  }

  if ((airQuality?.us_aqi ?? 0) >= 101) {
    alerts.push({
      id: 'aqi',
      severity: 'medium',
      title: 'Elevated Air Quality Alert',
      description: `US AQI is ${Math.round(airQuality.us_aqi)}. Sensitive groups should limit outdoor exertion.`,
    });
  }

  return alerts;
}
