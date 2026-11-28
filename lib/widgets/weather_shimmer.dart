import 'package:flutter/material.dart';

import 'glass_card.dart';

/// Shimmer/skeleton loading state matching the mobile weather dashboard layout.
class WeatherShimmer extends StatefulWidget {
  const WeatherShimmer({super.key});

  @override
  State<WeatherShimmer> createState() => _WeatherShimmerState();
}

class _WeatherShimmerState extends State<WeatherShimmer>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1400),
    )..repeat();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controller,
      builder: (context, _) {
        final alpha =
            0.05 +
            0.07 * (0.5 + 0.5 * (1 - ((_controller.value * 2 - 1).abs())));

        Widget bar(double width, double height, {double radius = 12}) {
          return Container(
            width: width,
            height: height,
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(radius),
              color: Colors.white.withValues(alpha: alpha),
            ),
          );
        }

        return SingleChildScrollView(
          physics: const NeverScrollableScrollPhysics(),
          padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
          child: Column(
            children: [
              // Hero skeleton
              GlassCard(
                padding: const EdgeInsets.all(20),
                borderRadius: 28,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [bar(140, 24), bar(68, 28, radius: 999)],
                    ),
                    const SizedBox(height: 22),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        bar(120, 64, radius: 18),
                        bar(82, 82, radius: 41),
                      ],
                    ),
                    const SizedBox(height: 20),
                    bar(double.infinity, 40, radius: 16),
                  ],
                ),
              ),
              const SizedBox(height: 14),
              // 2x2 grid skeleton
              GridView.count(
                crossAxisCount: 2,
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                mainAxisSpacing: 12,
                crossAxisSpacing: 12,
                childAspectRatio: 1.75,
                children: List.generate(
                  4,
                  (_) => GlassCard(
                    borderRadius: 20,
                    padding: const EdgeInsets.all(14),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [bar(70, 12), bar(88, 22), bar(60, 10)],
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 14),
              // Hourly strip skeleton
              GlassCard(
                borderRadius: 24,
                padding: const EdgeInsets.all(16),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    bar(110, 12),
                    const SizedBox(height: 14),
                    SizedBox(
                      height: 98,
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: List.generate(
                          4,
                          (_) => bar(64, 96, radius: 18),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 14),
              // 7-day skeleton
              GlassCard(
                borderRadius: 24,
                padding: const EdgeInsets.all(16),
                child: Column(
                  children: List.generate(
                    5,
                    (i) => Padding(
                      padding: EdgeInsets.only(bottom: i == 4 ? 0 : 12),
                      child: bar(double.infinity, 26, radius: 10),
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
