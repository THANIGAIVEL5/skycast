import SwiftUI
import WidgetKit

struct AtmosDashboardView: View {
    @StateObject private var vm = AtmosAppViewModel()
    @State private var selectedTab: AtmosTab = .dashboard
    @State private var showSearch = false

    enum AtmosTab: String, CaseIterable {
        case dashboard = "Dashboard"
        case orb3D = "3D Orb"
        case widgets = "Widgets"
    }

    var body: some View {
        ZStack {
            AtmosBackdropView(category: vm.weather.category)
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
        .task {
            await vm.refresh()
        }
        .onOpenURL { _ in
            let stored = AtmosSharedStore.loadSelectedCity()
            vm.selectCity(stored)
        }
        .sheet(isPresented: $showSearch) {
            citySearchSheet
        }
    }

    private var headerBar: some View {
        VStack(spacing: 10) {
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
                        .background(isSelected ? Color.white.opacity(0.22) : Color.white.opacity(0.08))
                        .foregroundStyle(.white)
                        .clipShape(Capsule())
                        .overlay(
                            Capsule().stroke(Color.white.opacity(isSelected ? 0.35 : 0.12), lineWidth: 1)
                        )
                        .onTapGesture {
                            vm.selectCity(city)
                        }
                    }
                }
            }

            HStack(spacing: 10) {
                Button {
                    showSearch = true
                } label: {
                    Label("Search", systemImage: "magnifyingglass")
                        .font(.caption.weight(.semibold))
                        .padding(.horizontal, 12)
                        .padding(.vertical, 8)
                        .background(.ultraThinMaterial, in: Capsule())
                }

                Button {
                    vm.requestGPSLocation()
                } label: {
                    Image(systemName: "location.fill")
                        .font(.caption.bold())
                        .padding(9)
                        .background(.ultraThinMaterial, in: Circle())
                }

                Button {
                    vm.toggleUnit()
                } label: {
                    Text(vm.useFahrenheit ? "°F" : "°C")
                        .font(.caption.bold())
                        .padding(.horizontal, 12)
                        .padding(.vertical, 8)
                        .background(.ultraThinMaterial, in: Capsule())
                }

                Spacer()

                if vm.isLoading {
                    ProgressView()
                        .tint(.white)
                } else {
                    Button {
                        Task { await vm.refresh() }
                    } label: {
                        Image(systemName: "arrow.clockwise")
                            .font(.caption.bold())
                            .padding(9)
                            .background(.ultraThinMaterial, in: Circle())
                    }
                }
            }
            .foregroundStyle(.white)
        }
    }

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
        .refreshable {
            await vm.refresh()
        }
    }

    private var heroCard: some View {
        let w = vm.weather
        let temp = w.formattedTemp(w.tempC, useFahrenheit: vm.useFahrenheit)
        let high = w.formattedTemp(w.highC, useFahrenheit: vm.useFahrenheit)
        let low = w.formattedTemp(w.lowC, useFahrenheit: vm.useFahrenheit)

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
                let step = Int(context.date.timeIntervalSince1970 / 0.55) % 3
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
        .overlay(
            RoundedRectangle(cornerRadius: 26, style: .continuous)
                .stroke(Color.white.opacity(0.18), lineWidth: 1)
        )
    }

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

    private var bentoMetrics: some View {
        let w = vm.weather
        let feels = w.formattedTemp(w.feelsLikeC, useFahrenheit: vm.useFahrenheit)
        return LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
            metricTile(title: "AIR QUALITY", value: "\(w.airQuality?.usAqi ?? 0)", sub: w.airQuality?.label ?? "Good", icon: "aqi.medium")
            metricTile(title: "FEELS LIKE", value: "\(feels)°", sub: "Humidity \(w.humidity)%", icon: "thermometer.medium")
            metricTile(title: "WIND", value: "\(Int(w.windKmh.rounded())) km/h", sub: "UV Index \(String(format: "%.1f", w.uvIndex))", icon: "wind")
            metricTile(title: "SUNSET", value: w.sunset, sub: "Sunrise \(w.sunrise)", icon: "sunset.fill")
        }
    }

    private func metricTile(title: String, value: String, sub: String, icon: String) -> some View {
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
                .stroke(Color.white.opacity(0.14), lineWidth: 1)
        )
    }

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

                    Text("\(vm.weather.formattedTemp(day.lowC, useFahrenheit: vm.useFahrenheit))°")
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

    private var widgetPreviewScroll: some View {
        ScrollView(showsIndicators: false) {
            VStack(spacing: 16) {
                Text("WidgetKit Live Previews")
                    .font(.headline)
                    .foregroundStyle(.white)

                TimelineView(.periodic(from: .now, by: 0.7)) { context in
                    let frame = Int(context.date.timeIntervalSince1970 / 0.7) % 3
                    let entry = AtmosWeatherEntry(date: context.date, frameIndex: frame, data: vm.weather, useFahrenheit: vm.useFahrenheit)

                    VStack(spacing: 14) {
                        widgetPreviewCard(title: "Small (2×2)", width: 170, height: 170) {
                            AtmosWidgetPreviewBody(entry: entry, style: .small)
                        }
                        widgetPreviewCard(title: "Medium (4×2)", width: 336, height: 162) {
                            AtmosWidgetPreviewBody(entry: entry, style: .medium)
                        }
                        widgetPreviewCard(title: "Large (4×4)", width: 336, height: 320) {
                            AtmosWidgetPreviewBody(entry: entry, style: .large)
                        }
                    }
                }
            }
            .padding(16)
        }
    }

    private func widgetPreviewCard<Content: View>(title: String, width: CGFloat, height: CGFloat, @ViewBuilder content: () -> Content) -> some View {
        VStack(spacing: 6) {
            Text(title)
                .font(.caption.bold())
                .foregroundStyle(.white.opacity(0.75))
            content()
                .frame(width: width, height: height)
                .background(
                    LinearGradient(
                        colors: [Color(red: 0.17, green: 0.21, blue: 0.28), Color(red: 0.04, green: 0.07, blue: 0.12)],
                        startPoint: .topLeading,
                        endPoint: .bottomTrailing
                    )
                )
                .clipShape(RoundedRectangle(cornerRadius: 24, style: .continuous))
                .overlay(
                    RoundedRectangle(cornerRadius: 24, style: .continuous)
                        .stroke(Color.white.opacity(0.18), lineWidth: 1)
                )
        }
    }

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
            .searchable(text: Binding(
                get: { vm.searchQuery },
                set: { vm.updateSearchQuery($0) }
            ), prompt: "Search city name")
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Close") { showSearch = false }
                }
            }
        }
    }
}

private struct AtmosBackdropView: View {
    let category: String

    private var colors: [Color] {
        switch category {
        case "sunny":
            return [Color(red: 0.16, green: 0.34, blue: 0.56), Color(red: 0.07, green: 0.13, blue: 0.24)]
        case "rainy", "stormy":
            return [Color(red: 0.10, green: 0.14, blue: 0.22), Color(red: 0.03, green: 0.05, blue: 0.09)]
        case "snowy":
            return [Color(red: 0.18, green: 0.28, blue: 0.42), Color(red: 0.07, green: 0.11, blue: 0.18)]
        default:
            return [Color(red: 0.08, green: 0.11, blue: 0.20), Color(red: 0.03, green: 0.05, blue: 0.10)]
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
