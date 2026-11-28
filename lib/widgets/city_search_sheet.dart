import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../models/city_location.dart';
import '../services/storage_service.dart';
import '../services/weather_service.dart';
import 'glass_card.dart';

/// Modal bottom sheet for searching global cities via Open-Meteo Geocoding
/// and pinning up to 5 favorite cities.
class CitySearchSheet extends StatefulWidget {
  const CitySearchSheet({
    super.key,
    required this.weatherService,
    required this.pinnedCities,
    required this.onSelectCity,
    required this.onPinCity,
    required this.onRemoveCity,
  });

  final WeatherService weatherService;
  final List<CityLocation> pinnedCities;
  final ValueChanged<CityLocation> onSelectCity;
  final ValueChanged<CityLocation> onPinCity;
  final ValueChanged<CityLocation> onRemoveCity;

  @override
  State<CitySearchSheet> createState() => _CitySearchSheetState();
}

class _CitySearchSheetState extends State<CitySearchSheet> {
  final TextEditingController _controller = TextEditingController();
  Timer? _debounce;
  List<CityLocation> _results = const [];
  bool _isSearching = false;
  String? _error;

  @override
  void dispose() {
    _debounce?.cancel();
    _controller.dispose();
    super.dispose();
  }

  void _onQueryChanged(String value) {
    _debounce?.cancel();
    final trimmed = value.trim();
    if (trimmed.length < 2) {
      setState(() {
        _results = const [];
        _isSearching = false;
        _error = null;
      });
      return;
    }

    _debounce = Timer(const Duration(milliseconds: 350), () async {
      setState(() {
        _isSearching = true;
        _error = null;
      });
      try {
        final cities = await widget.weatherService.searchCities(trimmed);
        if (!mounted) return;
        setState(() {
          _results = cities;
          _isSearching = false;
        });
      } on WeatherServiceException catch (e) {
        if (!mounted) return;
        setState(() {
          _error = e.message;
          _isSearching = false;
        });
      }
    });
  }

  bool _isPinned(CityLocation city) =>
      widget.pinnedCities.any((c) => c.id == city.id);

