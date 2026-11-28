import 'package:flutter/foundation.dart';
import 'package:home_widget/home_widget.dart';

import '../models/city_location.dart';
import '../models/weather_models.dart';

/// Synchronizes the latest weather snapshot to the native Android/iOS home-screen widget.
class HomeWidgetService {
  static const String androidWidgetName = 'WeatherWidgetProvider';
  static const String iOSWidgetName = 'WeatherWidget';
  static const String appGroupId = 'group.com.example.weather_widget';

  static Future<void> initialize() async {
    if (kIsWeb) return;
    try {
      await HomeWidget.setAppGroupId(appGroupId);
    } catch (_) {
      // Safe no-op on unsupported platforms or during tests.
    }
  }

  static Future<void> updateWidget({
    required CityLocation city,
    required WeatherData weather,
    required bool isCelsius,
  }) async {
    if (kIsWeb) return;
    try {
      final currentTemp = formatTemp(
        weather.current.temperatureC,
        isCelsius: isCelsius,
        withUnit: true,
      );
      final minTemp = formatTemp(weather.todayMinC, isCelsius: isCelsius);
      final maxTemp = formatTemp(weather.todayMaxC, isCelsius: isCelsius);
      final iconGlyph = _conditionEmoji(
        weather.current.condition,
        isDay: weather.current.isDay,
      );

      await Future.wait([
        HomeWidget.saveWidgetData<String>('city_name', city.name),
        HomeWidget.saveWidgetData<String>('current_temp', currentTemp),
        HomeWidget.saveWidgetData<String>(
          'condition_label',
          weather.current.conditionLabel,
        ),
        HomeWidget.saveWidgetData<String>('condition_icon', iconGlyph),
        HomeWidget.saveWidgetData<String>('min_max', 'H:$maxTemp  L:$minTemp'),
        HomeWidget.saveWidgetData<String>(
          'updated_at',
          _formatTime(weather.fetchedAt),
        ),
      ]);

      await HomeWidget.updateWidget(
        androidName: androidWidgetName,
        iOSName: iOSWidgetName,
      );
    } catch (_) {
      // Avoid crashing the app if the host platform has no widget provider.
    }
  }

  static String _conditionEmoji(
    WeatherCondition condition, {
    required bool isDay,
  }) {
    switch (condition) {
      case WeatherCondition.clear:
        return isDay ? '☀️' : '🌙';
      case WeatherCondition.partlyCloudy:
        return isDay ? '⛅' : '☁️';
      case WeatherCondition.cloudy:
        return '☁️';
      case WeatherCondition.fog:
        return '🌫️';
      case WeatherCondition.drizzle:
      case WeatherCondition.rain:
        return '🌧️';
      case WeatherCondition.snow:
        return '❄️';
      case WeatherCondition.thunderstorm:
        return '⛈️';
    }
  }

  static String _formatTime(DateTime dt) {
    final h = dt.hour.toString().padLeft(2, '0');
    final m = dt.minute.toString().padLeft(2, '0');
    return '$h:$m';
  }
}
