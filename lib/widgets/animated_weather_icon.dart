import 'dart:math' as math;

import 'package:flutter/material.dart';

import '../models/weather_models.dart';

/// Lightweight animated weather icon built with [CustomPainter]:
/// rotating sun rays, drifting clouds, falling rain/snow particles, and lightning.
class AnimatedWeatherIcon extends StatefulWidget {
  const AnimatedWeatherIcon({
    super.key,
    required this.condition,
    this.isDay = true,
    this.size = 72,
    this.animate = true,
  });

  final WeatherCondition condition;
  final bool isDay;
  final double size;
  final bool animate;

  @override
  State<AnimatedWeatherIcon> createState() => _AnimatedWeatherIconState();
}

class _AnimatedWeatherIconState extends State<AnimatedWeatherIcon>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 6),
    );
    if (widget.animate) {
      _controller.repeat();
    }
  }

  @override
  void didUpdateWidget(covariant AnimatedWeatherIcon oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.animate && !_controller.isAnimating) {
      _controller.repeat();
    } else if (!widget.animate && _controller.isAnimating) {
      _controller.stop();
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: widget.size,
      height: widget.size,
      child: AnimatedBuilder(
        animation: _controller,
        builder: (context, _) {
          return CustomPaint(
            painter: _WeatherIconPainter(
              condition: widget.condition,
              isDay: widget.isDay,
              progress: _controller.value,
            ),
          );
        },
      ),
    );
  }
}

class _WeatherIconPainter extends CustomPainter {
  _WeatherIconPainter({
    required this.condition,
    required this.isDay,
    required this.progress,
  });

  final WeatherCondition condition;
  final bool isDay;
  final double progress;

  @override
  void paint(Canvas canvas, Size size) {
    final s = size.shortestSide;
    final center = Offset(size.width / 2, size.height / 2);

    switch (condition) {
      case WeatherCondition.clear:
        if (isDay) {
          _drawSun(canvas, center, s * 0.24, s * 0.40);
        } else {
          _drawMoon(canvas, center, s * 0.28);
        }
        break;
      case WeatherCondition.partlyCloudy:
        final orbCenter = Offset(center.dx + s * 0.14, center.dy - s * 0.14);
        if (isDay) {
          _drawSun(canvas, orbCenter, s * 0.16, s * 0.27);
        } else {
          _drawMoon(canvas, orbCenter, s * 0.18);
        }
        final drift = math.sin(progress * math.pi * 2) * s * 0.04;
        _drawCloud(
          canvas,
          Offset(center.dx - s * 0.05 + drift, center.dy + s * 0.08),
          s * 0.62,
          const Color(0xFFE2E8F0),
        );
        break;
      case WeatherCondition.cloudy:
        final driftBack = math.cos(progress * math.pi * 2) * s * 0.035;
        final driftFront = math.sin(progress * math.pi * 2) * s * 0.045;
        _drawCloud(
          canvas,
          Offset(center.dx + s * 0.08 + driftBack, center.dy - s * 0.08),
          s * 0.56,
          const Color(0xFF94A3B8),
        );
        _drawCloud(
          canvas,
          Offset(center.dx - s * 0.04 + driftFront, center.dy + s * 0.06),
          s * 0.68,
          const Color(0xFFE2E8F0),
        );
        break;
      case WeatherCondition.fog:
        final drift = math.sin(progress * math.pi * 2) * s * 0.04;
        _drawCloud(
          canvas,
          Offset(center.dx + drift, center.dy - s * 0.06),
          s * 0.62,
          const Color(0xFFCBD5E1),
        );
        _drawFogLines(canvas, center, s);
        break;
      case WeatherCondition.drizzle:
        _drawRain(canvas, center, s, heavy: false);
        break;
      case WeatherCondition.rain:
        _drawRain(canvas, center, s, heavy: true);
        break;
      case WeatherCondition.snow:
        _drawSnow(canvas, center, s);
        break;
      case WeatherCondition.thunderstorm:
        _drawThunderstorm(canvas, center, s);
        break;
    }
  }

