import WidgetKit
import SwiftUI

struct AtmosProvider: TimelineProvider {
    func placeholder(in context: Context) -> AtmosWeatherEntry {
        AtmosWeatherEntry(
            date: Date(),
            frameIndex: 0,
            data: AtmosSharedStore.loadWeather() ?? .sample,
            useFahrenheit: AtmosSharedStore.useFahrenheit
        )
    }

    func getSnapshot(in context: Context, completion: @escaping (AtmosWeatherEntry) -> Void) {
        completion(placeholder(in: context))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<AtmosWeatherEntry>) -> Void) {
        Task {
            let city = AtmosSharedStore.loadSelectedCity()
            let useF = AtmosSharedStore.useFahrenheit
            let base = (try? await AtmosWeatherAPI.fetchWeather(for: city))
                ?? AtmosSharedStore.loadWeather()
                ?? .sample
            AtmosSharedStore.saveWeather(base)

            let now = Date()
            var entries: [AtmosWeatherEntry] = []
            for step in 0..<24 {
                let entryDate = now.addingTimeInterval(TimeInterval(step * 5))
                entries.append(
                    AtmosWeatherEntry(
                        date: entryDate,
                        frameIndex: step % 3,
                        data: base,
                        useFahrenheit: useF
                    )
                )
            }
            let nextRefresh = Calendar.current.date(byAdding: .minute, value: 30, to: now) ?? now.addingTimeInterval(1800)
            completion(Timeline(entries: entries, policy: .after(nextRefresh)))
        }
    }
}

struct AtmosWidgetEntryView: View {
    @Environment(\.widgetFamily) var family
    var entry: AtmosWeatherEntry

    var body: some View {
        Group {
            switch family {
            case .accessoryCircular:
                VStack(spacing: 2) {
                    Image(systemName: entry.data.sfSymbolName)
                        .font(.caption)
                    Text("\(entry.data.formattedTemp(entry.data.tempC, useFahrenheit: entry.useFahrenheit))°")
                        .font(.headline.bold())
                }
                .containerBackground(.clear, for: .widget)
            case .accessoryRectangular:
                HStack(spacing: 6) {
                    Image(systemName: entry.data.sfSymbolName)
                        .font(.title3)
                    VStack(alignment: .leading, spacing: 1) {
                        Text("\(entry.data.cityName) • \(entry.data.formattedTemp(entry.data.tempC, useFahrenheit: entry.useFahrenheit))°")
                            .font(.caption.bold())
                        Text(entry.data.conditionLabel)
                            .font(.caption2)
                            .opacity(0.8)
                    }
                }
                .containerBackground(.clear, for: .widget)
            case .systemMedium:
                AtmosWidgetPreviewBody(entry: entry, style: .medium)
                    .containerBackground(for: .widget) { widgetGradient }
            case .systemLarge:
                AtmosWidgetPreviewBody(entry: entry, style: .large)
                    .containerBackground(for: .widget) { widgetGradient }
            default:
                AtmosWidgetPreviewBody(entry: entry, style: .small)
                    .containerBackground(for: .widget) { widgetGradient }
            }
        }
        .widgetURL(URL(string: "atmos://city?lat=\(entry.data.latitude)&lon=\(entry.data.longitude)"))
    }

    private var widgetGradient: some View {
        LinearGradient(
            colors: [Color(red: 0.17, green: 0.21, blue: 0.28), Color(red: 0.04, green: 0.07, blue: 0.12)],
            startPoint: .topLeading,
            endPoint: .bottomTrailing
        )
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
        .description("Live weather, 3D character, high/low, and hourly forecast.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge, .accessoryCircular, .accessoryRectangular])
    }
}
