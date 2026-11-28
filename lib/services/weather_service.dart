import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:http/http.dart' as http;

import '../models/city_location.dart';
import '../models/weather_models.dart';

class WeatherServiceException implements Exception {
  const WeatherServiceException(this.message, {this.isOffline = false});

  final String message;
  final bool isOffline;

  @override
  String toString() => message;
}

/// Fetches live forecasts and geocoding results from Open-Meteo (no API key required).
class WeatherService {
  WeatherService({http.Client? client}) : _client = client ?? http.Client();

  final http.Client _client;

  static const _forecastBase = 'https://api.open-meteo.com/v1/forecast';
  static const _geocodingBase =
      'https://geocoding-api.open-meteo.com/v1/search';
  static const _timeout = Duration(seconds: 12);

  /// Fetches current conditions, 24h+ hourly forecast, and 7-day daily forecast.
  Future<WeatherData> fetchWeather(CityLocation city) async {
    final uri = Uri.parse(_forecastBase).replace(
      queryParameters: {
        'latitude': city.latitude.toStringAsFixed(4),
        'longitude': city.longitude.toStringAsFixed(4),
        'current': [
          'temperature_2m',
          'relative_humidity_2m',
          'apparent_temperature',
          'is_day',
          'weather_code',
          'surface_pressure',
          'wind_speed_10m',
          'uv_index',
        ].join(','),
        'hourly': [
          'temperature_2m',
          'precipitation_probability',
          'weather_code',
          'is_day',
        ].join(','),
        'daily': [
          'weather_code',
          'temperature_2m_max',
          'temperature_2m_min',
          'precipitation_probability_max',
          'uv_index_max',
        ].join(','),
        'timezone': 'auto',
        'forecast_days': '7',
      },
    );

    try {
      final response = await _client.get(uri).timeout(_timeout);
      if (response.statusCode != 200) {
        throw WeatherServiceException(
          'Weather service returned ${response.statusCode}. Please try again.',
        );
      }
      final decoded = jsonDecode(response.body) as Map<String, dynamic>;
      return WeatherData.fromOpenMeteoJson(decoded);
    } on SocketException {
      throw const WeatherServiceException(
        'No internet connection. Check your network and pull to refresh.',
        isOffline: true,
      );
    } on TimeoutException {
      throw const WeatherServiceException(
        'Request timed out. Please check your connection and try again.',
        isOffline: true,
      );
    } on http.ClientException {
      throw const WeatherServiceException(
        'Unable to reach Open-Meteo. You appear to be offline.',
        isOffline: true,
      );
    } on FormatException {
      throw const WeatherServiceException(
        'Received unexpected data from weather service.',
      );
    }
  }

  /// Searches cities globally via Open-Meteo Geocoding API.
  Future<List<CityLocation>> searchCities(String query) async {
    final trimmed = query.trim();
    if (trimmed.length < 2) return const [];

    final uri = Uri.parse(_geocodingBase).replace(
      queryParameters: {
        'name': trimmed,
        'count': '10',
        'language': 'en',
        'format': 'json',
      },
    );

    try {
      final response = await _client.get(uri).timeout(_timeout);
      if (response.statusCode != 200) {
        throw WeatherServiceException(
          'City search failed (${response.statusCode}).',
        );
      }
      final decoded = jsonDecode(response.body) as Map<String, dynamic>;
      final results = decoded['results'] as List<dynamic>?;
      if (results == null) return const [];
      return results
          .map((e) => CityLocation.fromGeocodingJson(e as Map<String, dynamic>))
          .toList();
    } on SocketException {
      throw const WeatherServiceException(
        'Offline — cannot search cities right now.',
        isOffline: true,
      );
    } on TimeoutException {
      throw const WeatherServiceException(
        'Search timed out. Try again.',
        isOffline: true,
      );
    } on http.ClientException {
      throw const WeatherServiceException(
        'Network error while searching cities.',
        isOffline: true,
      );
    }
  }
}
