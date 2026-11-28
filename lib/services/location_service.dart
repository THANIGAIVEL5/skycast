import 'package:geolocator/geolocator.dart';

import '../models/city_location.dart';
import 'weather_service.dart';

/// Resolves the device's GPS location with a graceful fallback to Chennai / New Delhi.
class LocationService {
  LocationService({WeatherService? weatherService})
    : _weatherService = weatherService;

  final WeatherService? _weatherService;

  /// Attempts to get current GPS coordinates.
  /// Returns `null` if location services are disabled or permission is denied.
  Future<CityLocation?> getCurrentGpsCity() async {
    try {
      final serviceEnabled = await Geolocator.isLocationServiceEnabled();
      if (!serviceEnabled) return null;

      var permission = await Geolocator.checkPermission();
      if (permission == LocationPermission.denied) {
        permission = await Geolocator.requestPermission();
      }

      if (permission == LocationPermission.denied ||
          permission == LocationPermission.deniedForever) {
        return null;
      }

      final position = await Geolocator.getCurrentPosition(
        locationSettings: const LocationSettings(
          accuracy: LocationAccuracy.low,
          timeLimit: Duration(seconds: 8),
        ),
      );

      // Best-effort reverse lookup or clean GPS label.
      final label = await _resolveNearbyLabel(
        position.latitude,
        position.longitude,
      );

      return CityLocation(
        name: label ?? 'Current Location',
        latitude: position.latitude,
        longitude: position.longitude,
        country: label == null ? 'GPS' : '',
        isCurrentLocation: true,
      );
    } catch (_) {
      return null;
    }
  }

  /// Returns default fallback cities (Chennai & New Delhi) when GPS is unavailable.
  List<CityLocation> defaultFallbackCities() {
    return const [CityLocation.chennaiFallback, CityLocation.newDelhiFallback];
  }

  Future<String?> _resolveNearbyLabel(double lat, double lon) async {
    // Open-Meteo geocoding does not have a reverse endpoint; keep a clean
    // coordinate-tagged name or let the UI display "Current Location".
    if (_weatherService == null) return null;
    return null;
  }
}
