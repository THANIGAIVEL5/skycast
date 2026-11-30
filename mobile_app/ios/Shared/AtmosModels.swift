import Foundation
import SwiftUI

// MARK: - Saved City

struct SavedCity: Codable, Identifiable, Equatable {
    var id: String { "\(name)_\(latitude)_\(longitude)" }
    let name: String
    let country: String
    let latitude: Double
    let longitude: Double

    static let defaults: [SavedCity] = [
        SavedCity(name: "Chennai",   country: "India",   latitude: 13.0827, longitude: 80.2707),
        SavedCity(name: "New Delhi", country: "India",   latitude: 28.6139, longitude: 77.2090),
        SavedCity(name: "Reykjavik", country: "Iceland", latitude: 64.1466, longitude: -21.9426)
    ]
}

// MARK: - Forecast Models

struct HourlyForecastItem: Codable, Identifiable, Equatable {
    let id: Int
    let label: String
    let tempC: Double
    let weatherCode: Int
    let isDay: Bool
}

struct DailyForecastItem: Codable, Identifiable, Equatable {
    let id: Int
    let dayLabel: String
    let highC: Double
    let lowC: Double
    let weatherCode: Int
    let precipProb: Int
}

struct AirQualityData: Codable, Equatable {
    let usAqi: Int
    let pm25: Double
    let pm10: Double

    var label: String {
        switch usAqi {
        case 0...50:   return "Good"
        case 51...100: return "Moderate"
        case 101...150: return "Sensitive"
        case 151...200: return "Unhealthy"
        default:        return "Hazardous"
        }
    }
}

// MARK: - Weather Data

struct AtmosWeatherData: Codable, Equatable {
    let cityName: String
    let latitude: Double
    let longitude: Double
    let tempC: Double
    let feelsLikeC: Double
    let highC: Double
    let lowC: Double
    let weatherCode: Int
    let isDay: Bool
    let humidity: Int
    let windKmh: Double
    let uvIndex: Double
    let sunrise: String
    let sunset: String
    let hourly: [HourlyForecastItem]
    let daily: [DailyForecastItem]
    let airQuality: AirQualityData?
    let updatedAt: Date

    var conditionLabel: String { AtmosWeatherAPI.wmoLabel(weatherCode, isDay: isDay) }
    var category: String       { AtmosWeatherAPI.category(for: weatherCode, isDay: isDay) }
    var sfSymbolName: String   { AtmosWeatherAPI.sfSymbol(for: weatherCode, isDay: isDay) }

    func formattedTemp(_ tempCelsius: Double, useFahrenheit: Bool) -> Int {
        let val = useFahrenheit ? (tempCelsius * 9.0 / 5.0 + 32.0) : tempCelsius
        return Int(val.rounded())
    }

    static let sample = AtmosWeatherData(
        cityName: "Chennai", latitude: 13.0827, longitude: 80.2707,
        tempC: 28, feelsLikeC: 30, highC: 31, lowC: 24,
        weatherCode: 1, isDay: true, humidity: 65, windKmh: 14, uvIndex: 6.2,
        sunrise: "6:14 AM", sunset: "5:42 PM",
        hourly: [
            HourlyForecastItem(id: 0, label: "Now", tempC: 28, weatherCode: 1, isDay: true),
            HourlyForecastItem(id: 1, label: "1p",  tempC: 29, weatherCode: 0, isDay: true),
            HourlyForecastItem(id: 2, label: "2p",  tempC: 30, weatherCode: 0, isDay: true),
            HourlyForecastItem(id: 3, label: "3p",  tempC: 30, weatherCode: 2, isDay: true),
            HourlyForecastItem(id: 4, label: "4p",  tempC: 29, weatherCode: 2, isDay: true),
            HourlyForecastItem(id: 5, label: "5p",  tempC: 28, weatherCode: 1, isDay: true)
        ],
        daily: [
            DailyForecastItem(id: 0, dayLabel: "Today", highC: 31, lowC: 24, weatherCode: 1,  precipProb: 10),
            DailyForecastItem(id: 1, dayLabel: "Mon",   highC: 32, lowC: 25, weatherCode: 0,  precipProb: 5),
            DailyForecastItem(id: 2, dayLabel: "Tue",   highC: 30, lowC: 24, weatherCode: 3,  precipProb: 30),
            DailyForecastItem(id: 3, dayLabel: "Wed",   highC: 29, lowC: 23, weatherCode: 61, precipProb: 70),
            DailyForecastItem(id: 4, dayLabel: "Thu",   highC: 30, lowC: 24, weatherCode: 2,  precipProb: 20)
        ],
        airQuality: AirQualityData(usAqi: 42, pm25: 10.4, pm10: 21.8),
        updatedAt: Date()
    )
}

