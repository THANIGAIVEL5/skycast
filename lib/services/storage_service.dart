import 'package:shared_preferences/shared_preferences.dart';

import '../models/city_location.dart';

/// Persists pinned cities (up to 5) and temperature unit preference locally.
class StorageService {
  static const _pinnedCitiesKey = 'pinned_cities_v1';
  static const _isCelsiusKey = 'is_celsius_v1';
  static const int maxPinnedCities = 5;

  Future<List<CityLocation>> loadPinnedCities() async {
    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getString(_pinnedCitiesKey);
    if (raw == null || raw.isEmpty) return const [];
    try {
      return CityLocation.decodeList(raw).take(maxPinnedCities).toList();
    } catch (_) {
      return const [];
    }
  }

  Future<void> savePinnedCities(List<CityLocation> cities) async {
    final prefs = await SharedPreferences.getInstance();
    final trimmed = cities.take(maxPinnedCities).toList();
    await prefs.setString(_pinnedCitiesKey, CityLocation.encodeList(trimmed));
  }

  Future<bool> loadIsCelsius() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(_isCelsiusKey) ?? true;
  }

  Future<void> saveIsCelsius(bool isCelsius) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_isCelsiusKey, isCelsius);
  }
}
