import SwiftUI

@main
struct AtmosphereApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
                .preferredColorScheme(.dark)
        }
    }
}

struct ContentView: View {
    var body: some View {
        ZStack {
            Color(red: 7/255, green: 11/255, blue: 20/255)
                .ignoresSafeArea()

            WeatherWebView()
                .ignoresSafeArea(edges: .bottom)
        }
    }
}
