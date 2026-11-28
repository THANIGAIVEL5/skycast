import 'package:flutter/material.dart';

import '../models/weather_models.dart';

/// Obsidian `#0B0F19` base with dynamic ambient gradient glows that shift
/// based on the live weather condition and day/night state.
class AmbientBackground extends StatelessWidget {
  const AmbientBackground({
    super.key,
    required this.condition,
    required this.isDay,
    required this.child,
  });

  final WeatherCondition condition;
  final bool isDay;
  final Widget child;

  static const Color obsidianBase = Color(0xFF0B0F19);

  (Color primary, Color secondary) _glowColors() {
    if (!isDay &&
        (condition == WeatherCondition.clear ||
            condition == WeatherCondition.partlyCloudy)) {
      // Deep indigo for night
      return (const Color(0xFF4338CA), const Color(0xFF1E1B4B));
    }

    switch (condition) {
      case WeatherCondition.clear:
        // Warm amber for clear/sunny
        return (const Color(0xFFF59E0B), const Color(0xFFEA580C));
      case WeatherCondition.partlyCloudy:
        return isDay
            ? (const Color(0xFFD97706), const Color(0xFF0EA5E9))
            : (const Color(0xFF4338CA), const Color(0xFF334155));
      case WeatherCondition.drizzle:
      case WeatherCondition.rain:
        // Cool cyan for rain
        return (const Color(0xFF06B6D4), const Color(0xFF0284C7));
      case WeatherCondition.thunderstorm:
        return (const Color(0xFF0891B2), const Color(0xFF4F46E5));
      case WeatherCondition.snow:
        return (const Color(0xFF38BDF8), const Color(0xFF818CF8));
      case WeatherCondition.cloudy:
      case WeatherCondition.fog:
        return isDay
            ? (const Color(0xFF475569), const Color(0xFF1E293B))
            : (const Color(0xFF312E81), const Color(0xFF1E293B));
    }
  }

  @override
  Widget build(BuildContext context) {
    final (primary, secondary) = _glowColors();

    return ColoredBox(
      color: obsidianBase,
      child: Stack(
        fit: StackFit.expand,
        children: [
          // Top-right primary ambient glow
          AnimatedContainer(
            duration: const Duration(milliseconds: 800),
            curve: Curves.easeInOut,
            decoration: BoxDecoration(
              gradient: RadialGradient(
                center: const Alignment(0.75, -0.75),
                radius: 1.15,
                colors: [
                  primary.withValues(alpha: 0.28),
                  primary.withValues(alpha: 0.08),
                  Colors.transparent,
                ],
                stops: const [0.0, 0.45, 1.0],
              ),
            ),
          ),
          // Bottom-left secondary ambient glow
          AnimatedContainer(
            duration: const Duration(milliseconds: 800),
            curve: Curves.easeInOut,
            decoration: BoxDecoration(
              gradient: RadialGradient(
                center: const Alignment(-0.8, 0.7),
                radius: 1.1,
                colors: [
                  secondary.withValues(alpha: 0.22),
                  secondary.withValues(alpha: 0.05),
                  Colors.transparent,
                ],
                stops: const [0.0, 0.5, 1.0],
              ),
            ),
          ),
          child,
        ],
      ),
    );
  }
}