  void _drawSun(Canvas canvas, Offset c, double radius, double rayRadius) {
    final glowPaint = Paint()
      ..color = const Color(0xFFF59E0B).withValues(alpha: 0.25)
      ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 10);
    canvas.drawCircle(c, radius * 1.4, glowPaint);

    final sunPaint = Paint()
      ..shader = const LinearGradient(
        begin: Alignment.topLeft,
        end: Alignment.bottomRight,
        colors: [Color(0xFFFDE047), Color(0xFFF59E0B)],
      ).createShader(Rect.fromCircle(center: c, radius: radius));
    canvas.drawCircle(c, radius, sunPaint);

    final rayPaint = Paint()
      ..color = const Color(0xFFFBBF24)
      ..strokeWidth = (radius * 0.18).clamp(1.6, 3.2)
      ..strokeCap = StrokeCap.round;

    const rayCount = 8;
    final angleOffset = progress * math.pi * 2;
    for (var i = 0; i < rayCount; i++) {
      final angle = angleOffset + (i * math.pi * 2 / rayCount);
      final start = Offset(
        c.dx + math.cos(angle) * (radius * 1.28),
        c.dy + math.sin(angle) * (radius * 1.28),
      );
      final end = Offset(
        c.dx + math.cos(angle) * rayRadius,
        c.dy + math.sin(angle) * rayRadius,
      );
      canvas.drawLine(start, end, rayPaint);
    }
  }

  void _drawMoon(Canvas canvas, Offset c, double radius) {
    final glowPaint = Paint()
      ..color = const Color(0xFF818CF8).withValues(alpha: 0.25)
      ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 10);
    canvas.drawCircle(c, radius * 1.25, glowPaint);

    final moonPath = Path()
      ..addOval(Rect.fromCircle(center: c, radius: radius));
    final cutoutPath = Path()
      ..addOval(
        Rect.fromCircle(
          center: Offset(c.dx + radius * 0.42, c.dy - radius * 0.25),
          radius: radius * 0.85,
        ),
      );
    final crescent = Path.combine(
      PathOperation.difference,
      moonPath,
      cutoutPath,
    );

    final moonPaint = Paint()
      ..shader = const LinearGradient(
        begin: Alignment.topLeft,
        end: Alignment.bottomRight,
        colors: [Color(0xFFE0E7FF), Color(0xFFA5B4FC)],
      ).createShader(Rect.fromCircle(center: c, radius: radius));
    canvas.drawPath(crescent, moonPaint);

    // Subtle twinkling stars
    final starAlpha =
        0.4 + 0.6 * (0.5 + 0.5 * math.sin(progress * math.pi * 2));
    final starPaint = Paint()
      ..color = Colors.white.withValues(alpha: starAlpha);
    canvas.drawCircle(
      Offset(c.dx + radius * 0.9, c.dy - radius * 0.7),
      radius * 0.10,
      starPaint,
    );
    canvas.drawCircle(
      Offset(c.dx + radius * 1.1, c.dy + radius * 0.25),
      radius * 0.07,
      starPaint,
    );
  }

  void _drawCloud(Canvas canvas, Offset c, double width, Color color) {
    final h = width * 0.52;
    final path = Path()
      ..addRRect(
        RRect.fromRectAndRadius(
          Rect.fromCenter(
            center: Offset(c.dx, c.dy + h * 0.18),
            width: width,
            height: h * 0.58,
          ),
          Radius.circular(h * 0.29),
        ),
      )
      ..addOval(
        Rect.fromCircle(
          center: Offset(c.dx - width * 0.16, c.dy - h * 0.08),
          radius: width * 0.24,
        ),
      )
      ..addOval(
        Rect.fromCircle(
          center: Offset(c.dx + width * 0.14, c.dy - h * 0.02),
          radius: width * 0.19,
        ),
      );

    final paint = Paint()
      ..shader = LinearGradient(
        begin: Alignment.topCenter,
        end: Alignment.bottomCenter,
        colors: [color, color.withValues(alpha: 0.78)],
      ).createShader(Rect.fromCenter(center: c, width: width, height: h));
    canvas.drawPath(path, paint);
  }

  void _drawFogLines(Canvas canvas, Offset c, double s) {
    final fogPaint = Paint()
      ..color = const Color(0xFF94A3B8).withValues(alpha: 0.75)
      ..strokeWidth = (s * 0.045).clamp(1.6, 3.2)
      ..strokeCap = StrokeCap.round;

    for (var i = 0; i < 2; i++) {
      final shift = math.sin((progress + i * 0.35) * math.pi * 2) * s * 0.05;
      final y = c.dy + s * (0.19 + i * 0.10);
      canvas.drawLine(
        Offset(c.dx - s * 0.22 + shift, y),
        Offset(c.dx + s * 0.22 + shift, y),
        fogPaint,
      );
    }
  }

  void _drawRain(Canvas canvas, Offset c, double s, {required bool heavy}) {
    final drift = math.sin(progress * math.pi * 2) * s * 0.025;
    _drawCloud(
      canvas,
      Offset(c.dx + drift, c.dy - s * 0.10),
      s * 0.66,
      const Color(0xFFCBD5E1),
    );

    final dropPaint = Paint()
      ..color = const Color(0xFF38BDF8)
      ..strokeWidth = (s * (heavy ? 0.045 : 0.035)).clamp(1.5, 3.0)
      ..strokeCap = StrokeCap.round;

    final dropCount = heavy ? 4 : 3;
    for (var i = 0; i < dropCount; i++) {
      final t = (progress * 2 + i * (1.0 / dropCount)) % 1.0;
      final xBase = c.dx - s * 0.18 + (i * s * 0.12);
      final yStart = c.dy + s * 0.10 + t * s * 0.22;
      final length = s * (heavy ? 0.12 : 0.08);
      final alpha = (1.0 - t).clamp(0.15, 1.0);
      dropPaint.color = const Color(0xFF38BDF8).withValues(alpha: alpha);
      canvas.drawLine(
        Offset(xBase, yStart),
        Offset(xBase - s * 0.03, yStart + length),
        dropPaint,
      );
    }
  }

  void _drawSnow(Canvas canvas, Offset c, double s) {
    final drift = math.sin(progress * math.pi * 2) * s * 0.025;
    _drawCloud(
      canvas,
      Offset(c.dx + drift, c.dy - s * 0.10),
      s * 0.66,
      const Color(0xFFE2E8F0),
    );

    final flakePaint = Paint()..color = const Color(0xFFE0F2FE);
    for (var i = 0; i < 4; i++) {
      final t = (progress * 1.5 + i * 0.25) % 1.0;
      final sway = math.sin(t * math.pi * 2 + i) * s * 0.03;
      final x = c.dx - s * 0.18 + (i * s * 0.12) + sway;
      final y = c.dy + s * 0.12 + t * s * 0.24;
      flakePaint.color = const Color(0xFFE0F2FE)
          .withValues(alpha: 1.0 - t * 0.7);
      canvas.drawCircle(Offset(x, y), (s * 0.032).clamp(1.4, 2.8), flakePaint);
    }
  }

  void _drawThunderstorm(Canvas canvas, Offset c, double s) {
    _drawCloud(
      canvas,
      Offset(c.dx, c.dy - s * 0.10),
      s * 0.68,
      const Color(0xFF94A3B8),
    );

    // Pulsing lightning bolt
    final flash = 0.6 + 0.4 * math.sin(progress * math.pi * 6).abs();
    final boltPaint = Paint()
      ..color = const Color(0xFFFACC15).withValues(alpha: flash)
      ..style = PaintingStyle.fill;

    final bolt = Path()
      ..moveTo(c.dx + s * 0.03, c.dy + s * 0.04)
      ..lineTo(c.dx - s * 0.08, c.dy + s * 0.20)
      ..lineTo(c.dx + s * 0.01, c.dy + s * 0.20)
      ..lineTo(c.dx - s * 0.05, c.dy + s * 0.36)
      ..lineTo(c.dx + s * 0.11, c.dy + s * 0.16)
      ..lineTo(c.dx + s * 0.02, c.dy + s * 0.16)
      ..close();

    canvas.drawPath(bolt, boltPaint);
  }

  @override
  bool shouldRepaint(covariant _WeatherIconPainter oldDelegate) {
    return oldDelegate.progress != progress ||
        oldDelegate.condition != condition ||
        oldDelegate.isDay != isDay;
  }
}
