import SwiftUI
import WidgetKit
import AppIntents

struct AtmosWeatherEntry: TimelineEntry {
    let date: Date
    let frameIndex: Int
    let data: AtmosWeatherData
    let useFahrenheit: Bool
}

enum AtmosWidgetLayoutStyle {
    case small
    case medium
    case large
}

struct AtmosWidgetPreviewBody: View {
    let entry: AtmosWeatherEntry
    let style: AtmosWidgetLayoutStyle

    private var temp: Int {
        entry.data.formattedTemp(entry.data.tempC, useFahrenheit: entry.useFahrenheit)
    }

    private var high: Int {
        entry.data.formattedTemp(entry.data.highC, useFahrenheit: entry.useFahrenheit)
    }

    private var low: Int {
        entry.data.formattedTemp(entry.data.lowC, useFahrenheit: entry.useFahrenheit)
    }

    private var feels: Int {
        entry.data.formattedTemp(entry.data.feelsLikeC, useFahrenheit: entry.useFahrenheit)
    }

    private var charAsset: String {
        AtmosWeatherAPI.charAssetName(category: entry.data.category, frameIndex: entry.frameIndex)
    }

    private var updatedTimeText: String {
        let f = DateFormatter()
        f.timeStyle = .short
        return f.string(from: entry.data.updatedAt)
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                if style == .small {
                    Text(entry.data.cityName)
                        .font(.caption.bold())
                        .foregroundStyle(.white.opacity(0.92))
                        .lineLimit(1)
                } else {
                    Button(intent: CycleAtmosCityIntent()) {
                        HStack(spacing: 4) {
                            Text(entry.data.cityName)
                            Image(systemName: "chevron.right")
                                .font(.system(size: 8, weight: .bold))
                                .opacity(0.75)
                        }
                        .font(.caption.bold())
                        .foregroundStyle(.white.opacity(0.95))
                        .padding(.horizontal, 8)
                        .padding(.vertical, 3)
                        .background(Color.white.opacity(0.14), in: Capsule())
                    }
                    .buttonStyle(.plain)
                }
                Spacer()
                if style != .small {
                    Button(intent: RefreshAtmosWidgetIntent()) {
                        Image(systemName: "arrow.clockwise")
                            .font(.caption2.bold())
                            .foregroundStyle(.white.opacity(0.8))
                            .padding(4)
                    }
                    .buttonStyle(.plain)
                }
                Image(systemName: entry.data.sfSymbolName)
                    .symbolRenderingMode(.multicolor)
                    .font(.subheadline)
            }

            HStack(alignment: .center) {
                VStack(alignment: .leading, spacing: 2) {
                    Text("\(temp)°")
                        .font(.system(size: style == .small ? 34 : 40, weight: .bold, design: .rounded))
                        .foregroundStyle(.white)
                        .contentTransition(.numericText())

                    Text(entry.data.conditionLabel)
                        .font(.caption.weight(.semibold))
                        .foregroundStyle(.white.opacity(0.85))
                        .lineLimit(1)
                }

                Spacer()

                Image(charAsset)
                    .resizable()
                    .scaledToFit()
                    .frame(width: style == .small ? 56 : (style == .medium ? 64 : 84),
                           height: style == .small ? 56 : (style == .medium ? 64 : 84))
                    .shadow(color: .black.opacity(0.35), radius: 6, y: 3)
            }

            if style == .small {
                HStack(spacing: 8) {
                    Text("High \(high)°")
                    Text("Low \(low)°")
                    Spacer(minLength: 2)
                    Text("\(entry.data.humidity)%")
                }
                .font(.caption2.weight(.medium))
                .monospacedDigit()
                .foregroundStyle(.white.opacity(0.76))
                .lineLimit(1)
            }

            if style == .medium || style == .large {
                if style == .large {
                    HStack(spacing: 10) {
                        Label("\(entry.data.humidity)%", systemImage: "humidity.fill")
                        Spacer(minLength: 4)
                        Label("\(Int(entry.data.windKmh.rounded())) km/h", systemImage: "wind")
                        Spacer(minLength: 4)
                        Text("Feels \(feels)°")
                    }
                    .font(.caption2.weight(.medium))
                    .monospacedDigit()
                    .foregroundStyle(.white.opacity(0.88))
                    .padding(.horizontal, 10)
                    .padding(.vertical, 8)
                    .frame(maxWidth: .infinity)
                    .background(Color.white.opacity(0.12))
                    .clipShape(RoundedRectangle(cornerRadius: 12, style: .continuous))
                }

                HStack(spacing: 6) {
                    ForEach(Array(entry.data.hourly.prefix(4))) { item in
                        VStack(spacing: 2) {
                            Text(item.label)
                                .font(.caption2)
                                .foregroundStyle(.white.opacity(0.72))
                            Text("\(entry.data.formattedTemp(item.tempC, useFahrenheit: entry.useFahrenheit))°")
                                .font(.caption.bold())
                                .monospacedDigit()
                                .foregroundStyle(.white)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 6)
                        .background(Color.white.opacity(0.12))
                        .clipShape(RoundedRectangle(cornerRadius: 10, style: .continuous))
                    }
                }

                HStack(spacing: 6) {
                    Image(systemName: "arrow.triangle.2.circlepath")
                        .font(.system(size: 9, weight: .semibold))
                    Text("Updated \(updatedTimeText)  ·  Auto 30m")
                        .lineLimit(1)
                }
                .font(.system(size: 10, weight: .medium))
                .foregroundStyle(.white.opacity(0.62))
            }
        }
        .padding(14)
    }
}
