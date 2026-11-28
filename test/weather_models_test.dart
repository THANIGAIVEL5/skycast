import 'package:flutter_test/flutter_test.dart';
import 'package:weather_widget/models/city_location.dart';
import 'package:weather_widget/models/weather_models.dart';

void main() {
  group('CityLocation', () {
    test('encodes and decodes list cleanly', () {
      const cities = [
        CityLocation.chennaiFallback,
        CityLocation.newDelhiFallback,
      ];
      final encoded = CityLocation.encodeList(cities);
      final decoded = CityLocation.decodeList(encoded);

      expect(decoded.length, 2);
      expect(decoded[0].name, 'Chennai');
      expect(decoded[1].name, 'New Delhi');
      expect(decoded[0].displaySubtitle, 'Tamil Nadu, India');
    });
  });

  group('WeatherModels', () {
    test('maps WMO codes to expected WeatherCondition', () {
      expect(mapWmoCode(0), WeatherCondition.clear);
      expect(mapWmoCode(2), WeatherCondition.partlyCloudy);
      expect(mapWmoCode(3), WeatherCondition.cloudy);
      expect(mapWmoCode(45), WeatherCondition.fog);
      expect(mapWmoCode(53), WeatherCondition.drizzle);
      expect(mapWmoCode(63), WeatherCondition.rain);
      expect(mapWmoCode(73), WeatherCondition.snow);
      expect(mapWmoCode(95), WeatherCondition.thunderstorm);
    });

    test('converts and formats Celsius / Fahrenheit', () {
      expect(celsiusToFahrenheit(0), 32);
      expect(celsiusToFahrenheit(25), 77);
      expect(formatTemp(29.6, isCelsius: true), '30°');
      expect(formatTemp(25.0, isCelsius: false, withUnit: true), '77°F');
    });

    test('parses Open-Meteo JSON payload', () {
      final now = DateTime.now();
      final futureHour = now.add(const Duration(hours: 1)).toIso8601String();
      final todayStr =
          '${now.year.toString().padLeft(4, '0')}-${now.month.toString().padLeft(2, '0')}-${now.day.toString().padLeft(2, '0')}';

      final sample = {
        'current': {
          'temperature_2m': 31.4,
          'apparent_temperature': 35.2,
          'relative_humidity_2m': 68,
          'wind_speed_10m': 14.5,
          'surface_pressure': 1011.2,
          'weather_code': 1,
          'is_day': 1,
          'uv_index': 7.5,
        },
        'hourly': {
          'time': [futureHour],
          'temperature_2m': [30.0],
          'precipitation_probability': [15],
          'weather_code': [2],
          'is_day': [1],
        },
        'daily': {
          'time': [todayStr],
          'weather_code': [1],
          'temperature_2m_max': [34.0],
          'temperature_2m_min': [25.0],
          'precipitation_probability_max': [20],
          'uv_index_max': [8.0],
        },
      };

      final data = WeatherData.fromOpenMeteoJson(sample);
      expect(data.current.temperatureC, 31.4);
      expect(data.current.humidity, 68);
      expect(data.current.condition, WeatherCondition.clear);
      expect(data.hourly.length, 1);
      expect(data.daily.length, 1);
      expect(data.todayMaxC, 34.0);
      expect(data.todayMinC, 25.0);
    });
  });
}
