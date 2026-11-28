import 'package:flutter/material.dart';

import 'glass_card.dart';

/// Clean offline/error state with retry button.
class OfflineErrorView extends StatelessWidget {
  const OfflineErrorView({
    super.key,
    required this.cityName,
    required this.message,
    required this.isOffline,
    required this.onRetry,
  });

  final String cityName;
  final String message;
  final bool isOffline;
  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: GlassCard(
          padding: const EdgeInsets.all(24),
          borderRadius: 28,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Container(
                width: 60,
                height: 60,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color:
                      (isOffline
                              ? const Color(0xFF38BDF8)
                              : const Color(0xFFF59E0B))
                          .withValues(alpha: 0.14),
                ),
                child: Icon(
                  isOffline ? Icons.wifi_off_rounded : Icons.cloud_off_rounded,
                  size: 28,
                  color: isOffline
                      ? const Color(0xFF38BDF8)
                      : const Color(0xFFF59E0B),
                ),
              ),
              const SizedBox(height: 16),
              Text(
                'Unable to load $cityName',
                textAlign: TextAlign.center,
                style: const TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.w700,
                  color: Colors.white,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                message,
                textAlign: TextAlign.center,
                style: TextStyle(
                  fontSize: 13,
                  height: 1.45,
                  color: Colors.white.withValues(alpha: 0.68),
                ),
              ),
              const SizedBox(height: 20),
              FilledButton.icon(
                onPressed: onRetry,
                style: FilledButton.styleFrom(
                  backgroundColor: Colors.white.withValues(alpha: 0.16),
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(
                    horizontal: 20,
                    vertical: 12,
                  ),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(999),
                  ),
                ),
                icon: const Icon(Icons.refresh_rounded, size: 18),
                label: const Text('Try Again'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
