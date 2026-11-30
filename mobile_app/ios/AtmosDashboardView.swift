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

    var body: some View {
        ZStack {
            AtmosBackdropView(category: vm.weather.category, theme: vm.accentTheme)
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
                    case .dashboard:
                        dashboardScroll
                    case .orb3D:
                        WeatherWebView()
                            .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
                            .padding(.horizontal, 12)
                            .padding(.bottom, 8)
                    case .widgets:
                        widgetPreviewScroll
                    }
                }
            }
        }
        .task { await vm.refresh() }
        .onOpenURL { _ in
            let stored = AtmosSharedStore.loadSelectedCity()
            vm.selectCity(stored)
        }
        .sheet(isPresented: $showSearch) { citySearchSheet }
        .sheet(isPresented: $showSettings) {
            AtmosSettingsView(vm: vm)
        }
    }

    // MARK: - Header Bar

    private var headerBar: some View {
        VStack(spacing: 10) {
            // City pills row
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 8) {
                    ForEach(vm.savedCities) { city in
                        let isSelected = city == vm.selectedCity
                        HStack(spacing: 6) {
                            Text(city.name)
                                .font(.subheadline.weight(.semibold))
                            if vm.savedCities.count > 1 {
                                Button {
                                    vm.removeCity(city)
                                } label: {
                                    Image(systemName: "xmark")
                                        .font(.caption2.bold())
                                        .opacity(0.7)
                                }
                            }
                        }
                        .padding(.horizontal, 12)
                        .padding(.vertical, 7)
                        .background(isSelected ? vm.accentTheme.accentColor.opacity(0.22) : Color.white.opacity(0.08))
                        .foregroundStyle(.white)
                        .clipShape(Capsule())
                        .overlay(
                            Capsule().stroke(
                                isSelected ? vm.accentTheme.accentColor.opacity(0.5) : Color.white.opacity(0.12),
                                lineWidth: 1
                            )
                        )
                        .onTapGesture { vm.selectCity(city) }
                    }
                }
            }

            // Action buttons row
            HStack(spacing: 10) {
                Button { showSearch = true } label: {
                    Label("Search", systemImage: "magnifyingglass")
                        .font(.caption.weight(.semibold))
                        .padding(.horizontal, 12)
                        .padding(.vertical, 8)
                        .background(.ultraThinMaterial, in: Capsule())
                }

                Button { vm.requestGPSLocation() } label: {
                    Image(systemName: "location.fill")
                        .font(.caption.bold())
                        .padding(9)
                        .background(.ultraThinMaterial, in: Circle())
                }

                Button { vm.toggleUnit() } label: {
                    Text(vm.useFahrenheit ? "°F" : "°C")
                        .font(.caption.bold())
                        .padding(.horizontal, 12)
                        .padding(.vertical, 8)
                        .background(.ultraThinMaterial, in: Capsule())
                }

                Spacer()

                if vm.isLoading {
                    ProgressView().tint(.white)
                } else {
                    Button { Task { await vm.refresh() } } label: {
                        Image(systemName: "arrow.clockwise")
                            .font(.caption.bold())
                            .padding(9)
                            .background(.ultraThinMaterial, in: Circle())
                    }
                }

                // Settings gear ⚙️
                Button { showSettings = true } label: {
                    Image(systemName: "gearshape.fill")
                        .font(.caption.bold())
                        .padding(9)
                        .background(.ultraThinMaterial, in: Circle())
                }
            }
            .foregroundStyle(.white)
        }
    }

    // MARK: - Dashboard Scroll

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

    // MARK: - Hero Card

    private var heroCard: some View {
        let w     = vm.weather
        let temp  = w.formattedTemp(w.tempC,      useFahrenheit: vm.useFahrenheit)
        let high  = w.formattedTemp(w.highC,      useFahrenheit: vm.useFahrenheit)
        let low   = w.formattedTemp(w.lowC,       useFahrenheit: vm.useFahrenheit)
        let glow  = categoryGlowColor(w.category)

        return HStack(alignment: .center, spacing: 12) {
            VStack(alignment: .leading, spacing: 6) {
                Text(w.cityName)
                    .font(.title2.bold())
                    .foregroundStyle(.white)

                Text("\(temp)°")
                    .font(.system(size: 64, weight: .bold, design: .rounded))
                    .foregroundStyle(.white)
                    .contentTransition(.numericText())

                Text(w.conditionLabel)
                    .font(.headline.weight(.semibold))
                    .foregroundStyle(.white.opacity(0.9))

                HStack(spacing: 10) {
                    Text("H:\(high)°  L:\(low)°")
                    Text("•")
                    Text("Sunrise \(w.sunrise)")
                }
                .font(.caption)
                .foregroundStyle(.white.opacity(0.75))
            }

            Spacer()

            TimelineView(.periodic(from: .now, by: 0.55)) { context in
                let step  = Int(context.date.timeIntervalSince1970 / 0.55) % 3
                let asset = AtmosWeatherAPI.charAssetName(category: w.category, frameIndex: step)
                Image(asset)
                    .resizable()
                    .scaledToFit()
                    .frame(width: 112, height: 112)
                    .shadow(color: .black.opacity(0.35), radius: 14, y: 8)
            }
        }
        .padding(18)
        .background(.ultraThinMaterial.opacity(0.85), in: RoundedRectangle(cornerRadius: 26, style: .continuous))
        // Glow border matching weather category
        .overlay(
            RoundedRectangle(cornerRadius: 26, style: .continuous)
                .stroke(glow.opacity(0.55), lineWidth: 1.5)
        )
        .shadow(color: glow.opacity(0.25), radius: 18, x: 0, y: 6)
    }

    private func categoryGlowColor(_ category: String) -> Color {
        switch category {
        case "sunny":          return Color(red: 1.0,  green: 0.85, blue: 0.30)
        case "rainy":          return Color(red: 0.40, green: 0.70, blue: 1.0)
        case "stormy":         return Color(red: 0.60, green: 0.40, blue: 1.0)
        case "snowy":          return Color(red: 0.80, green: 0.95, blue: 1.0)
        case "cloudy":         return Color(red: 0.70, green: 0.75, blue: 0.85)
        case "night":          return Color(red: 0.55, green: 0.55, blue: 0.90)
        default:               return vm.accentTheme.accentColor
        }
    }

    // MARK: - Hourly Card

    private var hourlyCard: some View {
        VStack(alignment: .leading, spacing: 10) {
            Label("HOURLY FORECAST", systemImage: "clock")
                .font(.caption.bold())
                .foregroundStyle(.white.opacity(0.7))

            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 10) {
                    ForEach(vm.weather.hourly) { item in
                        VStack(spacing: 8) {
                            Text(item.label)
                                .font(.caption2.weight(.medium))
                                .foregroundStyle(.white.opacity(0.75))
                            Image(systemName: AtmosWeatherAPI.sfSymbol(for: item.weatherCode, isDay: item.isDay))
                                .symbolRenderingMode(.multicolor)
                                .font(.body)
                            Text("\(vm.weather.formattedTemp(item.tempC, useFahrenheit: vm.useFahrenheit))°")
                                .font(.subheadline.bold())
                                .foregroundStyle(.white)
                        }
                        .frame(width: 56)
                        .padding(.vertical, 8)
                        .background(Color.white.opacity(0.08), in: RoundedRectangle(cornerRadius: 14, style: .continuous))
                    }
                }
            }
        }
        .padding(16)
        .background(.ultraThinMaterial.opacity(0.8), in: RoundedRectangle(cornerRadius: 22, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 22, style: .continuous)
                .stroke(Color.white.opacity(0.14), lineWidth: 1)
        )
    }

    // MARK: - Bento Metrics

    private var bentoMetrics: some View {
        let w      = vm.weather
        let feels  = w.formattedTemp(w.feelsLikeC, useFahrenheit: vm.useFahrenheit)
        let aqi    = w.airQuality?.usAqi ?? 0
        let aqiColor = aqiAccentColor(aqi)
        return LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
            // AQI tile with coloured indicator
            metricTile(
                title: "AIR QUALITY",
                value: "\(aqi)",
                sub: w.airQuality?.label ?? "Good",
                icon: "aqi.medium",
                accent: aqiColor
            )
            metricTile(title: "FEELS LIKE", value: "\(feels)°",  sub: "Humidity \(w.humidity)%",           icon: "thermometer.medium",   accent: vm.accentTheme.accentColor)
            metricTile(title: "WIND",        value: "\(Int(w.windKmh.rounded())) km/h", sub: "UV Index \(String(format: "%.1f", w.uvIndex))", icon: "wind", accent: vm.accentTheme.accentColor)
            metricTile(title: "SUNSET",      value: w.sunset,    sub: "Sunrise \(w.sunrise)",              icon: "sunset.fill",           accent: Color(red: 1.0, green: 0.68, blue: 0.25))
        }
    }

    private func aqiAccentColor(_ aqi: Int) -> Color {
        switch aqi {
        case 0...50:   return Color(red: 0.30, green: 0.90, blue: 0.45)
        case 51...100: return Color(red: 0.98, green: 0.80, blue: 0.20)
        case 101...150: return Color(red: 1.00, green: 0.55, blue: 0.15)
        case 151...200: return Color(red: 0.95, green: 0.25, blue: 0.25)
        default:        return Color(red: 0.70, green: 0.10, blue: 0.35)
        }
    }

    private func metricTile(title: String, value: String, sub: String, icon: String, accent: Color) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            Label(title, systemImage: icon)
                .font(.caption2.bold())
                .foregroundStyle(.white.opacity(0.7))
            Text(value)
                .font(.title3.bold())
                .foregroundStyle(.white)
            Text(sub)
                .font(.caption)
                .foregroundStyle(.white.opacity(0.75))
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(14)
        .background(.ultraThinMaterial.opacity(0.8), in: RoundedRectangle(cornerRadius: 20, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 20, style: .continuous)
                .stroke(accent.opacity(0.30), lineWidth: 1)
        )
    }

    // MARK: - Daily Card

    private var dailyCard: some View {
        VStack(alignment: .leading, spacing: 10) {
            Label("7-DAY FORECAST", systemImage: "calendar")
                .font(.caption.bold())
                .foregroundStyle(.white.opacity(0.7))

            ForEach(vm.weather.daily) { day in
                HStack {
                    Text(day.dayLabel)
                        .font(.subheadline.weight(.semibold))
                        .foregroundStyle(.white)
                        .frame(width: 56, alignment: .leading)

                    Image(systemName: AtmosWeatherAPI.sfSymbol(for: day.weatherCode, isDay: true))
                        .symbolRenderingMode(.multicolor)
                        .frame(width: 28)

                    if day.precipProb > 0 {
                        Text("\(day.precipProb)%")
                            .font(.caption2.bold())
                            .foregroundStyle(Color.cyan.opacity(0.9))
                            .frame(width: 34, alignment: .leading)
                    } else {
                        Spacer().frame(width: 34)
                    }

                    Spacer()

                    Text("\(vm.weather.formattedTemp(day.lowC,  useFahrenheit: vm.useFahrenheit))°")
                        .font(.subheadline)
                        .foregroundStyle(.white.opacity(0.65))
                        .frame(width: 34, alignment: .trailing)

                    Text("\(vm.weather.formattedTemp(day.highC, useFahrenheit: vm.useFahrenheit))°")
                        .font(.subheadline.bold())
                        .foregroundStyle(.white)
                        .frame(width: 34, alignment: .trailing)
                }
                .padding(.vertical, 4)
            }
        }
        .padding(16)
        .background(.ultraThinMaterial.opacity(0.8), in: RoundedRectangle(cornerRadius: 22, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 22, style: .continuous)
                .stroke(Color.white.opacity(0.14), lineWidth: 1)
        )
    }

    // MARK: - Widget Preview (fixed "Couldn't add widget" issue — renders our own views)

    private var widgetPreviewScroll: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 20) {
                VStack(spacing: 4) {
                    Text("WidgetKit Previews")
                        .font(.headline.bold())
                        .foregroundStyle(.white)
                    Text("Live previews of your home-screen widgets")
                        .font(.caption)
                        .foregroundStyle(.white.opacity(0.55))
                }
                .padding(.top, 4)

                TimelineView(.periodic(from: .now, by: 0.7)) { context in
                    let frame = Int(context.date.timeIntervalSince1970 / 0.7) % 3
                    let entry = AtmosWeatherEntry(
                        date: context.date,
                        frameIndex: frame,
                        data: vm.weather,
                        useFahrenheit: vm.useFahrenheit
                    )
                    VStack(spacing: 18) {
                        widgetPreviewCard(title: "Small  2×2", width: 158, height: 158) {
                            AtmosWidgetPreviewBody(entry: entry, style: .small)
                        }
                        widgetPreviewCard(title: "Medium  4×2", width: 338, height: 158) {
                            AtmosWidgetPreviewBody(entry: entry, style: .medium)
                        }
                        widgetPreviewCard(title: "Large  4×4", width: 338, height: 322) {
                            AtmosWidgetPreviewBody(entry: entry, style: .large)
                        }
                    }
                }

                // Info banner
                HStack(spacing: 10) {
                    Image(systemName: "info.circle.fill")
                        .foregroundStyle(vm.accentTheme.accentColor)
                    Text("Add Atmos widgets from your iPhone Home Screen → long-press → Widgets → Atmos.")
                        .font(.caption)
                        .foregroundStyle(.white.opacity(0.7))
                        .fixedSize(horizontal: false, vertical: true)
                }
                .padding(14)
                .background(.ultraThinMaterial.opacity(0.6), in: RoundedRectangle(cornerRadius: 16, style: .continuous))
                .padding(.horizontal, 4)
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 32)
        }
    }

    private func widgetPreviewCard<Content: View>(title: String, width: CGFloat, height: CGFloat, @ViewBuilder content: () -> Content) -> some View {
        VStack(spacing: 8) {
            Text(title)
                .font(.caption.bold())
                .foregroundStyle(.white.opacity(0.6))
                .textCase(.uppercase)
                .tracking(0.6)

            content()
                .frame(width: width, height: height)
                .background(
                    LinearGradient(
                        colors: vm.accentTheme.gradientColors,
                        startPoint: .topLeading,
                        endPoint: .bottomTrailing
                    )
                )
                .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
                .overlay(
                    RoundedRectangle(cornerRadius: 24, style: .continuous)
                        .stroke(vm.accentTheme.accentColor.opacity(0.35), lineWidth: 1.5)
                )
                .shadow(color: vm.accentTheme.accentColor.opacity(0.15), radius: 20, y: 8)
        }
    }

    // MARK: - City Search Sheet

    private var citySearchSheet: some View {
        NavigationStack {
            List {
                if vm.isSearching {
                    ProgressView("Searching cities...")
                } else {
                    ForEach(vm.searchResults) { city in
                        Button {
                            vm.selectCity(city)
                            showSearch = false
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
                text: Binding(
                    get: { vm.searchQuery },
                    set: { vm.updateSearchQuery($0) }
                ),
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

// MARK: - Animated Backdrop (theme-aware)

private struct AtmosBackdropView: View {
    let category: String
    let theme: AtmosTheme

    private var colors: [Color] {
        // Blend weather category tint with the user's chosen theme base
        switch category {
        case "sunny":
            return [Color(red: 0.16, green: 0.34, blue: 0.56).blended(with: theme.gradientColors[0], ratio: 0.45),
                    Color(red: 0.07, green: 0.13, blue: 0.24).blended(with: theme.gradientColors[1], ratio: 0.45)]
        case "rainy", "stormy":
            return [Color(red: 0.10, green: 0.14, blue: 0.22).blended(with: theme.gradientColors[0], ratio: 0.30),
                    Color(red: 0.03, green: 0.05, blue: 0.09).blended(with: theme.gradientColors[1], ratio: 0.30)]
        case "snowy":
            return [Color(red: 0.18, green: 0.28, blue: 0.42).blended(with: theme.gradientColors[0], ratio: 0.35),
                    Color(red: 0.07, green: 0.11, blue: 0.18).blended(with: theme.gradientColors[1], ratio: 0.35)]
        default:
            return theme.gradientColors
        }
    }

    var body: some View {
        TimelineView(.animation(minimumInterval: 1.0 / 24.0)) { context in
            let t = context.date.timeIntervalSinceReferenceDate
            ZStack {
                LinearGradient(colors: colors, startPoint: .topLeading, endPoint: .bottomTrailing)
                Canvas { ctx, size in
                    for i in 0..<24 {
                        let seed = Double(i) * 1.37
                        let x = ((sin(seed * 3.1 + t * 0.12) * 0.5) + 0.5) * size.width
                        let y = ((cos(seed * 2.3 + t * 0.09) * 0.5) + 0.5) * size.height
                        let r = category == "rainy" ? 2.0 : 2.5 + sin(seed + t) * 1.2
                        ctx.fill(
                            Path(ellipseIn: CGRect(x: x, y: y, width: r, height: r)),
                            with: .color(.white.opacity(category == "night" ? 0.35 : 0.16))
                        )
                    }
                }
            }
        }
    }
}

// MARK: - Color blending helper

private extension Color {
    func blended(with other: Color, ratio: Double) -> Color {
        let r = min(max(ratio, 0), 1)
        guard let c1 = UIColor(self).cgColor.components,
              let c2 = UIColor(other).cgColor.components else { return self }
        func ch(_ a: [CGFloat], _ b: [CGFloat], _ i: Int) -> Double {
            let ai = i < a.count ? Double(a[i]) : 0
            let bi = i < b.count ? Double(b[i]) : 0
            return ai * (1 - r) + bi * r
        }
        return Color(red: ch(c1, c2, 0), green: ch(c1, c2, 1), blue: ch(c1, c2, 2))
    }
}
