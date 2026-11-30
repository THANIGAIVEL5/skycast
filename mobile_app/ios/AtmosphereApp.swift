import SwiftUI

@main
struct AtmosphereApp: App {
    @StateObject private var vm = AtmosAppViewModel()

    var body: some Scene {
        WindowGroup {
            AtmosDashboardView(vm: vm)
                .preferredColorScheme(vm.appColorScheme)
        }
    }
}
