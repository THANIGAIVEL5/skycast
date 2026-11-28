import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../models/city_location.dart';
import '../models/weather_models.dart';
import '../services/home_widget_service.dart';
import '../services/location_service.dart';
import '../services/storage_service.dart';
import '../services/weather_service.dart';
import '../widgets/ambient_background.dart';
import '../widgets/city_search_sheet.dart';
import '../widgets/daily_forecast_list.dart';
import '../widgets/hero_weather_card.dart';
import '../widgets/hourly_forecast_strip.dart';
import '../widgets/offline_error_view.dart';
import '../widgets/page_dot_indicator.dart';
import '../widgets/telemetry_grid.dart';
import '../widgets/weather_shimmer.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final WeatherService _weatherService = WeatherService();
  final LocationService _locationService = LocationService();
  final StorageService _storageService = StorageService();
  final PageController _pageController = PageController();

  List<CityLocation> _cities = const [];
  final Map<String, WeatherData> _weatherCache = {};
  final Map<String, WeatherServiceException> _errors = {};
  final Set<String> _loadingIds = {};

  int _currentPage = 0;
  bool _isCelsius = true;
  bool _initializing = true;

  @override
  void initState() {
    super.initState();
    _bootstrap();
  }

  @override
  void dispose() {
    _pageController.dispose();
    super.dispose();
  }

  Future<void> _bootstrap() async {
    final savedUnit = await _storageService.loadIsCelsius();
    final savedCities = await _storageService.loadPinnedCities();
    final gpsCity = await _locationService.getCurrentGpsCity();

    final merged = <CityLocation>[];
    if (gpsCity != null) {
      merged.add(gpsCity);
    }
    for (final city in savedCities) {
      if (!merged.any((c) => c.id == city.id)) {
        merged.add(city);
      }
    }
    if (merged.isEmpty) {
      merged.addAll(_locationService.defaultFallbackCities());
    }

    final initialCities = merged.take(StorageService.maxPinnedCities).toList();

    if (!mounted) return;
    setState(() {
      _isCelsius = savedUnit;
      _cities = initialCities;
      _initializing = false;
    });

    await _storageService.savePinnedCities(initialCities);
    if (initialCities.isNotEmpty) {
      await _loadWeatherForCity(initialCities.first, syncWidget: true);
      // Preload second city quietly for snappy swipe
      if (initialCities.length > 1) {
        _loadWeatherForCity(initialCities[1]);
      }
    }
  }

  Future<void> _loadWeatherForCity(
    CityLocation city, {
    bool forceRefresh = false,
    bool syncWidget = false,
  }) async {
    if (!forceRefresh && _weatherCache.containsKey(city.id)) {
      if (syncWidget) {
        await HomeWidgetService.updateWidget(
          city: city,
          weather: _weatherCache[city.id]!,
          isCelsius: _isCelsius,
        );
      }
      return;
    }

    setState(() {
      _loadingIds.add(city.id);
      _errors.remove(city.id);
    });

    try {
      final data = await _weatherService.fetchWeather(city);
      if (!mounted) return;
      setState(() {
        _weatherCache[city.id] = data;
        _loadingIds.remove(city.id);
      });
      if (syncWidget ||
          (_cities.isNotEmpty && _cities[_currentPage].id == city.id)) {
        await HomeWidgetService.updateWidget(
          city: city,
          weather: data,
          isCelsius: _isCelsius,
        );
      }
    } on WeatherServiceException catch (e) {
      if (!mounted) return;
      setState(() {
        _errors[city.id] = e;
        _loadingIds.remove(city.id);
      });
    }
  }

  Future<void> _toggleUnit() async {
    final next = !_isCelsius;
    setState(() => _isCelsius = next);
    await _storageService.saveIsCelsius(next);

    if (_cities.isNotEmpty) {
      final activeCity = _cities[_currentPage];
      final activeWeather = _weatherCache[activeCity.id];
      if (activeWeather != null) {
        await HomeWidgetService.updateWidget(
          city: activeCity,
          weather: activeWeather,
          isCelsius: next,
        );
      }
    }
  }

  void _openCitySearch() {
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => CitySearchSheet(
        weatherService: _weatherService,
        pinnedCities: _cities,
        onSelectCity: _jumpToOrPinCity,
        onPinCity: _pinCity,
        onRemoveCity: _removeCity,
      ),
    );
  }

  Future<void> _pinCity(CityLocation city) async {
    if (_cities.any((c) => c.id == city.id)) return;
    if (_cities.length >= StorageService.maxPinnedCities) return;

    final updated = [..._cities, city];
    setState(() => _cities = updated);
    await _storageService.savePinnedCities(updated);
    await _loadWeatherForCity(city);

    final newIndex = updated.length - 1;
    if (_pageController.hasClients) {
      _pageController.animateToPage(
        newIndex,
        duration: const Duration(milliseconds: 350),
        curve: Curves.easeOutCubic,
      );
    }
  }

  Future<void> _jumpToOrPinCity(CityLocation city) async {
    final existingIdx = _cities.indexWhere((c) => c.id == city.id);
    if (existingIdx != -1) {
      if (_pageController.hasClients) {
        _pageController.animateToPage(
          existingIdx,
          duration: const Duration(milliseconds: 350),
          curve: Curves.easeOutCubic,
        );
      }
      return;
    }
    await _pinCity(city);
  }

  Future<void> _removeCity(CityLocation city) async {
    if (_cities.length <= 1) return;
    final updated = _cities.where((c) => c.id != city.id).toList();
    final clampedPage = _currentPage.clamp(0, updated.length - 1);
    setState(() {
      _cities = updated;
      _currentPage = clampedPage;
    });
    await _storageService.savePinnedCities(updated);
    if (_pageController.hasClients) {
      _pageController.jumpToPage(clampedPage);
    }
  }

  @override
  Widget build(BuildContext context) {
    final activeCity = _cities.isNotEmpty ? _cities[_currentPage] : null;
    final activeWeather = activeCity != null
        ? _weatherCache[activeCity.id]
        : null;

    final bgCondition =
        activeWeather?.current.condition ?? WeatherCondition.clear;
    final bgIsDay = activeWeather?.current.isDay ?? true;

    return Scaffold(
      backgroundColor: AmbientBackground.obsidianBase,
      body: AmbientBackground(
        condition: bgCondition,
        isDay: bgIsDay,
        child: SafeArea(
          child: Column(
            children: [
              _TopBar(
                cityCount: _cities.length,
                currentIndex: _currentPage,
                onSearchTap: _openCitySearch,
                onRefreshTap: activeCity == null
                    ? null
                    : () {
                        HapticFeedback.lightImpact();
                        _loadWeatherForCity(
                          activeCity,
                          forceRefresh: true,
                          syncWidget: true,
                        );
                      },
              ),
              Expanded(
                child: _initializing
                    ? const WeatherShimmer()
                    : PageView.builder(
                        controller: _pageController,
                        itemCount: _cities.length,
                        onPageChanged: (index) {
                          HapticFeedback.lightImpact();
                          setState(() => _currentPage = index);
                          _loadWeatherForCity(_cities[index], syncWidget: true);
                        },
                        itemBuilder: (context, index) {
                          final city = _cities[index];
                          final weather = _weatherCache[city.id];
                          final error = _errors[city.id];
                          final isLoading = _loadingIds.contains(city.id);

                          if (weather == null && isLoading) {
                            return const WeatherShimmer();
                          }

                          if (weather == null && error != null) {
                            return OfflineErrorView(
                              cityName: city.name,
                              message: error.message,
                              isOffline: error.isOffline,
                              onRetry: () => _loadWeatherForCity(
                                city,
                                forceRefresh: true,
                                syncWidget: true,
                              ),
                            );
                          }

                          if (weather == null) {
                            return const WeatherShimmer();
                          }

                          return RefreshIndicator(
                            color: Colors.white,
                            backgroundColor: const Color(0xFF1E293B),
                            onRefresh: () => _loadWeatherForCity(
                              city,
                              forceRefresh: true,
                              syncWidget: true,
                            ),
                            child: SingleChildScrollView(
                              physics: const AlwaysScrollableScrollPhysics(),
                              padding: const EdgeInsets.fromLTRB(16, 4, 16, 28),
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.stretch,
                                children: [
                                  HeroWeatherCard(
                                    city: city,
                                    weather: weather,
                                    isCelsius: _isCelsius,
                                    onToggleUnit: _toggleUnit,
                                  ),
                                  const SizedBox(height: 14),
                                  TelemetryGrid(current: weather.current),
                                  const SizedBox(height: 14),
                                  HourlyForecastStrip(
                                    hourly: weather.hourly,
                                    isCelsius: _isCelsius,
                                  ),
                                  const SizedBox(height: 14),
                                  DailyForecastList(
                                    daily: weather.daily,
                                    isCelsius: _isCelsius,
                                  ),
                                  const SizedBox(height: 12),
                                  Center(
                                    child: Text(
                                      'Powered by Open-Meteo • Pull to refresh',
                                      style: TextStyle(
                                        fontSize: 11,
                                        color: Colors.white.withValues(
                                          alpha: 0.35,
                                        ),
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          );
                        },
                      ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _TopBar extends StatelessWidget {
  const _TopBar({
    required this.cityCount,
    required this.currentIndex,
    required this.onSearchTap,
    required this.onRefreshTap,
  });

  final int cityCount;
  final int currentIndex;
  final VoidCallback onSearchTap;
  final VoidCallback? onRefreshTap;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
      child: Row(
        children: [
          IconButton(
            tooltip: 'Search & pin cities',
            onPressed: onSearchTap,
            style: IconButton.styleFrom(
              backgroundColor: Colors.white.withValues(alpha: 0.08),
              foregroundColor: Colors.white,
            ),
            icon: const Icon(Icons.add_location_alt_outlined, size: 20),
          ),
          Expanded(
            child: Center(
              child: PageDotIndicator(
                count: cityCount,
                currentIndex: currentIndex,
              ),
            ),
          ),
          IconButton(
            tooltip: 'Refresh weather',
            onPressed: onRefreshTap,
            style: IconButton.styleFrom(
              backgroundColor: Colors.white.withValues(alpha: 0.08),
              foregroundColor: Colors.white,
            ),
            icon: const Icon(Icons.refresh_rounded, size: 20),
          ),
        ],
      ),
    );
  }
}
