import Foundation
import CoreLocation
import WidgetKit
import SwiftUI

@MainActor
final class AtmosAppViewModel: NSObject, ObservableObject, CLLocationManagerDelegate {

    // MARK: - Weather state
    @Published var weather: AtmosWeatherData
    @Published var savedCities: [SavedCity]
    @Published var selectedCity: SavedCity
    @Published var useFahrenheit: Bool
    @Published var isLoading = false
    @Published var searchQuery = ""
    @Published var searchResults: [SavedCity] = []
    @Published var isSearching = false
    @Published var errorMessage: String?

    // MARK: - Settings state
    @Published var accentTheme: AtmosTheme {
        didSet { AtmosSharedStore.accentThemeRaw = accentTheme.rawValue }
    }
    @Published var appearanceMode: AppearanceMode {
        didSet { AtmosSharedStore.appearanceModeRaw = appearanceMode.rawValue }
    }

    var appColorScheme: ColorScheme? { appearanceMode.colorScheme }

    // MARK: - Private
    private let locationManager = CLLocationManager()
    private var searchTask: Task<Void, Never>?

    // MARK: - Init

    override init() {
        let initialCity = AtmosSharedStore.loadSelectedCity()
        self.selectedCity   = initialCity
        self.savedCities    = AtmosSharedStore.loadCities()
        self.useFahrenheit  = AtmosSharedStore.useFahrenheit
        self.weather        = AtmosSharedStore.loadWeather() ?? .sample
        self.accentTheme    = AtmosTheme(rawValue: AtmosSharedStore.accentThemeRaw)    ?? .midnight
        self.appearanceMode = AppearanceMode(rawValue: AtmosSharedStore.appearanceModeRaw) ?? .system
        super.init()
        locationManager.delegate = self
        locationManager.desiredAccuracy = kCLLocationAccuracyKilometer
    }

    // MARK: - Weather actions

    func refresh() async {
        isLoading = true
        errorMessage = nil
        do {
            let fresh = try await AtmosWeatherAPI.fetchWeather(for: selectedCity)
            weather = fresh
            AtmosSharedStore.saveWeather(fresh)
            AtmosSharedStore.saveSelectedCity(selectedCity)
            WidgetCenter.shared.reloadAllTimelines()
        } catch {
            errorMessage = "Could not refresh weather."
        }
        isLoading = false
    }

    func selectCity(_ city: SavedCity) {
        selectedCity = city
        if !savedCities.contains(city) {
            savedCities.insert(city, at: 0)
            AtmosSharedStore.saveCities(savedCities)
        }
        AtmosSharedStore.saveSelectedCity(city)
        Task { await refresh() }
    }

    func removeCity(_ city: SavedCity) {
        guard savedCities.count > 1 else { return }
        savedCities.removeAll { $0 == city }
        AtmosSharedStore.saveCities(savedCities)
        if selectedCity == city, let next = savedCities.first { selectCity(next) }
    }

    func toggleUnit() {
        useFahrenheit.toggle()
        AtmosSharedStore.useFahrenheit = useFahrenheit
        WidgetCenter.shared.reloadAllTimelines()
    }

    // MARK: - Location

    func requestGPSLocation() {
        switch locationManager.authorizationStatus {
        case .notDetermined:
            locationManager.requestWhenInUseAuthorization()
        case .authorizedWhenInUse, .authorizedAlways:
            locationManager.requestLocation()
        default:
            errorMessage = "Enable Location in iOS Settings for local weather."
        }
    }

    // MARK: - Search

    func updateSearchQuery(_ query: String) {
        searchQuery = query
        searchTask?.cancel()
        let trimmed = query.trimmingCharacters(in: .whitespacesAndNewlines)
        guard trimmed.count >= 2 else { searchResults = []; return }
        searchTask = Task {
            try? await Task.sleep(nanoseconds: 280_000_000)
            guard !Task.isCancelled else { return }
            isSearching = true
            searchResults = (try? await AtmosWeatherAPI.searchCities(query: trimmed)) ?? []
            isSearching = false
        }
    }

    // MARK: - CLLocationManagerDelegate

    nonisolated func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        Task { @MainActor in
            if manager.authorizationStatus == .authorizedWhenInUse ||
               manager.authorizationStatus == .authorizedAlways {
                manager.requestLocation()
            }
        }
    }

    nonisolated func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard let loc = locations.first else { return }
        Task { @MainActor in
            let geocoder = CLGeocoder()
            let placemarks = try? await geocoder.reverseGeocodeLocation(loc)
            let name    = placemarks?.first?.locality ?? placemarks?.first?.administrativeArea ?? "My Location"
            let country = placemarks?.first?.country ?? ""
            selectCity(SavedCity(name: name, country: country,
                                 latitude: loc.coordinate.latitude,
                                 longitude: loc.coordinate.longitude))
        }
    }

    nonisolated func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        Task { @MainActor in errorMessage = "Unable to read GPS location." }
    }
}
