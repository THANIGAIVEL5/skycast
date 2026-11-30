import SwiftUI
import WidgetKit

struct AtmosDashboardView: View {
    @ObservedObject var vm: AtmosAppViewModel
    @State private var selectedTab: AtmosTab = .dashboard
    @State private var showSearch   = false
    @State private var showSettings = false

    enum AtmosTab: String, CaseIterable {
        case dashboard = "Dashboard"
        case orb3D     = "3D Orb"
        case widgets   = "Widgets"
    }

    // Helpers that read from vm safely outside view builders
    private var currentTheme: AtmosTheme { vm.accentTheme }

    var body: some View {
        let theme = currentTheme
        return ZStack {
            AtmosBackdropView(category: vm.weather.category, theme: theme)
                .ignoresSafeArea()

            VStack(spacing: 0) {
                headerBar
                    .padding(.horizontal, 16)
                    .padding(.top, 8)
                    .padding(.bottom, 10)

                Picker("View", selection: $selectedTab) {
                    ForEach(AtmosTab.allCases, id: \.self) { tab in
                        Text(tab.rawValue).tag(tab)
                    }
                }
                .pickerStyle(.segmented)
                .padding(.horizontal, 16)
                .padding(.bottom, 10)

                Group {
                    switch selectedTab {
                    case .dashboard: dashboardScroll
                    case .orb3D:
                        WeatherWebView()
                            .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
                            .padding(.horizontal, 12)
                            .padding(.bottom, 8)
                    case .widgets: widgetPreviewScroll
                    }
                }
            }
        }
        .task { await vm.refresh() }
        .onOpenURL { _ in vm.selectCity(AtmosSharedStore.loadSelectedCity()) }
        .sheet(isPresented: $showSearch)   { citySearchSheet }
        .sheet(isPresented: $showSettings) { AtmosSettingsView(vm: vm) }
    }

    // MARK: - Header