// MARK: - Theme

enum AtmosTheme: String, CaseIterable, Codable {
    case midnight = "Midnight"
    case ocean    = "Ocean"
    case aurora   = "Aurora"
    case desert   = "Desert"
    case rose     = "Rose"

    var gradientColors: [Color] {
        gradientColors(for: .dark)
    }

    func gradientColors(for scheme: ColorScheme) -> [Color] {
        if scheme == .light {
            switch self {
            case .midnight: return [Color(red: 0.76, green: 0.85, blue: 0.98), Color(red: 0.91, green: 0.94, blue: 1.00)]
            case .ocean:    return [Color(red: 0.68, green: 0.89, blue: 0.98), Color(red: 0.88, green: 0.97, blue: 1.00)]
            case .aurora:   return [Color(red: 0.72, green: 0.94, blue: 0.88), Color(red: 0.88, green: 0.93, blue: 0.99)]
            case .desert:   return [Color(red: 0.98, green: 0.86, blue: 0.74), Color(red: 1.00, green: 0.95, blue: 0.89)]
            case .rose:     return [Color(red: 0.98, green: 0.82, blue: 0.88), Color(red: 1.00, green: 0.93, blue: 0.96)]
            }
        }
        switch self {
        case .midnight: return [Color(red: 0.08, green: 0.11, blue: 0.22), Color(red: 0.03, green: 0.05, blue: 0.12)]
        case .ocean:    return [Color(red: 0.04, green: 0.22, blue: 0.40), Color(red: 0.01, green: 0.09, blue: 0.20)]
        case .aurora:   return [Color(red: 0.04, green: 0.26, blue: 0.22), Color(red: 0.08, green: 0.04, blue: 0.20)]
        case .desert:   return [Color(red: 0.30, green: 0.14, blue: 0.04), Color(red: 0.12, green: 0.06, blue: 0.02)]
        case .rose:     return [Color(red: 0.28, green: 0.07, blue: 0.16), Color(red: 0.10, green: 0.03, blue: 0.08)]
        }
    }

    var accentColor: Color {
        accentColor(for: .dark)
    }

    func accentColor(for scheme: ColorScheme) -> Color {
        if scheme == .light {
            switch self {
            case .midnight: return Color(red: 0.16, green: 0.42, blue: 0.85)
            case .ocean:    return Color(red: 0.04, green: 0.52, blue: 0.76)
            case .aurora:   return Color(red: 0.05, green: 0.58, blue: 0.44)
            case .desert:   return Color(red: 0.80, green: 0.40, blue: 0.06)
            case .rose:     return Color(red: 0.82, green: 0.18, blue: 0.44)
            }
        }
        switch self {
        case .midnight: return Color(red: 0.49, green: 0.74, blue: 1.0)
        case .ocean:    return Color(red: 0.30, green: 0.85, blue: 0.95)
        case .aurora:   return Color(red: 0.30, green: 0.95, blue: 0.70)
        case .desert:   return Color(red: 1.0,  green: 0.68, blue: 0.25)
        case .rose:     return Color(red: 1.0,  green: 0.45, blue: 0.65)
        }
    }
}

// MARK: - Appearance Mode

enum AppearanceMode: String, CaseIterable, Identifiable, Codable {
    case system = "system"
    case light  = "light"
    case dark   = "dark"