  @override
  Widget build(BuildContext context) {
    final bottomInset = MediaQuery.of(context).viewInsets.bottom;
    final atLimit =
        widget.pinnedCities.length >= StorageService.maxPinnedCities;

    return Padding(
      padding: EdgeInsets.only(bottom: bottomInset),
      child: Container(
        constraints: BoxConstraints(
          maxHeight: MediaQuery.of(context).size.height * 0.82,
        ),
        decoration: const BoxDecoration(
          color: Color(0xFF111827),
          borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const SizedBox(height: 10),
            Container(
              width: 40,
              height: 4,
              decoration: BoxDecoration(
                color: Colors.white.withValues(alpha: 0.22),
                borderRadius: BorderRadius.circular(999),
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 16, 20, 12),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  const Text(
                    'Manage Cities',
                    style: TextStyle(
                      fontSize: 20,
                      fontWeight: FontWeight.w700,
                      color: Colors.white,
                    ),
                  ),
                  Text(
                    '${widget.pinnedCities.length}/${StorageService.maxPinnedCities} pinned',
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w600,
                      color: Colors.white.withValues(alpha: 0.55),
                    ),
                  ),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20),
              child: TextField(
                controller: _controller,
                onChanged: _onQueryChanged,
                style: const TextStyle(color: Colors.white),
                decoration: InputDecoration(
                  hintText: 'Search city (e.g. Tokyo, London, Chennai)...',
                  hintStyle: TextStyle(
                    color: Colors.white.withValues(alpha: 0.42),
                    fontSize: 14,
                  ),
                  prefixIcon: Icon(
                    Icons.search_rounded,
                    color: Colors.white.withValues(alpha: 0.6),
                  ),
                  suffixIcon: _controller.text.isNotEmpty
                      ? IconButton(
                          icon: const Icon(Icons.close_rounded, size: 18),
                          color: Colors.white.withValues(alpha: 0.6),
                          onPressed: () {
                            _controller.clear();
                            _onQueryChanged('');
                          },
                        )
                      : null,
                  filled: true,
                  fillColor: Colors.white.withValues(alpha: 0.06),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(18),
                    borderSide: BorderSide(
                      color: Colors.white.withValues(alpha: 0.12),
                    ),
                  ),
                  enabledBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(18),
                    borderSide: BorderSide(
                      color: Colors.white.withValues(alpha: 0.12),
                    ),
                  ),
                  focusedBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(18),
                    borderSide: const BorderSide(color: Color(0xFF38BDF8)),
                  ),
                ),
              ),
            ),
            const SizedBox(height: 12),
            Flexible(
              child: ListView(
                shrinkWrap: true,
                padding: const EdgeInsets.fromLTRB(20, 0, 20, 24),
                children: [
                  if (_isSearching)
                    const Padding(
                      padding: EdgeInsets.symmetric(vertical: 20),
                      child: Center(
                        child: CircularProgressIndicator(strokeWidth: 2),
                      ),
                    )
                  else if (_error != null)
                    Padding(
                      padding: const EdgeInsets.symmetric(vertical: 16),
                      child: Text(
                        _error!,
                        style: const TextStyle(color: Color(0xFFFBBF24)),
                      ),
                    )
                  else if (_results.isNotEmpty) ...[
                    _sectionHeader('SEARCH RESULTS'),
                    const SizedBox(height: 8),
                    for (final city in _results)
                      _CityRow(
                        city: city,
                        trailing: _isPinned(city)
                            ? const Icon(
                                Icons.check_circle_rounded,
                                color: Color(0xFF34D399),
                                size: 20,
                              )
                            : IconButton(
                                tooltip: atLimit
                                    ? 'Max ${StorageService.maxPinnedCities} cities'
                                    : 'Pin city',
                                icon: Icon(
                                  Icons.add_circle_outline_rounded,
                                  color: atLimit
                                      ? Colors.white.withValues(alpha: 0.25)
                                      : const Color(0xFF38BDF8),
                                ),
                                onPressed: atLimit
                                    ? null
                                    : () {
                                        HapticFeedback.lightImpact();
                                        widget.onPinCity(city);
                                        Navigator.of(context).pop();
                                      },
                              ),
                        onTap: () {
                          HapticFeedback.lightImpact();
                          if (!atLimit && !_isPinned(city)) {
                            widget.onPinCity(city);
                          }
                          widget.onSelectCity(city);
                          Navigator.of(context).pop();
                        },
                      ),
                    const SizedBox(height: 16),
                  ],
                  _sectionHeader('PINNED CITIES'),
                  const SizedBox(height: 8),
                  for (final city in widget.pinnedCities)
                    _CityRow(
                      city: city,
                      trailing: widget.pinnedCities.length > 1
                          ? IconButton(
                              icon: Icon(
                                Icons.delete_outline_rounded,
                                size: 20,
                                color: Colors.white.withValues(alpha: 0.55),
                              ),
                              onPressed: () {
                                HapticFeedback.lightImpact();
                                widget.onRemoveCity(city);
                                setState(() {});
                              },
                            )
                          : null,
                      onTap: () {
                        HapticFeedback.lightImpact();
                        widget.onSelectCity(city);
                        Navigator.of(context).pop();
                      },
                    ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _sectionHeader(String text) {
    return Text(
      text,
      style: TextStyle(
        fontSize: 11,
        fontWeight: FontWeight.w700,
        letterSpacing: 0.8,
        color: Colors.white.withValues(alpha: 0.5),
      ),
    );
  }
}

class _CityRow extends StatelessWidget {
  const _CityRow({required this.city, required this.onTap, this.trailing});

  final CityLocation city;
  final VoidCallback onTap;
  final Widget? trailing;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: GestureDetector(
        onTap: onTap,
        child: GlassCard(
          borderRadius: 16,
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
          child: Row(
            children: [
              Icon(
                city.isCurrentLocation
                    ? Icons.near_me_rounded
                    : Icons.location_city_rounded,
                size: 18,
                color: city.isCurrentLocation
                    ? const Color(0xFF38BDF8)
                    : Colors.white.withValues(alpha: 0.7),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      city.name,
                      style: const TextStyle(
                        fontSize: 15,
                        fontWeight: FontWeight.w600,
                        color: Colors.white,
                      ),
                    ),
                    if (city.displaySubtitle.isNotEmpty)
                      Text(
                        city.displaySubtitle,
                        style: TextStyle(
                          fontSize: 12,
                          color: Colors.white.withValues(alpha: 0.55),
                        ),
                      ),
                  ],
                ),
              ),
              if (trailing != null) trailing!,
            ],
          ),
        ),
      ),
    );
  }
}
