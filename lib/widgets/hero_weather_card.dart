import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../models/city_location.dart';
import '../models/weather_models.dart';
import 'animated_weather_icon.dart';
import 'glass_card.dart';

/// Main hero card with large temperature, condition label, feels-like,
/// animated weather icon, and quick °C / °F toggle pill.
class HeroWeatherCard extends StatelessWidget {
  const HeroWeatherCard({
    super.key,
    required this.city,
    required this.weather,
    required this.isCelsius,
    required this.onToggleUnit,
  });

  final CityLocation city;
  final WeatherData weather;
  final bool isCelsius;
  final VoidCallback onToggleUnit;

  @override
  Widget build(BuildContext context) {
    final current = weather.current;
    final tempText = formatTemp(current.temperatureC, isCelsius: isCelsius);
    final feelsLikeText = formatTemp(
      current.feelsLikeC,
      isCelsius: isCelsius,
      withUnit: true,
    );
    final highText = formatTemp(weather.todayMaxC, isCelsius: isCelsius);
    final lowText = formatTemp(weather.todayMinC, isCelsius: isCelsius);

    return GlassCard(
      padding: const EdgeInsets.fromLTRB(20, 20, 20, 18),
      borderRadius: 28,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Top row: City name + °C/°F toggle pill
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        if (city.isCurrentLocation) ...[
                          const Icon(
                            Icons.near_me_rounded,
                            size: 16,
                            color: Color(0xFF38BDF8),
                          ),
                          const SizedBox(width: 6),
                        ],
                        Flexible(
                          child: Text(
                            city.name,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(
                              fontSize: 22,
                              fontWeight: FontWeight.w700,
                              color: Colors.white,
                              letterSpacing: -0.3,
                            ),
                          ),
                        ),
                      ],
                    ),
                    if (city.displaySubtitle.isNotEmpty) ...[
                      const SizedBox(height: 2),
                      Text(
                        city.displaySubtitle,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          fontSize: 13,
                          color: Colors.white.withValues(alpha: 0.62),
                        ),
                      ),
                    ],
                  ],
                ),
              ),
              const SizedBox(width: 12),
              _UnitTogglePill(
                isCelsius: isCelsius,
                onTap: () {
                  HapticFeedback.lightImpact();
                  onToggleUnit();
                },
              ),
            ],
          ),
          const SizedBox(height: 14),
          // Middle row: Large hero temp + animated weather icon
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    tempText,
                    style: const TextStyle(
                      fontSize: 72,
                      fontWeight: FontWeight.w200,
                      height: 1.0,
                      letterSpacing: -3,
                      color: Colors.white,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    current.conditionLabel,
                    style: const TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.w600,
                      color: Colors.white,
                    ),
                  ),
                ],
              ),
              AnimatedWeatherIcon(
                condition: current.condition,
                isDay: current.isDay,
                size: 96,
              ),
            ],
          ),
          const SizedBox(height: 16),
          // Bottom metadata row: Feels like & High / Low
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(16),
              color: Colors.white.withValues(alpha: 0.05),
              border: Border.all(color: Colors.white.withValues(alpha: 0.08)),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  'Feels like $feelsLikeText',
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w500,
                    color: Colors.white.withValues(alpha: 0.78),
                  ),
                ),
                Text(
                  'H: $highText   L: $lowText',
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w600,
                    color: Colors.white.withValues(alpha: 0.88),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _UnitTogglePill extends StatelessWidget {
  const _UnitTogglePill({required this.isCelsius, required this.onTap});

  final bool isCelsius;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(3),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(999),
          color: Colors.white.withValues(alpha: 0.08),
          border: Border.all(color: Colors.white.withValues(alpha: 0.14)),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            _pillSegment('°C', isActive: isCelsius),
            _pillSegment('°F', isActive: !isCelsius),
          ],
        ),
      ),
    );
  }

  Widget _pillSegment(String label, {required bool isActive}) {
    return AnimatedContainer(
      duration: const Duration(milliseconds: 200),
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(999),
        color: isActive
            ? Colors.white.withValues(alpha: 0.22)
            : Colors.transparent,
      ),
      child: Text(
        label,
        style: TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w700,
          color: isActive ? Colors.white : Colors.white.withValues(alpha: 0.55),
        ),
      ),
    );
  }
}
