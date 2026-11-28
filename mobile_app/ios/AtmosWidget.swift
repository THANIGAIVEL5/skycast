import WidgetKit
import SwiftUI

struct AtmosWeatherEntry: TimelineEntry {
    let date: Date
    let city: String
    let temp: Int
    let feelsLike: Int
    let condition: String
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
            city: "Chennai",
            temp: 28,
            feelsLike: 30,
            condition: "Clear Sky",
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
            let entry = await fetchLiveWeather() ?? placeholder(in: context)
            let nextUpdate = Calendar.current.date(byAdding: .minute, value: 30, to: Date()) ?? Date().addingTimeInterval(1800)
            completion(Timeline(entries: [entry], policy: .after(nextUpdate)))
        }
    }

    private func fetchLiveWeather() async -> AtmosWeatherEntry? {
        let urlString = "https://api.open-meteo.com/v1/forecast?latitude=13.0827&longitude=80.2707&current=temperature_2m,apparent_temperature,weather_code,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1"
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
        let humidity = cur["relative_humidity_2m"] as? Int ?? 65
        let wind = Int((cur["wind_speed_10m"] as? Double ?? 12).rounded())
        let highs = daily["temperature_2m_max"] as? [Double] ?? [30]
        let lows = daily["temperature_2m_min"] as? [Double] ?? [24]
        let times = hourly["time"] as? [String] ?? []
        let temps = hourly["temperature_2m"] as? [Double] ?? []

        var hours: [(String, Int)] = []
        for i in 0..<min(4, temps.count) {
            let label = i == 0 ? "Now" : formatHour(times[safe: i] ?? "")
            hours.append((label, Int(temps[i].rounded())))
        }

        return AtmosWeatherEntry(
            date: Date(),
            city: "Chennai",
            temp: temp,
            feelsLike: feels,
            condition: mapWmoLabel(code),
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

    private func mapWmoLabel(_ code: Int) -> String {
        switch code {
        case 0: return "Clear Sky"
        case 1, 2: return "Partly Cloudy"
        case 3: return "Overcast"
        case 45, 48: return "Foggy"
        case 51, 53, 55, 61, 63, 65, 80, 81, 82: return "Rainy"
        case 71, 73, 75, 77, 85, 86: return "Snowy"
        case 95, 96, 99: return "Stormy"
        default: return "Fair"
        }
    }
}

private extension Array {
    subscript(safe index: Int) -> Element? {
        indices.contains(index) ? self[index] : nil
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
                    .font(.title3)
            }

            Text("\(entry.temp)°")
                .font(.system(size: family == .systemSmall ? 38 : 44, weight: .bold, design: .rounded))
                .foregroundColor(.white)

            Text(entry.condition)
                .font(.caption.weight(.semibold))
                .foregroundColor(.white.opacity(0.85))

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