    var id: String { rawValue }

    var label: String {
        switch self {
        case .system: return "Follow System"
        case .light:  return "Light Mode"
        case .dark:   return "Dark Mode"
        }
    }

    var icon: String {
        switch self {
        case .system: return "circle.lefthalf.filled"
        case .light:  return "sun.max.fill"
        case .dark:   return "moon.fill"
        }
    }

    var colorScheme: ColorScheme? {
        switch self {
        case .system: return nil
        case .light:  return .light
        case .dark:   return .dark
        }
    }
}

// MARK: - Shared Store

enum AtmosSharedStore {
    static let appGroupId = "group.com.atmosphere.weather"

    private static let weatherKey = "atmos_cached_weather_v1"
    private static let cityKey    = "atmos_selected_city_v1"
    private static let citiesKey  = "atmos_saved_cities_v1"
    private static let unitKey    = "atmos_use_fahrenheit_v1"
    private static let themeKey   = "atmos_accent_theme_v1"
    private static let appearKey  = "atmos_appearance_mode_v1"

    private static var defaults: UserDefaults {
        UserDefaults(suiteName: appGroupId) ?? .standard
    }

    static var useFahrenheit: Bool {
        get { defaults.bool(forKey: unitKey) }
        set { defaults.set(newValue, forKey: unitKey) }
    }

    static var accentThemeRaw: String {
        get { defaults.string(forKey: themeKey) ?? AtmosTheme.midnight.rawValue }
        set { defaults.set(newValue, forKey: themeKey) }
    }

    static var appearanceModeRaw: String {
        get { defaults.string(forKey: appearKey) ?? AppearanceMode.system.rawValue }
        set { defaults.set(newValue, forKey: appearKey) }
    }

    static func saveSelectedCity(_ city: SavedCity) {
        if let data = try? JSONEncoder().encode(city) { defaults.set(data, forKey: cityKey) }
    }

    static func loadSelectedCity() -> SavedCity {
        if let data = defaults.data(forKey: cityKey),
           let city = try? JSONDecoder().decode(SavedCity.self, from: data) { return city }
        return SavedCity.defaults[0]
    }

    static func saveCities(_ cities: [SavedCity]) {
        if let data = try? JSONEncoder().encode(cities) { defaults.set(data, forKey: citiesKey) }
    }

    static func loadCities() -> [SavedCity] {
        if let data = defaults.data(forKey: citiesKey),
           let cities = try? JSONDecoder().decode([SavedCity].self, from: data),
           !cities.isEmpty { return cities }
        return SavedCity.defaults
    }

    static func saveWeather(_ weather: AtmosWeatherData) {
        if let data = try? JSONEncoder().encode(weather) { defaults.set(data, forKey: weatherKey) }
    }

    static func loadWeather() -> AtmosWeatherData? {
        guard let data = defaults.data(forKey: weatherKey) else { return nil }
        return try? JSONDecoder().decode(AtmosWeatherData.self, from: data)
    }
}

// MARK: - Weather API

