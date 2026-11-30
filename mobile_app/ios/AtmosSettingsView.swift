import SwiftUI

// MARK: - AtmosTheme

enum AtmosTheme: String, CaseIterable, Codable {
    case midnight = "Midnight"
    case ocean    = "Ocean"
    case aurora   = "Aurora"
    case desert   = "Desert"
    case rose     = "Rose"

    var gradientColors: [Color] {
        switch self {
        case .midnight:
            return [Color(red: 0.08, green: 0.11, blue: 0.22), Color(red: 0.03, green: 0.05, blue: 0.12)]
        case .ocean:
            return [Color(red: 0.04, green: 0.22, blue: 0.40), Color(red: 0.01, green: 0.09, blue: 0.20)]
        case .aurora:
            return [Color(red: 0.04, green: 0.26, blue: 0.22), Color(red: 0.08, green: 0.04, blue: 0.20)]
        case .desert:
            return [Color(red: 0.30, green: 0.14, blue: 0.04), Color(red: 0.12, green: 0.06, blue: 0.02)]
        case .rose:
            return [Color(red: 0.28, green: 0.07, blue: 0.16), Color(red: 0.10, green: 0.03, blue: 0.08)]
        }
    }

    var accentColor: Color {
        switch self {
        case .midnight: return Color(red: 0.49, green: 0.74, blue: 1.0)
        case .ocean:    return Color(red: 0.30, green: 0.85, blue: 0.95)
        case .aurora:   return Color(red: 0.30, green: 0.95, blue: 0.70)
        case .desert:   return Color(red: 1.0,  green: 0.68, blue: 0.25)
        case .rose:     return Color(red: 1.0,  green: 0.45, blue: 0.65)
        }
    }

    var previewColors: [Color] { gradientColors }
}

// MARK: - AtmosSettingsView

struct AtmosSettingsView: View {
    @ObservedObject var vm: AtmosAppViewModel
    @Environment(\.dismiss) private var dismiss
    @Environment(\.colorScheme) private var systemColorScheme

