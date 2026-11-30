import AppIntents
import WidgetKit

struct RefreshAtmosWidgetIntent: AppIntent {
    static var title: LocalizedStringResource = "Refresh Weather"
    static var description = IntentDescription("Fetches the latest live weather for the selected city.")

    func perform() async throws -> some IntentResult {
        let city = AtmosSharedStore.loadSelectedCity()
        if let fresh = try? await AtmosWeatherAPI.fetchWeather(for: city) {
            AtmosSharedStore.saveWeather(fresh)
        }
        WidgetCenter.shared.reloadAllTimelines()
        return .result()
    }
}

struct CycleAtmosCityIntent: AppIntent {
    static var title: LocalizedStringResource = "Next Saved City"
    static var description = IntentDescription("Switches the widget to the next saved city.")

    func perform() async throws -> some IntentResult {
        let cities = AtmosSharedStore.loadCities()
        guard !cities.isEmpty else { return .result() }
        let current = AtmosSharedStore.loadSelectedCity()
        let nextIdx = ((cities.firstIndex(of: current) ?? 0) + 1) % cities.count
        let nextCity = cities[nextIdx]
        AtmosSharedStore.saveSelectedCity(nextCity)
        if let fresh = try? await AtmosWeatherAPI.fetchWeather(for: nextCity) {
            AtmosSharedStore.saveWeather(fresh)
        }
        WidgetCenter.shared.reloadAllTimelines()
        return .result()
    }
}