enum AtmosWeatherAPI {
    static func fetchWeather(for city: SavedCity) async throws -> AtmosWeatherData {
        let forecastURL = URL(string:
            "https://api.open-meteo.com/v1/forecast?latitude=\(city.latitude)&longitude=\(city.longitude)" +
            "&current=temperature_2m,apparent_temperature,weather_code,is_day,relative_humidity_2m,wind_speed_10m" +
            "&hourly=temperature_2m,weather_code,is_day" +
            "&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max" +
            "&timezone=auto&forecast_days=7")!
        let aqiURL = URL(string:
            "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=\(city.latitude)&longitude=\(city.longitude)&current=us_aqi,pm2_5,pm10")!

        async let forecastFetch = URLSession.shared.data(from: forecastURL)
        async let aqiFetch: (Data, URLResponse)? = try? await URLSession.shared.data(from: aqiURL)

        let (data, _) = try await forecastFetch
        guard let json    = try JSONSerialization.jsonObject(with: data) as? [String: Any],
              let cur     = json["current"]  as? [String: Any],
              let hourly  = json["hourly"]   as? [String: Any],
              let daily   = json["daily"]    as? [String: Any] else {
            throw URLError(.cannotParseResponse)
        }

        let tempC     = cur["temperature_2m"]    as? Double ?? 28
        let feelsLike = cur["apparent_temperature"] as? Double ?? tempC
        let code      = cur["weather_code"]      as? Int    ?? 0
        let isDay     = (cur["is_day"]           as? Int    ?? 1) == 1
        let humidity  = cur["relative_humidity_2m"] as? Int ?? 65
        let windKmh   = cur["wind_speed_10m"]    as? Double ?? 12

        let highs      = daily["temperature_2m_max"]             as? [Double] ?? [tempC + 2]
        let lows       = daily["temperature_2m_min"]             as? [Double] ?? [tempC - 4]
        let sunrises   = daily["sunrise"]                        as? [String] ?? []
        let sunsets    = daily["sunset"]                         as? [String] ?? []
        let uvList     = daily["uv_index_max"]                   as? [Double] ?? [5.0]
        let dailyCodes = daily["weather_code"]                   as? [Int]    ?? []
        let dailyTimes = daily["time"]                           as? [String] ?? []
        let dailyPrec  = daily["precipitation_probability_max"]  as? [Int]    ?? []

        let hTimes = hourly["time"]          as? [String] ?? []
        let hTemps = hourly["temperature_2m"] as? [Double] ?? []
        let hCodes = hourly["weather_code"]  as? [Int]    ?? []
        let hIsDay = hourly["is_day"]        as? [Int]    ?? []

        let curPrefix = String((cur["time"] as? String ?? "").prefix(13))
        let startIdx  = hTimes.firstIndex(where: { $0.hasPrefix(curPrefix) }) ?? 0

        var hourlyItems: [HourlyForecastItem] = []
        for i in 0..<12 {
            let idx = startIdx + i
            guard idx < hTemps.count else { break }
            hourlyItems.append(HourlyForecastItem(
                id: i, label: i == 0 ? "Now" : formatHour(hTimes[idx]),
                tempC: hTemps[idx],
                weatherCode: idx < hCodes.count ? hCodes[idx] : code,
                isDay: idx < hIsDay.count ? (hIsDay[idx] == 1) : isDay
            ))
        }

        var dailyItems: [DailyForecastItem] = []
        for i in 0..<min(7, dailyTimes.count) {
            dailyItems.append(DailyForecastItem(
                id: i, dayLabel: i == 0 ? "Today" : formatDay(dailyTimes[i]),
                highC: i < highs.count ? highs[i] : tempC,
                lowC:  i < lows.count  ? lows[i]  : tempC - 4,
                weatherCode: i < dailyCodes.count ? dailyCodes[i] : code,
                precipProb:  i < dailyPrec.count  ? dailyPrec[i]  : 0
            ))
        }

        var airQuality: AirQualityData?
        if let (aqiData, _) = await aqiFetch,
           let aqiJson = try? JSONSerialization.jsonObject(with: aqiData) as? [String: Any],
           let aqiCur  = aqiJson["current"] as? [String: Any] {
            airQuality = AirQualityData(
                usAqi: aqiCur["us_aqi"] as? Int    ?? 0,
                pm25:  aqiCur["pm2_5"]  as? Double ?? 0,
                pm10:  aqiCur["pm10"]   as? Double ?? 0
            )
        }

        return AtmosWeatherData(
            cityName: city.name, latitude: city.latitude, longitude: city.longitude,
            tempC: tempC, feelsLikeC: feelsLike,
            highC: highs.first ?? tempC, lowC: lows.first ?? tempC - 4,
            weatherCode: code, isDay: isDay,
            humidity: humidity, windKmh: windKmh, uvIndex: uvList.first ?? 0,
            sunrise: formatTime(sunrises.first ?? ""),
            sunset:  formatTime(sunsets.first  ?? ""),
            hourly: hourlyItems, daily: dailyItems,
            airQuality: airQuality, updatedAt: Date()
        )
    }