    var body: some View {
        NavigationStack {
            ZStack {
                // Background
                LinearGradient(
                    colors: [Color(red: 0.07, green: 0.09, blue: 0.17),
                             Color(red: 0.03, green: 0.04, blue: 0.10)],
                    startPoint: .topLeading,
                    endPoint: .bottomTrailing
                )
                .ignoresSafeArea()

                ScrollView(showsIndicators: false) {
                    VStack(spacing: 20) {
                        appearanceSection
                        themeSection
                        aboutSection
                    }
                    .padding(.horizontal, 16)
                    .padding(.top, 8)
                    .padding(.bottom, 32)
                }
            }
            .navigationTitle("Settings")
            .navigationBarTitleDisplayMode(.inline)
            .toolbarColorScheme(.dark, for: .navigationBar)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Done") { dismiss() }
                        .fontWeight(.semibold)
                        .foregroundStyle(vm.accentTheme.accentColor)
                }
            }
        }
        .preferredColorScheme(vm.appColorScheme)
    }

    // MARK: Appearance

    private var appearanceSection: some View {
        settingsCard {
            VStack(alignment: .leading, spacing: 14) {
                sectionHeader("Appearance", icon: "paintpalette.fill")

                VStack(spacing: 10) {
                    ForEach(AppearanceMode.allCases) { mode in
                        Button {
                            withAnimation(.spring(response: 0.3, dampingFraction: 0.75)) {
                                vm.appearanceMode = mode
                            }
                        } label: {
                            HStack(spacing: 14) {
                                Image(systemName: mode.icon)
                                    .font(.body)
                                    .foregroundStyle(mode == vm.appearanceMode ? vm.accentTheme.accentColor : .white.opacity(0.6))
                                    .frame(width: 24)

                                Text(mode.label)
                                    .font(.body.weight(.medium))
                                    .foregroundStyle(.white)

                                Spacer()

                                if mode == vm.appearanceMode {
                                    Image(systemName: "checkmark.circle.fill")
                                        .foregroundStyle(vm.accentTheme.accentColor)
                                        .font(.body)
                                }
                            }
                            .padding(.vertical, 10)
                            .padding(.horizontal, 14)
                            .background(
                                mode == vm.appearanceMode
                                    ? Color.white.opacity(0.12)
                                    : Color.clear,
                                in: RoundedRectangle(cornerRadius: 12, style: .continuous)
                            )
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
        }
    }

    // MARK: Theme

    private var themeSection: some View {
        settingsCard {
            VStack(alignment: .leading, spacing: 14) {
                sectionHeader("Theme", icon: "wand.and.stars")

                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 10) {
                    ForEach(AtmosTheme.allCases, id: \.self) { theme in
                        themeChip(theme)
                    }
                }
            }
        }
    }

    private func themeChip(_ theme: AtmosTheme) -> some View {
        let isSelected = vm.accentTheme == theme
        return Button {
            withAnimation(.spring(response: 0.35, dampingFraction: 0.75)) {
                vm.accentTheme = theme
            }
        } label: {
            VStack(spacing: 8) {
                // Gradient swatch
                RoundedRectangle(cornerRadius: 10, style: .continuous)
                    .fill(
                        LinearGradient(
                            colors: theme.gradientColors,
                            startPoint: .topLeading,
                            endPoint: .bottomTrailing
                        )
                    )
                    .frame(height: 48)
                    .overlay(
                        RoundedRectangle(cornerRadius: 10, style: .continuous)
                            .stroke(
                                isSelected ? theme.accentColor : Color.white.opacity(0.15),
                                lineWidth: isSelected ? 2 : 1
                            )
                    )
                    .overlay(
                        isSelected ? Image(systemName: "checkmark.circle.fill")
                            .font(.title3)
                            .foregroundStyle(theme.accentColor)
                            .shadow(color: .black.opacity(0.4), radius: 4)
                        : nil
                    )

                Text(theme.rawValue)
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(isSelected ? theme.accentColor : .white.opacity(0.75))
            }
        }
        .buttonStyle(.plain)
        .scaleEffect(isSelected ? 1.03 : 1.0)
        .animation(.spring(response: 0.3), value: isSelected)
    }

    // MARK: About

    private var aboutSection: some View {
        settingsCard {
            VStack(alignment: .leading, spacing: 14) {
                sectionHeader("About", icon: "info.circle.fill")

                HStack(spacing: 14) {
                    // App icon placeholder
                    RoundedRectangle(cornerRadius: 16, style: .continuous)
                        .fill(
                            LinearGradient(
                                colors: vm.accentTheme.gradientColors,
                                startPoint: .topLeading,
                                endPoint: .bottomTrailing
                            )
                        )
                        .frame(width: 56, height: 56)
                        .overlay(
                            Image(systemName: "cloud.sun.fill")
                                .symbolRenderingMode(.multicolor)
                                .font(.title2)
                        )

                    VStack(alignment: .leading, spacing: 2) {
                        Text("Atmos Weather")
                            .font(.headline.bold())
                            .foregroundStyle(.white)
                        Text("Version 1.0.0")
                            .font(.caption)
                            .foregroundStyle(.white.opacity(0.55))
                    }
                    Spacer()
                }

                Divider()
                    .background(Color.white.opacity(0.12))

                aboutRow(icon: "location.fill", text: "Live GPS + city search")
                aboutRow(icon: "widget.medium", text: "WidgetKit — small, medium & large")
                aboutRow(icon: "network", text: "Powered by Open-Meteo (free, no API key)")
                aboutRow(icon: "leaf.fill", text: "Air quality index (US AQI) included")

                Divider()
                    .background(Color.white.opacity(0.12))

                Text("\"Live weather. Animated character. WidgetKit.\"")
                    .font(.caption.italic())
                    .foregroundStyle(.white.opacity(0.55))
                    .multilineTextAlignment(.leading)
            }
        }
    }

    private func aboutRow(icon: String, text: String) -> some View {
        HStack(spacing: 10) {
            Image(systemName: icon)
                .font(.caption.bold())
                .foregroundStyle(vm.accentTheme.accentColor)
                .frame(width: 20)
            Text(text)
                .font(.subheadline)
                .foregroundStyle(.white.opacity(0.85))
        }
        .padding(.vertical, 2)
    }

    // MARK: Helpers

    private func sectionHeader(_ title: String, icon: String) -> some View {
        Label(title, systemImage: icon)
            .font(.caption.bold())
            .foregroundStyle(.white.opacity(0.6))
            .textCase(.uppercase)
            .tracking(0.8)
    }

    private func settingsCard<Content: View>(@ViewBuilder content: () -> Content) -> some View {
        content()
            .padding(18)
            .background(.ultraThinMaterial.opacity(0.75), in: RoundedRectangle(cornerRadius: 22, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 22, style: .continuous)
                    .stroke(Color.white.opacity(0.12), lineWidth: 1)
            )
    }
}

// MARK: - AppearanceMode

enum AppearanceMode: String, CaseIterable, Identifiable, Codable {
    case system = "system"
    case light  = "light"
    case dark   = "dark"

    var id: String { rawValue }

    var label: String {
        switch self {
        case .system: return "Follow System"
        case .light:  return "Light Mode"
        case .dark:   return "Dark Mode"
        }
    }

    var icon: String {
        switch self {
        case .system: return "circle.lefthalf.filled"
        case .light:  return "sun.max.fill"
        case .dark:   return "moon.fill"
        }
    }

    var colorScheme: ColorScheme? {
        switch self {
        case .system: return nil
        case .light:  return .light
        case .dark:   return .dark
        }
    }
}
