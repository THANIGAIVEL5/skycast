import SwiftUI
import WidgetKit

struct AtmosDashboardView: View {
    @ObservedObject var vm: AtmosAppViewModel
    @Environment(\.colorScheme) private var colorScheme
    @State private var selectedTab: AtmosTab = .dashboard
    @State private var showSearch   = false
    @State private var showSettings = false
    @State private var isLowPower   = ProcessInfo.processInfo.isLowPowerModeEnabled

    enum AtmosTab: String, CaseIterable {
        case dashboard = "Dashboard"
        case orb3D     = "3D Orb"
        case widgets   = "Widgets"
    }

    private var isDark: Bool { colorScheme == .dark }
    private var primaryText: Color { isDark ? .white : Color(red: 0.08, green: 0.11, blue: 0.18) }
    private var secondaryText: Color { isDark ? .white.opacity(0.70) : Color(red: 0.24, green: 0.30, blue: 0.42) }
    private var cardBorder: Color { isDark ? Color.white.opacity(0.14) : Color.white.opacity(0.80) }
    private var currentTheme: AtmosTheme { vm.accentTheme }
    private var accent: Color { currentTheme.accentColor(for: colorScheme) }

    var body: some View {
        let theme = currentTheme
        return ZStack {
            AtmosBackdropView(category: vm.weather.category, theme: theme, colorScheme: colorScheme, isLowPower: isLowPower)
                .ignoresSafeArea()

            VStack(spacing: 0) {
                headerBar
                    .padding(.horizontal, 12)
                    .padding(.top, 0)
                    .padding(.bottom, 6)

                Picker("View", selection: $selectedTab.animation(.spring(response: 0.24, dampingFraction: 0.84))) {
                    ForEach(AtmosTab.allCases, id: \.self) { tab in
                        Text(tab.rawValue).tag(tab)
                    }
                }
                .pickerStyle(.segmented)
                .padding(.horizontal, 12)
                .padding(.bottom, 6)

                if let error = vm.errorMessage {
                    HStack(spacing: 8) {
                        Image(systemName: "exclamationmark.triangle.fill")
                            .foregroundStyle(.orange)
                        Text(error)
                            .font(.caption.weight(.medium))
                            .foregroundStyle(primaryText)
                        Spacer()
                        Button {
                            vm.errorMessage = nil
                        } label: {
                            Image(systemName: "xmark")
                                .font(.caption2.bold())
                                .foregroundStyle(secondaryText)
                        }
                    }
                    .padding(.horizontal, 12)
                    .padding(.vertical, 8)
                    .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                    .padding(.horizontal, 16)
                    .padding(.bottom, 8)
                }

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
        .onReceive(NotificationCenter.default.publisher(for: .NSProcessInfoPowerStateDidChange)) { _ in
            isLowPower = ProcessInfo.processInfo.isLowPowerModeEnabled
        }
        .onOpenURL { _ in vm.selectCity(AtmosSharedStore.loadSelectedCity()) }
        .sheet(isPresented: $showSearch)   { citySearchSheet }
        .sheet(isPresented: $showSettings) { AtmosSettingsView(vm: vm) }
    }

    // MARK: - Header

    private var headerBar: some View {
        let acc = accent
        return VStack(spacing: 10) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 8) {
                    ForEach(vm.savedCities) { city in
                        cityPill(city, accent: acc)
                    }
                }
            }
            HStack(spacing: 10) {
                Button { showSearch = true } label: {
                    Label("Search", systemImage: "magnifyingglass")
                        .font(.caption.weight(.semibold))
                        .padding(.horizontal, 12).padding(.vertical, 8)
                        .background(.ultraThinMaterial, in: Capsule())
                        .overlay(Capsule().stroke(cardBorder, lineWidth: 0.8))
                }
                Button { vm.requestGPSLocation() } label: {
                    Image(systemName: "location.fill")
                        .font(.caption.bold()).padding(9)
                        .background(.ultraThinMaterial, in: Circle())
                        .overlay(Circle().stroke(cardBorder, lineWidth: 0.8))
                }
                Button { vm.toggleUnit() } label: {
                    Text(vm.useFahrenheit ? "°F" : "°C")
                        .font(.caption.bold()).padding(.horizontal, 12).padding(.vertical, 8)
                        .background(.ultraThinMaterial, in: Capsule())
                        .overlay(Capsule().stroke(cardBorder, lineWidth: 0.8))
                }
                Spacer()
                if vm.isLoading {
                    ProgressView().tint(primaryText)
                } else {
                    Button { Task { await vm.refresh() } } label: {
                        Image(systemName: "arrow.clockwise")
                            .font(.caption.bold()).padding(9)
                            .background(.ultraThinMaterial, in: Circle())
                            .overlay(Circle().stroke(cardBorder, lineWidth: 0.8))
                    }
                }
                Button { showSettings = true } label: {
                    Image(systemName: "gearshape.fill")
                        .font(.caption.bold()).padding(9)
                        .foregroundStyle(acc)
                        .background(.ultraThinMaterial, in: Circle())
                        .overlay(Circle().stroke(acc.opacity(0.45), lineWidth: 1))
                }
                .accessibilityLabel("Settings")
            }
            .foregroundStyle(primaryText)
        }
    }

    private func cityPill(_ city: SavedCity, accent: Color) -> some View {
        let isSelected = city == vm.selectedCity
        let unselectedBg = isDark ? Color.white.opacity(0.08) : Color.white.opacity(0.45)
        return HStack(spacing: 6) {
            Text(city.name).font(.subheadline.weight(.semibold))
            if vm.savedCities.count > 1 {
                Button { vm.removeCity(city) } label: {
                    Image(systemName: "xmark").font(.caption2.bold()).opacity(0.7)
                }
            }
        }
        .padding(.horizontal, 12).padding(.vertical, 7)
        .background(isSelected ? accent.opacity(isDark ? 0.24 : 0.18) : unselectedBg)
        .foregroundStyle(primaryText)
        .clipShape(Capsule())
        .overlay(Capsule().stroke(isSelected ? accent.opacity(0.65) : cardBorder, lineWidth: 1))
        .onTapGesture { vm.selectCity(city) }
    }

    // MARK: - Dashboard

    private var dashboardScroll: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 10) {
                heroCard
                hourlyCard
                bentoMetrics
                dailyCard
            }
            .padding(.horizontal, 12)
            .padding(.bottom, 16)
            .animation(.spring(response: 0.24, dampingFraction: 0.84), value: vm.weather.cityName)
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
                Text(w.cityName).font(.title2.bold()).foregroundStyle(primaryText)
                Text("\(temp)°")
                    .font(.system(size: 64, weight: .bold, design: .rounded))
                    .foregroundStyle(primaryText)
                    .contentTransition(.numericText())
                Text(w.conditionLabel)
                    .font(.headline.weight(.semibold))
                    .foregroundStyle(primaryText.opacity(0.88))
                HStack(spacing: 10) {
                    Text("H:\(high)°  L:\(low)°")
                    Text("•")
                    Text("Sunrise \(w.sunrise)")
                }
                .font(.caption).foregroundStyle(secondaryText)
            }
            Spacer()
            TimelineView(.periodic(from: .now, by: isLowPower ? 1.6 : 0.55)) { ctx in
                let step = Int(ctx.date.timeIntervalSince1970 / (isLowPower ? 1.6 : 0.55)) % 3
                Image(AtmosWeatherAPI.charAssetName(category: w.category, frameIndex: step))
                    .resizable().scaledToFit()
                    .frame(width: 112, height: 112)
                    .shadow(color: .black.opacity(isDark ? (isLowPower ? 0.18 : 0.35) : 0.14), radius: isLowPower ? 4 : 14, y: isLowPower ? 3 : 8)
            }
        }
        .padding(14)
        .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 24, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 24, style: .continuous)
                .stroke(glow.opacity(isDark ? 0.55 : 0.65), lineWidth: 1.5)
        )
        .shadow(color: glow.opacity(isDark ? 0.25 : 0.18), radius: 14, x: 0, y: 5)
    }

    private func glowColor(for category: String) -> Color {
        switch category {
        case "sunny":  return Color(red: 0.96, green: 0.72, blue: 0.18)
        case "rainy":  return Color(red: 0.28, green: 0.60, blue: 0.96)
        case "stormy": return Color(red: 0.55, green: 0.35, blue: 0.95)
        case "snowy":  return Color(red: 0.45, green: 0.78, blue: 0.96)
        case "cloudy": return Color(red: 0.56, green: 0.64, blue: 0.78)
        case "night":  return Color(red: 0.48, green: 0.50, blue: 0.88)
        default:       return accent
        }
    }

    private var hourlyCard: some View {
        let chipBg = isDark ? Color.white.opacity(0.08) : Color.white.opacity(0.50)
        return VStack(alignment: .leading, spacing: 10) {
            Label("HOURLY FORECAST", systemImage: "clock")
                .font(.caption.bold()).foregroundStyle(secondaryText)
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 10) {
                    ForEach(vm.weather.hourly) { item in
                        VStack(spacing: 8) {
                            Text(item.label)
                                .font(.caption2.weight(.medium)).foregroundStyle(secondaryText)
                            Image(systemName: AtmosWeatherAPI.sfSymbol(for: item.weatherCode, isDay: item.isDay))
                                .symbolRenderingMode(.multicolor).font(.body)
                            Text("\(vm.weather.formattedTemp(item.tempC, useFahrenheit: vm.useFahrenheit))°")
                                .font(.subheadline.bold()).foregroundStyle(primaryText)
                        }
                        .frame(width: 56).padding(.vertical, 8)
                        .background(chipBg, in: RoundedRectangle(cornerRadius: 14, style: .continuous))
                    }
                }
            }
        }
        .padding(16)
        .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 22, style: .continuous))
        .overlay(RoundedRectangle(cornerRadius: 22, style: .continuous).stroke(cardBorder, lineWidth: 1))
    }

    private var bentoMetrics: some View {
        let w      = vm.weather
        let feels  = w.formattedTemp(w.feelsLikeC, useFahrenheit: vm.useFahrenheit)
        let aqi    = w.airQuality?.usAqi ?? 0
        let aqiCol = aqiColor(aqi)
        let acc    = accent
        let sun    = Color(red: 0.95, green: 0.58, blue: 0.16)

        return LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
            aqiTile(aqi: aqi, label: w.airQuality?.label ?? "Good", color: aqiCol)
            metricTile("FEELS LIKE",  value: "\(feels)°",                       sub: "Humidity \(w.humidity)%",                        icon: "thermometer.medium", accent: acc)
            metricTile("WIND",        value: "\(Int(w.windKmh.rounded())) km/h", sub: "UV Index \(String(format: "%.1f", w.uvIndex))", icon: "wind",               accent: acc)
            metricTile("SUNSET",      value: w.sunset,                          sub: "Sunrise \(w.sunrise)",                           icon: "sunset.fill",        accent: sun)
        }
    }

    private func aqiTile(aqi: Int, label: String, color: Color) -> some View {
        let progress = min(max(Double(aqi) / 200.0, 0.06), 1.0)
        return VStack(alignment: .leading, spacing: 6) {
            Label("AIR QUALITY", systemImage: "aqi.medium")
                .font(.caption2.bold()).foregroundStyle(secondaryText)
            HStack(alignment: .firstTextBaseline, spacing: 6) {
                Text("\(aqi)").font(.title3.bold()).foregroundStyle(primaryText)
                Text(label).font(.caption.weight(.semibold)).foregroundStyle(color)
            }
            GeometryReader { geo in
                ZStack(alignment: .leading) {
                    Capsule()
                        .fill(isDark ? Color.white.opacity(0.12) : Color.black.opacity(0.08))
                    Capsule()
                        .fill(color)
                        .frame(width: geo.size.width * progress)
                }
            }
            .frame(height: 5)
            .padding(.top, 2)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(14)
        .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 20, style: .continuous))
        .overlay(RoundedRectangle(cornerRadius: 20, style: .continuous).stroke(color.opacity(0.35), lineWidth: 1))
    }

    private func aqiColor(_ aqi: Int) -> Color {
        switch aqi {
        case 0...50:    return Color(red: 0.22, green: 0.78, blue: 0.40)
        case 51...100:  return Color(red: 0.92, green: 0.70, blue: 0.12)
        case 101...150: return Color(red: 0.96, green: 0.50, blue: 0.12)
        case 151...200: return Color(red: 0.90, green: 0.22, blue: 0.22)
        default:        return Color(red: 0.68, green: 0.12, blue: 0.36)
        }
    }

    private func metricTile(_ title: String, value: String, sub: String,
                            icon: String, accent: Color) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            Label(title, systemImage: icon)
                .font(.caption2.bold()).foregroundStyle(secondaryText)
            Text(value).font(.title3.bold()).foregroundStyle(primaryText)
            Text(sub).font(.caption).foregroundStyle(secondaryText)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(14)
        .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 20, style: .continuous))
        .overlay(RoundedRectangle(cornerRadius: 20, style: .continuous).stroke(accent.opacity(0.32), lineWidth: 1))
    }

    private var dailyCard: some View {
        let weekMin = vm.weather.daily.map(\.lowC).min() ?? 0
        let weekMax = vm.weather.daily.map(\.highC).max() ?? 35
        let span = max(weekMax - weekMin, 1)

        return VStack(alignment: .leading, spacing: 10) {
            Label("7-DAY FORECAST", systemImage: "calendar")
                .font(.caption.bold()).foregroundStyle(secondaryText)
            ForEach(vm.weather.daily) { day in
                let lowFrac  = (day.lowC - weekMin) / span
                let highFrac = (day.highC - weekMin) / span
                HStack(spacing: 8) {
                    Text(day.dayLabel).font(.subheadline.weight(.semibold))
                        .foregroundStyle(primaryText).frame(width: 50, alignment: .leading)
                    Image(systemName: AtmosWeatherAPI.sfSymbol(for: day.weatherCode, isDay: true))
                        .symbolRenderingMode(.multicolor).frame(width: 24)
                    if day.precipProb > 0 {
                        Text("\(day.precipProb)%").font(.caption2.bold())
                            .foregroundStyle(isDark ? Color.cyan.opacity(0.9) : Color.blue)
                            .frame(width: 32, alignment: .leading)
                    } else {
                        Spacer().frame(width: 32)
                    }

                    Text("\(vm.weather.formattedTemp(day.lowC, useFahrenheit: vm.useFahrenheit))°")
                        .font(.subheadline).foregroundStyle(secondaryText)
                        .frame(width: 32, alignment: .trailing)

                    GeometryReader { geo in
                        let barStart = geo.size.width * lowFrac
                        let barWidth = max(geo.size.width * (highFrac - lowFrac), 8)
                        ZStack(alignment: .leading) {
                            Capsule()
                                .fill(isDark ? Color.white.opacity(0.12) : Color.black.opacity(0.08))
                            Capsule()
                                .fill(LinearGradient(
                                    colors: [Color.cyan, Color.orange],
                                    startPoint: .leading, endPoint: .trailing))
                                .frame(width: barWidth)
                                .offset(x: barStart)
                        }
                    }
                    .frame(height: 5)

                    Text("\(vm.weather.formattedTemp(day.highC, useFahrenheit: vm.useFahrenheit))°")
                        .font(.subheadline.bold()).foregroundStyle(primaryText)
                        .frame(width: 32, alignment: .trailing)
                }
                .padding(.vertical, 4)
            }
        }
        .padding(16)
        .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 22, style: .continuous))
        .overlay(RoundedRectangle(cornerRadius: 22, style: .continuous).stroke(cardBorder, lineWidth: 1))
    }

    // MARK: - Widget Previews

    private var widgetPreviewScroll: some View {
        let acc  = accent
        // Widgets always use rich dark/midnight surfaces matching WidgetKit
        let grad = currentTheme.gradientColors(for: .dark)

        return ScrollView(showsIndicators: false) {
            VStack(spacing: 20) {
                VStack(spacing: 4) {
                    Text("WidgetKit Previews").font(.headline.bold()).foregroundStyle(primaryText)
                    Text("Live previews of your home-screen widgets")
                        .font(.caption).foregroundStyle(secondaryText)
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
                        .font(.caption).foregroundStyle(secondaryText)
                        .fixedSize(horizontal: false, vertical: true)
                }
                .padding(14)
                .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 16, style: .continuous))
                .overlay(RoundedRectangle(cornerRadius: 16, style: .continuous).stroke(cardBorder, lineWidth: 1))
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 32)
        }
    }

    private func widgetCard<C: View>(_ title: String, width: CGFloat, height: CGFloat,
                                     grad: [Color], accent: Color,
                                     @ViewBuilder content: () -> C) -> some View {
        VStack(spacing: 8) {
            Text(title).font(.caption.bold()).foregroundStyle(secondaryText)
            content()
                .frame(width: width, height: height)
                .background(LinearGradient(colors: grad,
                                           startPoint: .topLeading, endPoint: .bottomTrailing))
                .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
                .overlay(RoundedRectangle(cornerRadius: 24, style: .continuous)
                    .stroke(accent.opacity(0.45), lineWidth: 1.5))
                .shadow(color: accent.opacity(0.18), radius: 18, y: 8)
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
    let colorScheme: ColorScheme
    let isLowPower: Bool

    private var colors: [Color] {
        let base = theme.gradientColors(for: colorScheme)
        let t0 = base[0]
        let t1 = base[1]
        if colorScheme == .light {
            switch category {
            case "sunny":          return [blend(Color(red: 0.72, green: 0.87, blue: 0.99), t0, 0.45),
                                           blend(Color(red: 0.93, green: 0.97, blue: 1.00), t1, 0.45)]
            case "rainy","stormy": return [blend(Color(red: 0.74, green: 0.80, blue: 0.89), t0, 0.30),
                                           blend(Color(red: 0.89, green: 0.92, blue: 0.96), t1, 0.30)]
            case "snowy":          return [blend(Color(red: 0.82, green: 0.91, blue: 0.98), t0, 0.35),
                                           blend(Color(red: 0.95, green: 0.98, blue: 1.00), t1, 0.35)]
            default:               return base
            }
        }
        switch category {
        case "sunny":          return [blend(Color(red: 0.16, green: 0.34, blue: 0.56), t0, 0.4),
                                       blend(Color(red: 0.07, green: 0.13, blue: 0.24), t1, 0.4)]
        case "rainy","stormy": return [blend(Color(red: 0.10, green: 0.14, blue: 0.22), t0, 0.25),
                                       blend(Color(red: 0.03, green: 0.05, blue: 0.09), t1, 0.25)]
        case "snowy":          return [blend(Color(red: 0.18, green: 0.28, blue: 0.42), t0, 0.30),
                                       blend(Color(red: 0.07, green: 0.11, blue: 0.18), t1, 0.30)]
        default:               return base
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
        let particleOpacity = colorScheme == .light ? 0.32 : (category == "night" ? 0.35 : 0.16)
        TimelineView(.animation(minimumInterval: isLowPower ? 1.0 : nil, paused: isLowPower)) { ctx in
            let t = ctx.date.timeIntervalSinceReferenceDate
            ZStack {
                LinearGradient(colors: colors, startPoint: .topLeading, endPoint: .bottomTrailing)
                if !isLowPower {
                    Canvas { ctx, size in
                        for i in 0..<24 {
                            let seed = Double(i) * 1.37
                            let x = ((sin(seed * 3.1 + t * 0.12) * 0.5) + 0.5) * size.width
                            let y = ((cos(seed * 2.3 + t * 0.09) * 0.5) + 0.5) * size.height
                            let r = category == "rainy" ? 2.0 : 2.5 + sin(seed + t) * 1.2
                            ctx.fill(Path(ellipseIn: CGRect(x: x, y: y, width: r, height: r)),
                                     with: .color(.white.opacity(particleOpacity)))
                        }
                    }
                }
            }
        }
    }
}
