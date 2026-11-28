import 'package:flutter/material.dart';

import '../models/weather_models.dart';
import 'animated_weather_icon.dart';
import 'glass_card.dart';

/// Horizontal strip showing the next 24 hours with time, icon, temp, and rain probability %.
class HourlyForecastStrip extends StatelessWidget {
  const HourlyForecastStrip({
    super.key,
    required this.hourly,
    required this.isCelsius,
  });

  final List<HourlyForecast> hourly;
  final bool isCelsius;

  String _formatHour(DateTime dt, int index) {
    if (index == 0) return 'Now';
    final h = dt.hour.toString().padLeft(2, '0');
    return '$h:00';
  }

  @override
  Widget build(BuildContext context) {
    if (hourly.isEmpty) return const SizedBox.shrink();

    return GlassCard(
      padding: const EdgeInsets.symmetric(vertical: 14),
      borderRadius: 24,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Row(
              children: [
                Icon(
                  Icons.schedule_rounded,
                  size: 14,
                  color: Colors.white.withValues(alpha: 0.6),
                ),
                const SizedBox(width: 6),
                Text(
                  'NEXT 24 HOURS',
                  style: TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 0.8,
                    color: Colors.white.withValues(alpha: 0.6),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          SizedBox(
            height: 112,
            child: ListView.builder(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 12),
              itemCount: hourly.length,
              itemBuilder: (context, index) {
                final item = hourly[index];
                final isNow = index == 0;
                return Container(
                  width: 66,
                  margin: const EdgeInsets.symmetric(horizontal: 4),
                  padding: const EdgeInsets.symmetric(
                    vertical: 8,
                    horizontal: 6,
                  ),
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(18),
                    color: isNow
                        ? Colors.white.withValues(alpha: 0.12)
                        : Colors.white.withValues(alpha: 0.03),
                    border: Border.all(
                      color: isNow
                          ? Colors.white.withValues(alpha: 0.24)
                          : Colors.white.withValues(alpha: 0.06),
                    ),
                  ),
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(
                        _formatHour(item.time, index),
                        style: TextStyle(
                          fontSize: 11,
                          fontWeight: isNow ? FontWeight.w700 : FontWeight.w500,
                          color: isNow
                              ? Colors.white
                              : Colors.white.withValues(alpha: 0.68),
                        ),
                      ),
                      AnimatedWeatherIcon(
                        condition: item.condition,
                        isDay: item.isDay,
                        size: 30,
                        animate: isNow,
                      ),
                      Text(
                        formatTemp(item.temperatureC, isCelsius: isCelsius),
                        style: const TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w700,
                          color: Colors.white,
                        ),
                      ),
                      Text(
                        item.rainProbability > 0
                            ? '${item.rainProbability}%'
                            : '·',
                        style: TextStyle(
                          fontSize: 10,
                          fontWeight: FontWeight.w600,
                          color: item.rainProbability > 0
                              ? const Color(0xFF38BDF8)
                              : Colors.white.withValues(alpha: 0.35),
                        ),
                      ),
                    ],
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
