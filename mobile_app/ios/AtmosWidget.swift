import WidgetKit
import SwiftUI

struct AtmosWeatherEntry: TimelineEntry {
    let date: Date
    let frameIndex: Int
    let city: String
    let temp: Int
    let feelsLike: Int
    let condition: String
    let category: String
    let high: Int
    let low: Int
    let humidity: Int
    let windKmh: Int
    let hourly: [(label: String, temp: Int)]
}

struct AtmosProvider: TimelineProvider {
    func placeholder(in context: Context) -> AtmosWeatherEntry {
        AtmosWeatherEntry(
            date: Date(),
            frameIndex: 0,
            city: "Chennai",
            temp: 28,
            feelsLike: 30,
            condition: "Clear Sky",
            category: "sunny",
            high: 31,
            low: 25,
            humidity: 68,
            windKmh: 14,
            hourly: [("Now", 28), ("1p", 29), ("2p", 30), ("3p", 29)]
        )
    }

    func getSnapshot(in context: Context, completion: @escaping (AtmosWeatherEntry) -> Void) {
        completion(placeholder(in: context))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<AtmosWeatherEntry>) -> Void) {
        Task {
            let base = await fetchLiveWeather() ?? placeholder(in: context)
            let now = Date()
            // Schedule lightweight WidgetKit motion frames every 5 seconds for 2 minutes, then refresh weather
            var entries: [AtmosWeatherEntry] = []
            for step in 0..<24 {
                let entryDate = now.addingTimeInterval(TimeInterval(step * 5))
                entries.append(
                    AtmosWeatherEntry(
                        date: entryDate,
                        frameIndex: step % 3,
                        city: base.city,
                        temp: base.temp,
                        feelsLike: base.feelsLike,
                        condition: base.condition,
                        category: base.category,
                        high: base.high,
                        low: base.low,
                        humidity: base.humidity,
                        windKmh: base.windKmh,
                        hourly: base.hourly
                    )
                )
            }
            let nextRefresh = Calendar.current.date(byAdding: .minute, value: 30, to: now) ?? now.addingTimeInterval(1800)
            completion(Timeline(entries: entries, policy: .after(nextRefresh)))
        }
    }

    private func fetchLiveWeather() async -> AtmosWeatherEntry? {
        let urlString = "https://api.open-meteo.com/v1/forecast?latitude=13.0827&longitude=80.2707&current=temperature_2m,apparent_temperature,weather_code,is_day,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=2"
        guard let url = URL(string: urlString),
              let (data, _) = try? await URLSession.shared.data(from: url),
              let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let cur = json["current"] as? [String: Any],
              let daily = json["daily"] as? [String: Any],
              let hourly = json["hourly"] as? [String: Any] else {
            return nil
        }

        let temp = Int((cur["temperature_2m"] as? Double ?? 28).rounded())
        let feels = Int((cur["apparent_temperature"] as? Double ?? 30).rounded())
        let code = cur["weather_code"] as? Int ?? 0
        let isDay = (cur["is_day"] as? Int ?? 1) == 1
        let humidity = cur["relative_humidity_2m"] as? Int ?? 65
        let wind = Int((cur["wind_speed_10m"] as? Double ?? 12).rounded())
        let highs = daily["temperature_2m_max"] as? [Double] ?? [30]
        let lows = daily["temperature_2m_min"] as? [Double] ?? [24]
        let times = hourly["time"] as? [String] ?? []
        let temps = hourly["temperature_2m"] as? [Double] ?? []

        let currentPrefix = String((cur["time"] as? String ?? "").prefix(13))
        let startIdx = times.firstIndex(where: { $0.hasPrefix(currentPrefix) }) ?? 0

        var hours: [(String, Int)] = []
        for i in 0..<4 {
            let idx = startIdx + i
            if idx < temps.count {
                let label = i == 0 ? "Now" : formatHour(times[safe: idx] ?? "")
                hours.append((label, Int(temps[idx].rounded())))
            }
        }

        return AtmosWeatherEntry(
            date: Date(),
            frameIndex: 0,
            city: "Chennai",
            temp: temp,
            feelsLike: feels,
            condition: mapWmoLabel(code, isDay: isDay),
            category: mapCategory(code, isDay: isDay),
            high: Int((highs.first ?? 30).rounded()),
            low: Int((lows.first ?? 24).rounded()),
            humidity: humidity,
            windKmh: wind,
            hourly: hours
        )
    }

    private func formatHour(_ iso: String) -> String {
        let parts = iso.split(separator: "T")
        guard parts.count > 1, let hr = Int(parts[1].prefix(2)) else { return iso }
        let h12 = hr % 12 == 0 ? 12 : hr % 12
        return "\(h12)\(hr >= 12 ? "p" : "a")"
    }

    private func mapWmoLabel(_ code: Int, isDay: Bool) -> String {
        switch code {
        case 0: return isDay ? "Clear Sky" : "Clear Night"
        case 1, 2: return isDay ? "Partly Cloudy" : "Cloudy Night"
        case 3: return "Overcast"
        case 45, 48: return "Foggy"
        case 51, 53, 55, 61, 63, 65, 80, 81, 82: return "Rainy"
        case 71, 73, 75, 77, 85, 86: return "Snowy"
        case 95, 96, 99: return "Stormy"
        default: return "Fair"
        }
    }

    private func mapCategory(_ code: Int, isDay: Bool) -> String {
        switch code {
        case 95, 96, 99: return "stormy"
        case 71, 73, 75, 77, 85, 86: return "snowy"
        case 51, 53, 55, 61, 63, 65, 80, 81, 82: return "rainy"
        case 3, 45, 48: return "cloudy"
        default: return isDay ? "sunny" : "night"
        }
    }
}

