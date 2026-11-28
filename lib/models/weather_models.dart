/// High-level weather condition categories derived from WMO weather codes.
enum WeatherCondition {
  clear,
  partlyCloudy,
  cloudy,
  fog,
  drizzle,
  rain,
  snow,
  thunderstorm,
}

/// Complete weather bundle for a single city.
class WeatherData {
  const WeatherData({
    required this.current,
    required this.hourly,
    required this.daily,
    required this.fetchedAt,
  });

  final CurrentWeather current;
  final List<HourlyForecast> hourly;
  final List<DailyForecast> daily;
  final DateTime fetchedAt;

  double get todayMinC =>
      daily.isNotEmpty ? daily.first.minTempC : current.temperatureC - 3;

  double get todayMaxC =>
      daily.isNotEmpty ? daily.first.maxTempC : current.temperatureC + 3;

  factory WeatherData.fromOpenMeteoJson(Map<String, dynamic> json) {
    final currentJson = json['current'] as Map<String, dynamic>;
    final hourlyJson = json['hourly'] as Map<String, dynamic>;
    final dailyJson = json['daily'] as Map<String, dynamic>;

    final current = CurrentWeather(
      temperatureC: (currentJson['temperature_2m'] as num).toDouble(),
      feelsLikeC: (currentJson['apparent_temperature'] as num).toDouble(),
      humidity: (currentJson['relative_humidity_2m'] as num).round(),
      windSpeedKmh: (currentJson['wind_speed_10m'] as num).toDouble(),
      pressureHpa: (currentJson['surface_pressure'] as num).toDouble(),
      weatherCode: (currentJson['weather_code'] as num).toInt(),
      isDay: (currentJson['is_day'] as num?)?.toInt() == 1,
      uvIndex: (currentJson['uv_index'] as num?)?.toDouble() ?? 0.0,
    );

    final hourlyTimes = (hourlyJson['time'] as List<dynamic>).cast<String>();
    final hourlyTemps = (hourlyJson['temperature_2m'] as List<dynamic>);
    final hourlyProbs =
        (hourlyJson['precipitation_probability'] as List<dynamic>?);
    final hourlyCodes = (hourlyJson['weather_code'] as List<dynamic>);
    final hourlyIsDay = (hourlyJson['is_day'] as List<dynamic>?);

    final now = DateTime.now();
    final hourlyList = <HourlyForecast>[];
    for (var i = 0; i < hourlyTimes.length; i++) {
      final parsedTime = DateTime.tryParse(hourlyTimes[i]);
      if (parsedTime == null) continue;
      // Keep from current hour onwards up to 24 entries
      if (parsedTime.isBefore(now.subtract(const Duration(minutes: 59)))) {
        continue;
      }
      hourlyList.add(
        HourlyForecast(
          time: parsedTime,
          temperatureC: (hourlyTemps[i] as num).toDouble(),
          rainProbability: hourlyProbs != null && hourlyProbs[i] != null
              ? (hourlyProbs[i] as num).round()
              : 0,
          weatherCode: (hourlyCodes[i] as num).toInt(),
          isDay: hourlyIsDay != null && hourlyIsDay[i] != null
              ? (hourlyIsDay[i] as num).toInt() == 1
              : (parsedTime.hour >= 6 && parsedTime.hour < 19),
        ),
      );
      if (hourlyList.length >= 24) break;
    }

    final dailyTimes = (dailyJson['time'] as List<dynamic>).cast<String>();
    final dailyCodes = (dailyJson['weather_code'] as List<dynamic>);
    final dailyMax = (dailyJson['temperature_2m_max'] as List<dynamic>);
    final dailyMin = (dailyJson['temperature_2m_min'] as List<dynamic>);
    final dailyProbs =
        (dailyJson['precipitation_probability_max'] as List<dynamic>?);
    final dailyUv = (dailyJson['uv_index_max'] as List<dynamic>?);

    final dailyList = <DailyForecast>[];
    for (var i = 0; i < dailyTimes.length; i++) {
      final parsedDate = DateTime.tryParse(dailyTimes[i]);
      if (parsedDate == null) continue;
      dailyList.add(
        DailyForecast(
          date: parsedDate,
          weatherCode: (dailyCodes[i] as num).toInt(),
          maxTempC: (dailyMax[i] as num).toDouble(),
          minTempC: (dailyMin[i] as num).toDouble(),
          rainProbability: dailyProbs != null && dailyProbs[i] != null
              ? (dailyProbs[i] as num).round()
              : 0,
          uvIndexMax: dailyUv != null && dailyUv[i] != null
              ? (dailyUv[i] as num).toDouble()
              : 0.0,
        ),
      );
    }

    // Fallback UV from today's daily max if current.uv_index is missing or 0
    final effectiveUv = current.uvIndex > 0 || dailyList.isEmpty
        ? current.uvIndex
        : dailyList.first.uvIndexMax;

    return WeatherData(
      current: current.copyWith(uvIndex: effectiveUv),
      hourly: hourlyList,
      daily: dailyList,
      fetchedAt: DateTime.now(),
    );
  }
}