    private var headerBar: some View {
        let accent = currentTheme.accentColor
        return VStack(spacing: 10) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 8) {
                    ForEach(vm.savedCities) { city in
                        cityPill(city, accent: accent)
                    }
                }
            }
            HStack(spacing: 10) {
                Button { showSearch = true } label: {
                    Label("Search", systemImage: "magnifyingglass")
                        .font(.caption.weight(.semibold))
                        .padding(.horizontal, 12).padding(.vertical, 8)
                        .background(.ultraThinMaterial, in: Capsule())
                }
                Button { vm.requestGPSLocation() } label: {
                    Image(systemName: "location.fill")
                        .font(.caption.bold()).padding(9)
                        .background(.ultraThinMaterial, in: Circle())
                }
                Button { vm.toggleUnit() } label: {
                    Text(vm.useFahrenheit ? "°F" : "°C")
                        .font(.caption.bold()).padding(.horizontal, 12).padding(.vertical, 8)
                        .background(.ultraThinMaterial, in: Capsule())
                }
                Spacer()
                if vm.isLoading {
                    ProgressView().tint(.white)
                } else {
                    Button { Task { await vm.refresh() } } label: {
                        Image(systemName: "arrow.clockwise")
                            .font(.caption.bold()).padding(9)
                            .background(.ultraThinMaterial, in: Circle())
                    }
                }
                Button { showSettings = true } label: {
                    Image(systemName: "gearshape.fill")
                        .font(.caption.bold()).padding(9)
                        .background(.ultraThinMaterial, in: Circle())
                }
            }
            .foregroundStyle(.white)
        }
    }

    private func cityPill(_ city: SavedCity, accent: Color) -> some View {
        let isSelected = city == vm.selectedCity
        return HStack(spacing: 6) {
            Text(city.name).font(.subheadline.weight(.semibold))
            if vm.savedCities.count > 1 {
                Button { vm.removeCity(city) } label: {
                    Image(systemName: "xmark").font(.caption2.bold()).opacity(0.7)
                }
            }
        }
        .padding(.horizontal, 12).padding(.vertical, 7)
        .background(isSelected ? accent.opacity(0.22) : Color.white.opacity(0.08))
        .foregroundStyle(.white)
        .clipShape(Capsule())
        .overlay(Capsule().stroke(isSelected ? accent.opacity(0.5) : Color.white.opacity(0.12), lineWidth: 1))
        .onTapGesture { vm.selectCity(city) }
    }

    // MARK: - Dashboard

    private var dashboardScroll: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 14) {
                heroCard
                hourlyCard
                bentoMetrics
                dailyCard
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 24)
        }
        .refreshable { await vm.refresh() }
    }

    private var heroCard: some View {
        let w     = vm.weather
        let temp  = w.formattedTemp(w.tempC,      useFahrenheit: vm.useFahrenheit)
        let high  = w.formattedTemp(w.highC,      useFahrenheit: vm.useFahrenheit)
        let low   = w.formattedTemp(w.lowC,       useFahrenheit: vm.useFahrenheit)
        let glow  = glowColor(for: w.category)

        return HStack(alignment: .center, spacing: 12) {
            VStack(alignment: .leading, spacing: 6) {
                Text(w.cityName).font(.title2.bold()).foregroundStyle(.white)
                Text("\(temp)°")
                    .font(.system(size: 64, weight: .bold, design: .rounded))
                    .foregroundStyle(.white)
                    .contentTransition(.numericText())
                Text(w.conditionLabel).font(.headline.weight(.semibold)).foregroundStyle(.white.opacity(0.9))
                HStack(spacing: 10) {
                    Text("H:\(high)°  L:\(low)°")
                    Text("•")
                    Text("Sunrise \(w.sunrise)")
                }
                .font(.caption).foregroundStyle(.white.opacity(0.75))
            }
            Spacer()
            TimelineView(.periodic(from: .now, by: 0.55)) { ctx in
                let step = Int(ctx.date.timeIntervalSince1970 / 0.55) % 3
                Image(AtmosWeatherAPI.charAssetName(category: w.category, frameIndex: step))
                    .resizable().scaledToFit()
                    .frame(width: 112, height: 112)
                    .shadow(color: .black.opacity(0.35), radius: 14, y: 8)
            }
        }
        .padding(18)
        .background(.ultraThinMaterial.opacity(0.85),
                    in: RoundedRectangle(cornerRadius: 26, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 26, style: .continuous)
                .stroke(glow.opacity(0.55), lineWidth: 1.5)
        )
        .shadow(color: glow.opacity(0.25), radius: 18, x: 0, y: 6)
    }

    private func glowColor(for category: String) -> Color {
        switch category {
        case "sunny":  return Color(red: 1.0,  green: 0.85, blue: 0.30)
        case "rainy":  return Color(red: 0.40, green: 0.70, blue: 1.0)
        case "stormy": return Color(red: 0.60, green: 0.40, blue: 1.0)
        case "snowy":  return Color(red: 0.80, green: 0.95, blue: 1.0)
        case "cloudy": return Color(red: 0.70, green: 0.75, blue: 0.85)
        case "night":  return Color(red: 0.55, green: 0.55, blue: 0.90)
        default:       return currentTheme.accentColor
        }
    }

    private var hourlyCard: some View {
        VStack(alignment: .leading, spacing: 10) {
            Label("HOURLY FORECAST", systemImage: "clock")
                .font(.caption.bold()).foregroundStyle(.white.opacity(0.7))
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 10) {
                    ForEach(vm.weather.hourly) { item in
                        VStack(spacing: 8) {
                            Text(item.label)
                                .font(.caption2.weight(.medium)).foregroundStyle(.white.opacity(0.75))
                            Image(systemName: AtmosWeatherAPI.sfSymbol(for: item.weatherCode, isDay: item.isDay))
                                .symbolRenderingMode(.multicolor).font(.body)
                            Text("\(vm.weather.formattedTemp(item.tempC, useFahrenheit: vm.useFahrenheit))°")
                                .font(.subheadline.bold()).foregroundStyle(.white)
                        }
                        .frame(width: 56).padding(.vertical, 8)
                        .background(Color.white.opacity(0.08),
                                    in: RoundedRectangle(cornerRadius: 14, style: .continuous))
                    }
                }
            }
        }
        .padding(16)
        .background(.ultraThinMaterial.opacity(0.8),
                    in: RoundedRectangle(cornerRadius: 22, style: .continuous))
        .overlay(RoundedRectangle(cornerRadius: 22, style: .continuous)
            .stroke(Color.white.opacity(0.14), lineWidth: 1))
    }

    private var bentoMetrics: some View {
        let w      = vm.weather
        let feels  = w.formattedTemp(w.feelsLikeC, useFahrenheit: vm.useFahrenheit)
        let aqi    = w.airQuality?.usAqi ?? 0
        let aqiCol = aqiColor(aqi)
        let acc    = currentTheme.accentColor
        let sun    = Color(red: 1.0, green: 0.68, blue: 0.25)

        return LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
            metricTile("AIR QUALITY", value: "\(aqi)",                      sub: w.airQuality?.label ?? "Good",                    icon: "aqi.medium",        accent: aqiCol)
            metricTile("FEELS LIKE",  value: "\(feels)°",                   sub: "Humidity \(w.humidity)%",                        icon: "thermometer.medium", accent: acc)
            metricTile("WIND",        value: "\(Int(w.windKmh.rounded())) km/h", sub: "UV Index \(String(format: "%.1f", w.uvIndex))", icon: "wind",              accent: acc)
            metricTile("SUNSET",      value: w.sunset,                      sub: "Sunrise \(w.sunrise)",                           icon: "sunset.fill",        accent: sun)
        }
    }

    private func aqiColor(_ aqi: Int) -> Color {
        switch aqi {
        case 0...50:    return Color(red: 0.30, green: 0.90, blue: 0.45)
        case 51...100:  return Color(red: 0.98, green: 0.80, blue: 0.20)
        case 101...150: return Color(red: 1.00, green: 0.55, blue: 0.15)
        case 151...200: return Color(red: 0.95, green: 0.25, blue: 0.25)
        default:        return Color(red: 0.70, green: 0.10, blue: 0.35)
        }
    }

    private func metricTile(_ title: String, value: String, sub: String,
                            icon: String, accent: Color) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            Label(title, systemImage: icon)
                .font(.caption2.bold()).foregroundStyle(.white.opacity(0.7))
            Text(value).font(.title3.bold()).foregroundStyle(.white)
            Text(sub).font(.caption).foregroundStyle(.white.opacity(0.75))
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(14)
        .background(.ultraThinMaterial.opacity(0.8),
                    in: RoundedRectangle(cornerRadius: 20, style: .continuous))
        .overlay(RoundedRectangle(cornerRadius: 20, style: .continuous)
            .stroke(accent.opacity(0.30), lineWidth: 1))
    }

    private var dailyCard: some View {
        VStack(alignment: .leading, spacing: 10) {
            Label("7-DAY FORECAST", systemImage: "calendar")
                .font(.caption.bold()).foregroundStyle(.white.opacity(0.7))
            ForEach(vm.weather.daily) { day in
                HStack {
                    Text(day.dayLabel).font(.subheadline.weight(.semibold))
                        .foregroundStyle(.white).frame(width: 56, alignment: .leading)
                    Image(systemName: AtmosWeatherAPI.sfSymbol(for: day.weatherCode, isDay: true))
                        .symbolRenderingMode(.multicolor).frame(width: 28)
                    if day.precipProb > 0 {
                        Text("\(day.precipProb)%").font(.caption2.bold())
                            .foregroundStyle(Color.cyan.opacity(0.9))
                            .frame(width: 34, alignment: .leading)
                    } else {
                        Spacer().frame(width: 34)
                    }
                    Spacer()
                    Text("\(vm.weather.formattedTemp(day.lowC, useFahrenheit: vm.useFahrenheit))°")
                        .font(.subheadline).foregroundStyle(.white.opacity(0.65))
                        .frame(width: 34, alignment: .trailing)
                    Text("\(vm.weather.formattedTemp(day.highC, useFahrenheit: vm.useFahrenheit))°")
                        .font(.subheadline.bold()).foregroundStyle(.white)
                        .frame(width: 34, alignment: .trailing)
                }
                .padding(.vertical, 4)
            }
        }
        .padding(16)
        .background(.ultraThinMaterial.opacity(0.8),
                    in: RoundedRectangle(cornerRadius: 22, style: .continuous))
        .overlay(RoundedRectangle(cornerRadius: 22, style: .continuous)
            .stroke(Color.white.opacity(0.14), lineWidth: 1))
    }

    // MARK: - Widget Previews

    private var widgetPreviewScroll: some View {
        let acc  = currentTheme.accentColor
        let grad = currentTheme.gradientColors

        return ScrollView(showsIndicators: false) {
            VStack(spacing: 20) {
                VStack(spacing: 4) {
                    Text("WidgetKit Previews").font(.headline.bold()).foregroundStyle(.white)
                    Text("Live previews of your home-screen widgets")
                        .font(.caption).foregroundStyle(.white.opacity(0.55))
                }

                TimelineView(.periodic(from: .now, by: 0.7)) { ctx in
                    let frame = Int(ctx.date.timeIntervalSince1970 / 0.7) % 3
                    let entry = AtmosWeatherEntry(date: ctx.date, frameIndex: frame,
                                                  data: vm.weather, useFahrenheit: vm.useFahrenheit)
                    VStack(spacing: 18) {
                        widgetCard("Small  2×2",  width: 158, height: 158,
                                   grad: grad, accent: acc) {
                            AtmosWidgetPreviewBody(entry: entry, style: .small)
                        }
                        widgetCard("Medium  4×2", width: 338, height: 158,
                                   grad: grad, accent: acc) {
                            AtmosWidgetPreviewBody(entry: entry, style: .medium)
                        }
                        widgetCard("Large  4×4",  width: 338, height: 322,
                                   grad: grad, accent: acc) {
                            AtmosWidgetPreviewBody(entry: entry, style: .large)
                        }
                    }
                }

                HStack(spacing: 10) {
                    Image(systemName: "info.circle.fill").foregroundStyle(acc)
                    Text("Long-press your Home Screen → Widgets → Atmos to add live widgets.")
                        .font(.caption).foregroundStyle(.white.opacity(0.7))
                        .fixedSize(horizontal: false, vertical: true)
                }
                .padding(14)
                .background(.ultraThinMaterial.opacity(0.6),
                            in: RoundedRectangle(cornerRadius: 16, style: .continuous))
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 32)
        }
    }

    private func widgetCard<C: View>(_ title: String, width: CGFloat, height: CGFloat,
                                     grad: [Color], accent: Color,
                                     @ViewBuilder content: () -> C) -> some View {
        VStack(spacing: 8) {
            Text(title).font(.caption.bold()).foregroundStyle(.white.opacity(0.6))
            content()
                .frame(width: width, height: height)
                .background(LinearGradient(colors: grad,
                                           startPoint: .topLeading, endPoint: .bottomTrailing))
                .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
                .overlay(RoundedRectangle(cornerRadius: 24, style: .continuous)
                    .stroke(accent.opacity(0.35), lineWidth: 1.5))
                .shadow(color: accent.opacity(0.15), radius: 20, y: 8)
        }
    }

    // MARK: - City Search Sheet

    private var citySearchSheet: some View {
        NavigationStack {
            List {
                if vm.isSearching {
                    ProgressView("Searching cities…")
                } else {
                    ForEach(vm.searchResults) { city in
                        Button {
                            vm.selectCity(city); showSearch = false
                        } label: {
                            VStack(alignment: .leading) {
                                Text(city.name).font(.headline)
                                Text(city.country).font(.caption).foregroundStyle(.secondary)
                            }
                        }
                    }
                }
            }
            .navigationTitle("Add City")
            .searchable(
                text: Binding(get: { vm.searchQuery },
                              set: { vm.updateSearchQuery($0) }),
                prompt: "Search city name"
            )
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Close") { showSearch = false }
                }
            }
        }
    }
}

