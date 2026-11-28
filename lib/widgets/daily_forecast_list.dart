import 'dart:math' as math;

import 'package:flutter/material.dart';

import '../models/weather_models.dart';
import 'animated_weather_icon.dart';
import 'glass_card.dart';

/// 7-day vertical forecast list with day name, weather icon, rain chance,
/// and a gradient temperature range bar showing daily min/max.
class DailyForecastList extends StatelessWidget {
  const DailyForecastList({
    super.key,
    required this.daily,
    required this.isCelsius,
  });

  final List<DailyForecast> daily;
  final bool isCelsius;

  static const _weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  String _dayLabel(DateTime date, int index) {
    if (index == 0) return 'Today';
    return _weekdays[date.weekday - 1];
  }

  @override
  Widget build(BuildContext context) {
    if (daily.isEmpty) return const SizedBox.shrink();

    final weekMin = daily.map((d) => d.minTempC).reduce(math.min);
    final weekMax = daily.map((d) => d.maxTempC).reduce(math.max);
    final span = math.max(1.0, weekMax - weekMin);

    return GlassCard(
      padding: const EdgeInsets.fromLTRB(16, 14, 16, 10),
      borderRadius: 24,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(
                Icons.calendar_today_rounded,
                size: 13,
                color: Colors.white.withValues(alpha: 0.6),
              ),
              const SizedBox(width: 6),
              Text(
                '7-DAY FORECAST',
                style: TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w700,
                  letterSpacing: 0.8,
                  color: Colors.white.withValues(alpha: 0.6),
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          for (var i = 0; i < daily.length; i++) ...[
            _DailyRow(
              dayLabel: _dayLabel(daily[i].date, i),
              forecast: daily[i],
              isCelsius: isCelsius,
              startFraction: ((daily[i].minTempC - weekMin) / span).clamp(
                0.0,
                1.0,
              ),
              endFraction: ((daily[i].maxTempC - weekMin) / span).clamp(
                0.0,
                1.0,
              ),
            ),
            if (i < daily.length - 1)
              Divider(height: 12, color: Colors.white.withValues(alpha: 0.07)),
          ],
        ],
      ),
    );
  }
}

class _DailyRow extends StatelessWidget {
  const _DailyRow({
    required this.dayLabel,
    required this.forecast,
    required this.isCelsius,
    required this.startFraction,
    required this.endFraction,
  });

  final String dayLabel;
  final DailyForecast forecast;
  final bool isCelsius;
  final double startFraction;
  final double endFraction;

  @override
  Widget build(BuildContext context) {
    final minText = formatTemp(forecast.minTempC, isCelsius: isCelsius);
    final maxText = formatTemp(forecast.maxTempC, isCelsius: isCelsius);

    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        children: [
          SizedBox(
            width: 52,
            child: Text(
              dayLabel,
              style: const TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.w600,
                color: Colors.white,
              ),
            ),
          ),
          AnimatedWeatherIcon(
            condition: forecast.condition,
            isDay: true,
            size: 28,
            animate: false,
          ),
          const SizedBox(width: 8),
          SizedBox(
            width: 36,
            child: Text(
              forecast.rainProbability > 0
                  ? '${forecast.rainProbability}%'
                  : '',
              style: const TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w600,
                color: Color(0xFF38BDF8),
              ),
            ),
          ),
          SizedBox(
            width: 34,
            child: Text(
              minText,
              textAlign: TextAlign.right,
              style: TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w500,
                color: Colors.white.withValues(alpha: 0.6),
              ),
            ),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: _TempRangeBar(
              startFraction: startFraction,
              endFraction: endFraction,
            ),
          ),
          const SizedBox(width: 10),
          SizedBox(
            width: 34,
            child: Text(
              maxText,
              textAlign: TextAlign.right,
              style: const TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w700,
                color: Colors.white,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _TempRangeBar extends StatelessWidget {
  const _TempRangeBar({required this.startFraction, required this.endFraction});

  final double startFraction;
  final double endFraction;

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final totalWidth = constraints.maxWidth;
        final left = totalWidth * startFraction;
        final width = math.max(
          10.0,
          totalWidth * (endFraction - startFraction),
        );

        return Container(
          height: 6,
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(999),
            color: Colors.white.withValues(alpha: 0.08),
          ),
          child: Stack(
            children: [
              Positioned(
                left: left.clamp(0.0, math.max(0.0, totalWidth - width)),
                width: math.min(width, totalWidth),
                top: 0,
                bottom: 0,
                child: Container(
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(999),
                    gradient: const LinearGradient(
                      colors: [
                        Color(0xFF38BDF8),
                        Color(0xFFFBBF24),
                        Color(0xFFF97316),
                      ],
                    ),
                  ),
                ),
              ),
            ],
          ),
        );
      },
    );
  }
}