class CurrentWeather {
  const CurrentWeather({
    required this.temperatureC,
    required this.feelsLikeC,
    required this.humidity,
    required this.windSpeedKmh,
    required this.pressureHpa,
    required this.weatherCode,
    required this.isDay,
    required this.uvIndex,
  });

  final double temperatureC;
  final double feelsLikeC;
  final int humidity;
  final double windSpeedKmh;
  final double pressureHpa;
  final int weatherCode;
  final bool isDay;
  final double uvIndex;

  WeatherCondition get condition => mapWmoCode(weatherCode);

  String get conditionLabel => wmoLabel(weatherCode, isDay: isDay);

  CurrentWeather copyWith({double? uvIndex}) {
    return CurrentWeather(
      temperatureC: temperatureC,
      feelsLikeC: feelsLikeC,
      humidity: humidity,
      windSpeedKmh: windSpeedKmh,
      pressureHpa: pressureHpa,
      weatherCode: weatherCode,
      isDay: isDay,
      uvIndex: uvIndex ?? this.uvIndex,
    );
  }
}

class HourlyForecast {
  const HourlyForecast({
    required this.time,
    required this.temperatureC,
    required this.rainProbability,
    required this.weatherCode,
    required this.isDay,
  });

  final DateTime time;
  final double temperatureC;
  final int rainProbability;
  final int weatherCode;
  final bool isDay;

  WeatherCondition get condition => mapWmoCode(weatherCode);
}

class DailyForecast {
  const DailyForecast({
    required this.date,
    required this.weatherCode,
    required this.maxTempC,
    required this.minTempC,
    required this.rainProbability,
    this.uvIndexMax = 0.0,
  });

  final DateTime date;
  final int weatherCode;
  final double maxTempC;
  final double minTempC;
  final int rainProbability;
  final double uvIndexMax;

  WeatherCondition get condition => mapWmoCode(weatherCode);
}

/// Converts Celsius to Fahrenheit.
double celsiusToFahrenheit(double c) => (c * 9 / 5) + 32;

/// Formats temperature according to unit preference.
String formatTemp(
  double tempC, {
  required bool isCelsius,
  bool withUnit = false,
}) {
  final value = isCelsius ? tempC : celsiusToFahrenheit(tempC);
  final rounded = value.round();
  if (!withUnit) return '$rounded°';
  return '$rounded°${isCelsius ? 'C' : 'F'}';
}

/// Maps Open-Meteo WMO weather interpretation codes to [WeatherCondition].
WeatherCondition mapWmoCode(int code) {
  if (code == 0 || code == 1) return WeatherCondition.clear;
  if (code == 2) return WeatherCondition.partlyCloudy;
  if (code == 3) return WeatherCondition.cloudy;
  if (code == 45 || code == 48) return WeatherCondition.fog;
  if (code >= 51 && code <= 57) return WeatherCondition.drizzle;
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return WeatherCondition.rain;
  }
  if ((code >= 71 && code <= 77) || (code == 85 || code == 86)) {
    return WeatherCondition.snow;
  }
  if (code >= 95) return WeatherCondition.thunderstorm;
  return WeatherCondition.cloudy;
}

/// Human-readable label for a WMO weather code.
String wmoLabel(int code, {bool isDay = true}) {
  switch (code) {
    case 0:
      return isDay ? 'Clear Sky' : 'Clear Night';
    case 1:
      return isDay ? 'Mainly Clear' : 'Mostly Clear';
    case 2:
      return 'Partly Cloudy';
    case 3:
      return 'Overcast';
    case 45:
    case 48:
      return 'Misty Fog';
    case 51:
    case 53:
    case 55:
      return 'Light Drizzle';
    case 56:
    case 57:
      return 'Freezing Drizzle';
    case 61:
      return 'Light Rain';
    case 63:
      return 'Moderate Rain';
    case 65:
      return 'Heavy Rain';
    case 66:
    case 67:
      return 'Freezing Rain';
    case 71:
    case 73:
    case 75:
    case 77:
      return 'Snowfall';
    case 80:
    case 81:
    case 82:
      return 'Rain Showers';
    case 85:
    case 86:
      return 'Snow Showers';
    case 95:
      return 'Thunderstorm';
    case 96:
    case 99:
      return 'Severe Storm';
    default:
      return 'Cloudy';
  }
}