// MARK: - Animated Backdrop

private struct AtmosBackdropView: View {
    let category: String
    let theme: AtmosTheme

    private var colors: [Color] {
        let t0 = theme.gradientColors[0]
        let t1 = theme.gradientColors[1]
        switch category {
        case "sunny":          return [blend(Color(red:0.16,green:0.34,blue:0.56), t0, 0.4),
                                       blend(Color(red:0.07,green:0.13,blue:0.24), t1, 0.4)]
        case "rainy","stormy": return [blend(Color(red:0.10,green:0.14,blue:0.22), t0, 0.25),
                                       blend(Color(red:0.03,green:0.05,blue:0.09), t1, 0.25)]
        case "snowy":          return [blend(Color(red:0.18,green:0.28,blue:0.42), t0, 0.30),
                                       blend(Color(red:0.07,green:0.11,blue:0.18), t1, 0.30)]
        default:               return theme.gradientColors
        }
    }

    private func blend(_ a: Color, _ b: Color, _ ratio: Double) -> Color {
        guard let ca = UIColor(a).cgColor.components,
              let cb = UIColor(b).cgColor.components else { return a }
        func ch(_ x: [CGFloat], _ y: [CGFloat], _ i: Int) -> Double {
            (i < x.count ? Double(x[i]) : 0) * (1 - ratio) + (i < y.count ? Double(y[i]) : 0) * ratio
        }
        return Color(red: ch(ca,cb,0), green: ch(ca,cb,1), blue: ch(ca,cb,2))
    }

    var body: some View {
        TimelineView(.animation(minimumInterval: 1.0 / 24.0)) { ctx in
            let t = ctx.date.timeIntervalSinceReferenceDate
            ZStack {
                LinearGradient(colors: colors, startPoint: .topLeading, endPoint: .bottomTrailing)
                Canvas { ctx, size in
                    for i in 0..<24 {
                        let seed = Double(i) * 1.37
                        let x = ((sin(seed * 3.1 + t * 0.12) * 0.5) + 0.5) * size.width
                        let y = ((cos(seed * 2.3 + t * 0.09) * 0.5) + 0.5) * size.height
                        let r = category == "rainy" ? 2.0 : 2.5 + sin(seed + t) * 1.2
                        ctx.fill(Path(ellipseIn: CGRect(x: x, y: y, width: r, height: r)),
                                 with: .color(.white.opacity(category == "night" ? 0.35 : 0.16)))
                    }
                }
            }
        }
    }
}
