import SwiftUI

@main
struct AtmosphereApp: App {
    var body: some Scene {
        WindowGroup {
            AtmosDashboardView()
                .preferredColorScheme(.dark)
        }
    }
}
