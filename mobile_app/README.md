# Atmosphere Mobile Native App (Android Kotlin & iOS SwiftUI)

This package wraps the Atmosphere Weather web app (`assets/www`) inside native mobile shells using `android-kotlin` and `ios-swift` best practices.

## Android (Kotlin)
1. Open `mobile_app/android` in **Android Studio** (or run `./gradlew assembleDebug` with JDK 17 + Android SDK 35).
2. Output APK: `app/build/outputs/apk/debug/app-debug.apk`.
3. Includes `WebViewAssetLoader` for offline asset loading, hardware-accelerated WebGL, and runtime GPS location permissions.

## iOS (SwiftUI)
1. Create a new iOS App project in **Xcode** (`Atmosphere`), replace the app files with `mobile_app/ios/AtmosphereApp.swift`, `WeatherWebView.swift`, and `Info.plist`.
2. Add the `www` folder (copied from `android/app/src/main/assets/www`) to the Xcode project as a **folder reference**.
3. Build & run on iPhone or simulator.
