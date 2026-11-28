# Graph Report - weather widget  (2026-11-28)

## Corpus Check
- Corpus is ~22,181 words - fits in a single context window. You may not need a graph.

## Summary
- 466 nodes · 754 edges · 25 communities (21 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- framer-motion / lucide-react / react
- main.dart / build / initialize
- AnimationController / glass_card.dart / HomeScreen
- Client / dart:async / dart:convert
- DateTime / double get / weather_models.dart
- camera-controls / liquid-glass-react / react-dom
- CustomPainter / animated_weather_icon.dart / animate
- int get / city_location.dart / admin1
- pubspec.yaml / dependencies / flutter
- IconData / CurrentWeather / telemetry_grid.dart
- CityLocation / WeatherData / hero_weather_card.dart
- home_widget_service.dart / androidWidgetName / appGroupId
- WeatherWidgetProvider.kt / WeatherWidgetProvider / .onUpdate
- Color / dart:ui / EdgeInsetsGeometry
- dart:math / DailyForecast / daily_forecast_list.dart
- WeatherCondition / ambient_background.dart / AmbientBackground
- WeatherIllustration.jsx / WeatherIllustration / WeatherOrb3D.jsx
- animated_weather_icon.dart / hourly_forecast_strip.dart / build
- _TopBar / _CityRow / DailyForecastList
- offline_error_view.dart / build / cityName
- analysis_options.yaml / include / linter
- page_dot_indicator.dart / build / count
- package:flutter_test/flutter_test.dart / package:weather_widget/models/city_location.dart / package:weather_widget/models/weather_models.dart
- WebGLBoundary / .constructor / .getDerivedStateFromError
- MainActivity.kt / MainActivity / FlutterActivity

## God Nodes (most connected - your core abstractions)
1. `AnimatedUiIcon()` - 23 edges
2. `react` - 22 edges
3. `App()` - 21 edges
4. `framer-motion` - 18 edges
5. `lucide-react` - 14 edges
6. `WidgetStudio()` - 11 edges
7. `formatTemp()` - 11 edges
8. `MainWeatherCard()` - 10 edges
9. `WeatherOrb3D()` - 9 edges
10. `mapWmoCondition()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `MainWeatherCard()` --calls--> `WeatherOrb3D()`  [EXTRACTED]
  web_app/src/components/MainWeatherCard.jsx → web_app/src/components/WeatherOrb3D.jsx
- `WidgetStudio()` --calls--> `WeatherOrb3D()`  [EXTRACTED]
  web_app/src/components/WidgetStudio.jsx → web_app/src/components/WeatherOrb3D.jsx
- `App()` --calls--> `AirQualityCard()`  [EXTRACTED]
  web_app/src/App.jsx → web_app/src/components/AirQualityCard.jsx
- `App()` --calls--> `AnimatedUiIcon()`  [EXTRACTED]
  web_app/src/App.jsx → web_app/src/components/AnimatedUiIcon.jsx
- `App()` --calls--> `HourlyForecast()`  [EXTRACTED]
  web_app/src/App.jsx → web_app/src/components/HourlyForecast.jsx

## Import Cycles
- None detected.

## Communities (25 total, 4 thin omitted)

### Community 0 - "framer-motion / lucide-react / react"
Cohesion: 0.13
Nodes (40): framer-motion, lucide-react, react, App(), AirQualityCard(), AnimatedNumber(), AnimatedUiIcon(), VARIANTS (+32 more)

### Community 1 - "main.dart / build / initialize"
Cohesion: 0.04
Nodes (30): build, initialize, main, WeatherWidgetApp, _bootstrap, build, _cities, cityCount (+22 more)

### Community 2 - "AnimationController / glass_card.dart / HomeScreen"
Cohesion: 0.05
Nodes (32): HomeScreen, _HomeScreenState, AnimatedWeatherIcon, _AnimatedWeatherIconState, build, city, CitySearchSheet, _CitySearchSheetState (+24 more)

### Community 3 - "Client / dart:async / dart:convert"
Cohesion: 0.05
Nodes (24): defaultFallbackCities, getCurrentGpsCity, LocationService, _resolveNearbyLabel, _weatherService, _isCelsiusKey, loadIsCelsius, loadPinnedCities (+16 more)

### Community 4 - "DateTime / double get / weather_models.dart"
Cohesion: 0.05
Nodes (32): celsiusToFahrenheit, condition, conditionLabel, copyWith, current, daily, date, feelsLikeC (+24 more)

### Community 5 - "camera-controls / liquid-glass-react / react-dom"
Cohesion: 0.08
Nodes (31): camera-controls, liquid-glass-react, react-dom, @react-three/fiber, @shadergradient/react, three, three-stdlib, vite (+23 more)

### Community 6 - "CustomPainter / animated_weather_icon.dart / animate"
Cohesion: 0.09
Nodes (21): animate, build, condition, _controller, createState, didUpdateWidget, dispose, _drawCloud (+13 more)

### Community 7 - "int get / city_location.dart / admin1"
Cohesion: 0.10
Nodes (16): admin1, chennaiFallback, country, decodeList, encodeList, fromGeocodingJson, fromJson, hashCode (+8 more)

### Community 8 - "pubspec.yaml / dependencies / flutter"
Cohesion: 0.10
Nodes (19): dependencies, flutter, geolocator, home_widget, http, shared_preferences, description, dev_dependencies (+11 more)

### Community 9 - "IconData / CurrentWeather / telemetry_grid.dart"
Cohesion: 0.17
Nodes (10): CurrentWeather, accentColor, build, current, icon, label, _MetricTile, subtitle (+2 more)

### Community 10 - "CityLocation / WeatherData / hero_weather_card.dart"
Cohesion: 0.17
Nodes (11): CityLocation, WeatherData, build, city, HeroWeatherCard, isCelsius, onTap, onToggleUnit (+3 more)

### Community 11 - "home_widget_service.dart / androidWidgetName / appGroupId"
Cohesion: 0.17
Nodes (8): androidWidgetName, appGroupId, _conditionEmoji, _formatTime, HomeWidgetService, initialize, iOSWidgetName, updateWidget

### Community 13 - "Color / dart:ui / EdgeInsetsGeometry"
Cohesion: 0.18
Nodes (7): backgroundColor, blurSigma, borderColor, borderRadius, build, child, padding

### Community 14 - "dart:math / DailyForecast / daily_forecast_list.dart"
Cohesion: 0.18
Nodes (9): DailyForecast, build, daily, dayLabel, endFraction, forecast, isCelsius, startFraction (+1 more)

### Community 15 - "WeatherCondition / ambient_background.dart / AmbientBackground"
Cohesion: 0.18
Nodes (8): WeatherCondition, AmbientBackground, build, child, condition, _glowColors, isDay, obsidianBase

### Community 16 - "WeatherIllustration.jsx / WeatherIllustration / WeatherOrb3D.jsx"
Cohesion: 0.27
Nodes (6): WeatherIllustration(), CHARACTER_THEME, OrbBoundary, OrbitingParticles(), WeatherCharacterMesh(), WeatherOrb3D()

### Community 17 - "animated_weather_icon.dart / hourly_forecast_strip.dart / build"
Cohesion: 0.22
Nodes (5): build, _formatHour, hourly, HourlyForecastStrip, isCelsius

### Community 18 - "_TopBar / _CityRow / DailyForecastList"
Cohesion: 0.25
Nodes (7): _TopBar, _CityRow, DailyForecastList, _DailyRow, _TempRangeBar, GlassCard, TelemetryGrid

### Community 19 - "offline_error_view.dart / build / cityName"
Cohesion: 0.25
Nodes (6): build, cityName, isOffline, message, OfflineErrorView, onRetry

### Community 20 - "analysis_options.yaml / include / linter"
Cohesion: 0.33
Nodes (5): include, linter, rules, prefer_const_constructors, prefer_const_literals_to_create_immutables

### Community 21 - "page_dot_indicator.dart / build / count"
Cohesion: 0.33
Nodes (4): build, count, currentIndex, PageDotIndicator

## Knowledge Gaps
- **198 isolated node(s):** `main`, `initialize`, `build`, `name`, `latitude` (+193 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 281 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `CityLocation` connect `CityLocation / WeatherData / hero_weather_card.dart` to `AnimationController / glass_card.dart / HomeScreen`, `int get / city_location.dart / admin1`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **What connects `main`, `initialize`, `build` to the rest of the system?**
  _198 weakly-connected nodes found - possible missing edges._
- **Should `framer-motion / lucide-react / react` be split into smaller, more focused modules?**
  _Cohesion score 0.13169398907103824 - nodes in this community are weakly interconnected._
- **Why does `WeatherCondition` connect `WeatherCondition / ambient_background.dart / AmbientBackground` to `DateTime / double get / weather_models.dart`, `CustomPainter / animated_weather_icon.dart / animate`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `main.dart / build / initialize` be split into smaller, more focused modules?**
  _Cohesion score 0.04343971631205674 - nodes in this community are weakly interconnected._
- **Why does `WeatherService` connect `Client / dart:async / dart:convert` to `main.dart / build / initialize`, `AnimationController / glass_card.dart / HomeScreen`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `AnimationController / glass_card.dart / HomeScreen` be split into smaller, more focused modules?**
  _Cohesion score 0.051515151515151514 - nodes in this community are weakly interconnected._