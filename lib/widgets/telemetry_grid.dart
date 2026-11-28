import 'package:flutter/material.dart';

import '../models/weather_models.dart';
import 'glass_card.dart';

/// Compact 2x2 glassmorphic telemetry grid:
/// Humidity (%), Wind Speed (km/h), UV Index, and Pressure (hPa).
class TelemetryGrid extends StatelessWidget {
  const TelemetryGrid({super.key, required this.current});

  final CurrentWeather current;

  String _uvCategory(double uv) {
    if (uv < 3) return 'Low';
    if (uv < 6) return 'Moderate';
    if (uv < 8) return 'High';
    if (uv < 11) return 'Very High';
    return 'Extreme';
  }

  @override
  Widget build(BuildContext context) {
    return GridView.count(
      crossAxisCount: 2,
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      mainAxisSpacing: 12,
      crossAxisSpacing: 12,
      childAspectRatio: 1.75,
      children: [
        _MetricTile(
          icon: Icons.water_drop_outlined,
          accentColor: const Color(0xFF38BDF8),
          label: 'Humidity',
          value: '${current.humidity}%',
          subtitle: current.humidity > 70 ? 'Humid air' : 'Comfortable',
        ),
        _MetricTile(
          icon: Icons.air_rounded,
          accentColor: const Color(0xFF34D399),
          label: 'Wind Speed',
          value: '${current.windSpeedKmh.round()} km/h',
          subtitle: current.windSpeedKmh > 25 ? 'Breezy' : 'Light breeze',
        ),
        _MetricTile(
          icon: Icons.wb_sunny_outlined,
          accentColor: const Color(0xFFFBBF24),
          label: 'UV Index',
          value: current.uvIndex.toStringAsFixed(1),
          subtitle: _uvCategory(current.uvIndex),
        ),
        _MetricTile(
          icon: Icons.speed_rounded,
          accentColor: const Color(0xFFA78BFA),
          label: 'Pressure',
          value: '${current.pressureHpa.round()} hPa',
          subtitle: current.pressureHpa >= 1013 ? 'Steady' : 'Low system',
        ),
      ],
    );
  }
}

class _MetricTile extends StatelessWidget {
  const _MetricTile({
    required this.icon,
    required this.accentColor,
    required this.label,
    required this.value,
    required this.subtitle,
  });

  final IconData icon;
  final Color accentColor;
  final String label;
  final String value;
  final String subtitle;

  @override
  Widget build(BuildContext context) {
    return GlassCard(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
      borderRadius: 20,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            children: [
              Icon(icon, size: 15, color: accentColor),
              const SizedBox(width: 6),
              Text(
                label.toUpperCase(),
                style: TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w600,
                  letterSpacing: 0.6,
                  color: Colors.white.withValues(alpha: 0.6),
                ),
              ),
            ],
          ),
          Text(
            value,
            style: const TextStyle(
              fontSize: 20,
              fontWeight: FontWeight.w700,
              color: Colors.white,
              letterSpacing: -0.3,
            ),
          ),
          Text(
            subtitle,
            style: TextStyle(
              fontSize: 11,
              color: Colors.white.withValues(alpha: 0.55),
            ),
          ),
        ],
      ),
    );
  }
}