private extension Array {
    subscript(safe index: Int) -> Element? {
        indices.contains(index) ? self[index] : nil
    }
}

struct AtmosCharacterView: View {
    let category: String
    let frameIndex: Int

    private var yOffset: CGFloat {
        switch frameIndex {
        case 1: return -4
        case 2: return -2
        default: return 0
        }
    }

    private var tiltDegrees: Double {
        switch frameIndex {
        case 1: return 3.0
        case 2: return -3.0
        default: return 0.0
        }
    }

    private var outfitColor: Color {
        switch category {
        case "rainy": return Color(red: 0.79, green: 0.58, blue: 0.23)
        case "cloudy": return Color(red: 0.45, green: 0.58, blue: 0.71)
        case "snowy": return Color(red: 0.01, green: 0.52, blue: 0.78)
        case "stormy": return Color(red: 0.28, green: 0.33, blue: 0.41)
        case "night": return Color(red: 0.12, green: 0.23, blue: 0.37)
        default: return Color(red: 0.83, green: 0.64, blue: 0.35)
        }
    }

    var body: some View {
        ZStack {
            Circle()
                .fill(outfitColor.opacity(0.28))
                .blur(radius: 10)
                .scaleEffect(frameIndex == 1 ? 1.12 : 0.96)

            VStack(spacing: 2) {
                // Head
                ZStack {
                    Circle()
                        .fill(
                            RadialGradient(
                                colors: [Color(red: 0.98, green: 0.85, blue: 0.74), Color(red: 0.86, green: 0.66, blue: 0.52)],
                                center: .topLeading,
                                startRadius: 2,
                                endRadius: 18
                            )
                        )
                        .frame(width: 24, height: 24)
                    HStack(spacing: 6) {
                        Circle().fill(Color.black.opacity(0.85)).frame(width: 3, height: 3)
                        Circle().fill(Color.black.opacity(0.85)).frame(width: 3, height: 3)
                    }
                }

                // 3D-shaded torso
                RoundedRectangle(cornerRadius: 9)
                    .fill(
                        LinearGradient(
                            colors: [outfitColor.opacity(0.95), outfitColor.opacity(0.65)],
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                    )
                    .frame(width: 22, height: 24)
                    .overlay(
                        RoundedRectangle(cornerRadius: 9)
                            .stroke(Color.white.opacity(0.25), lineWidth: 0.8)
                    )
            }
            .offset(y: yOffset)
            .rotationEffect(.degrees(tiltDegrees))
            .animation(.easeInOut(duration: 0.7), value: frameIndex)
        }
        .frame(width: 56, height: 64)
    }
}

struct AtmosWidgetEntryView: View {
    @Environment(\.widgetFamily) var family
    var entry: AtmosWeatherEntry

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                Text(entry.city)
                    .font(.caption.bold())
                    .foregroundColor(.white.opacity(0.9))
                Spacer()
                Image(systemName: "cloud.sun.fill")
                    .symbolRenderingMode(.multicolor)
                    .font(.subheadline)
            }

            HStack(alignment: .center) {
                VStack(alignment: .leading, spacing: 2) {
                    Text("\(entry.temp)°")
                        .font(.system(size: family == .systemSmall ? 36 : 42, weight: .bold, design: .rounded))
                        .foregroundColor(.white)
                        .contentTransition(.numericText())

                    Text(entry.condition)
                        .font(.caption.weight(.semibold))
                        .foregroundColor(.white.opacity(0.85))
                }
                Spacer()
                AtmosCharacterView(category: entry.category, frameIndex: entry.frameIndex)
            }

            if family == .systemSmall {
                Text("H:\(entry.high)° / L:\(entry.low)° • \(entry.humidity)%")
                    .font(.caption2)
                    .foregroundColor(.white.opacity(0.7))
            }

            if family == .systemMedium || family == .systemLarge {
                if family == .systemLarge {
                    Text("Humidity \(entry.humidity)%  •  Wind \(entry.windKmh) km/h  •  Feels \(entry.feelsLike)°")
                        .font(.caption2)
                        .foregroundColor(.white.opacity(0.85))
                        .padding(8)
                        .frame(maxWidth: .infinity)
                        .background(Color.white.opacity(0.12))
                        .cornerRadius(12)
                }

                HStack(spacing: 6) {
                    ForEach(Array(entry.hourly.enumerated()), id: \.offset) { _, item in
                        VStack(spacing: 2) {
                            Text(item.label)
                                .font(.caption2)
                                .foregroundColor(.white.opacity(0.7))
                            Text("\(item.temp)°")
                                .font(.caption.bold())
                                .foregroundColor(.white)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 6)
                        .background(Color.white.opacity(0.12))
                        .cornerRadius(10)
                    }
                }
            }
        }
        .padding()
        .containerBackground(for: .widget) {
            LinearGradient(
                colors: [Color(red: 0.17, green: 0.21, blue: 0.28), Color(red: 0.04, green: 0.07, blue: 0.12)],
                startPoint: .topLeading,
                endPoint: .bottomTrailing
            )
        }
    }
}

@main
struct AtmosWidget: Widget {
    let kind: String = "AtmosWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: AtmosProvider()) { entry in
            AtmosWidgetEntryView(entry: entry)
        }
        .configurationDisplayName("Atmos Weather")
        .description("Live weather, high/low, and hourly forecast.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge])
    }
}
