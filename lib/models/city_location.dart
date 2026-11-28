import 'dart:convert';

/// Represents a saved or searched city location.
class CityLocation {
  const CityLocation({
    required this.name,
    required this.latitude,
    required this.longitude,
    this.country = '',
    this.admin1 = '',
    this.isCurrentLocation = false,
  });

  final String name;
  final double latitude;
  final double longitude;
  final String country;
  final String admin1;
  final bool isCurrentLocation;

  String get displaySubtitle {
    final parts = <String>[
      if (admin1.isNotEmpty && admin1 != name) admin1,
      if (country.isNotEmpty) country,
    ];
    return parts.join(', ');
  }

  /// Unique key for deduplication and caching.
  String get id =>
      '${latitude.toStringAsFixed(3)}_${longitude.toStringAsFixed(3)}';

  Map<String, dynamic> toJson() => {
    'name': name,
    'latitude': latitude,
    'longitude': longitude,
    'country': country,
    'admin1': admin1,
    'isCurrentLocation': isCurrentLocation,
  };

  factory CityLocation.fromJson(Map<String, dynamic> json) {
    return CityLocation(
      name: json['name'] as String? ?? 'Unknown',
      latitude: (json['latitude'] as num).toDouble(),
      longitude: (json['longitude'] as num).toDouble(),
      country: json['country'] as String? ?? '',
      admin1: json['admin1'] as String? ?? '',
      isCurrentLocation: json['isCurrentLocation'] as bool? ?? false,
    );
  }

  factory CityLocation.fromGeocodingJson(Map<String, dynamic> json) {
    return CityLocation(
      name: json['name'] as String? ?? 'Unknown',
      latitude: (json['latitude'] as num).toDouble(),
      longitude: (json['longitude'] as num).toDouble(),
      country: json['country'] as String? ?? '',
      admin1: json['admin1'] as String? ?? '',
    );
  }

  static String encodeList(List<CityLocation> cities) =>
      jsonEncode(cities.map((c) => c.toJson()).toList());

  static List<CityLocation> decodeList(String raw) {
    final list = jsonDecode(raw) as List<dynamic>;
    return list
        .map((e) => CityLocation.fromJson(e as Map<String, dynamic>))
        .toList();
  }

  /// Default fallback cities when GPS permission is denied or unavailable.
  static const CityLocation chennaiFallback = CityLocation(
    name: 'Chennai',
    latitude: 13.0827,
    longitude: 80.2707,
    country: 'India',
    admin1: 'Tamil Nadu',
  );

  static const CityLocation newDelhiFallback = CityLocation(
    name: 'New Delhi',
    latitude: 28.6139,
    longitude: 77.2090,
    country: 'India',
    admin1: 'Delhi',
  );

  @override
  bool operator ==(Object other) =>
      identical(this, other) ||
      other is CityLocation &&
          runtimeType == other.runtimeType &&
          id == other.id;

  @override
  int get hashCode => id.hashCode;
}