    static func searchCities(query: String) async throws -> [SavedCity] {
        let trimmed = query.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty,
              let encoded = trimmed.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed),
              let url = URL(string: "https://geocoding-api.open-meteo.com/v1/search?name=\(encoded)&count=8&language=en&format=json")
        else { return [] }
        let (data, _) = try await URLSession.shared.data(from: url)
        guard let json    = try JSONSerialization.jsonObject(with: data) as? [String: Any],
              let results = json["results"] as? [[String: Any]] else { return [] }
        return results.compactMap { item in
            guard let name = item["name"] as? String,
                  let lat  = item["latitude"]  as? Double,
                  let lon  = item["longitude"] as? Double else { return nil }
            return SavedCity(name: name, country: item["country"] as? String ?? "", latitude: lat, longitude: lon)
        }
    }

    static func charAssetName(category: String, frameIndex: Int) -> String {
        let base: String
        switch category {
        case "rainy", "cloudy", "snowy", "stormy", "night", "sunny": base = "char_\(category)"
        default: base = "char_sunny"
        }
        switch frameIndex % 3 {
        case 1:  return "\(base)_f2"
        case 2:  return "\(base)_f3"
        default: return base
        }
    }

    static func wmoLabel(_ code: Int, isDay: Bool) -> String {
        switch code {
        case 0:                      return isDay ? "Clear Sky"    : "Clear Night"
        case 1, 2:                   return isDay ? "Partly Cloudy" : "Cloudy Night"
        case 3:                      return "Overcast"
        case 45, 48:                 return "Foggy"
        case 51, 53, 55, 61, 63, 65, 80, 81, 82: return "Rainy"
        case 71, 73, 75, 77, 85, 86: return "Snowy"
        case 95, 96, 99:             return "Stormy"
        default:                     return "Fair"
        }
    }

    static func category(for code: Int, isDay: Bool) -> String {
        switch code {
        case 95, 96, 99:             return "stormy"
        case 71, 73, 75, 77, 85, 86: return "snowy"
        case 51, 53, 55, 61, 63, 65, 80, 81, 82: return "rainy"
        case 3, 45, 48:              return "cloudy"
        default:                     return isDay ? "sunny" : "night"
        }
    }

    static func sfSymbol(for code: Int, isDay: Bool) -> String {
        switch code {
        case 0:                      return isDay ? "sun.max.fill"       : "moon.stars.fill"
        case 1, 2:                   return isDay ? "cloud.sun.fill"     : "cloud.moon.fill"
        case 3, 45, 48:              return "cloud.fill"
        case 51, 53, 55, 61, 63, 65, 80, 81, 82: return "cloud.rain.fill"
        case 71, 73, 75, 77, 85, 86: return "cloud.snow.fill"
        case 95, 96, 99:             return "cloud.bolt.rain.fill"
        default:                     return "cloud.sun.fill"
        }
    }

    private static func formatHour(_ iso: String) -> String {
        let parts = iso.split(separator: "T")
        guard parts.count > 1, let hr = Int(parts[1].prefix(2)) else { return iso }
        let h12 = hr % 12 == 0 ? 12 : hr % 12
        return "\(h12)\(hr >= 12 ? "p" : "a")"
    }

    private static func formatTime(_ iso: String) -> String {
        let parts = iso.split(separator: "T")
        guard parts.count > 1 else { return "--" }
        let hm = parts[1].split(separator: ":")
        guard hm.count >= 2, let hr = Int(hm[0]) else { return String(parts[1]) }
        let h12 = hr % 12 == 0 ? 12 : hr % 12
        return "\(h12):\(hm[1]) \(hr >= 12 ? "PM" : "AM")"
    }

    private static func formatDay(_ iso: String) -> String {
        let f = DateFormatter(); f.dateFormat = "yyyy-MM-dd"
        guard let date = f.date(from: iso) else { return iso }
        let o = DateFormatter(); o.dateFormat = "EEE"
        return o.string(from: date)
    }
}
