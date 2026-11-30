import SwiftUI

struct AtmosSettingsView: View {
    @ObservedObject var vm: AtmosAppViewModel
    @Environment(\.dismiss) private var dismiss
    @Environment(\.colorScheme) private var colorScheme

    private var isDark: Bool { colorScheme == .dark }
    private var primaryText: Color { isDark ? .white : Color(red: 0.08, green: 0.11, blue: 0.18) }
    private var secondaryText: Color { isDark ? .white.opacity(0.62) : Color(red: 0.25, green: 0.31, blue: 0.42) }
    private var cardBorder: Color { isDark ? Color.white.opacity(0.14) : Color.white.opacity(0.8) }
    private var accent: Color { vm.accentTheme.accentColor(for: colorScheme) }

    var body: some View {
        let bgColors = vm.accentTheme.gradientColors(for: colorScheme)
        return NavigationStack {
            ZStack {
                LinearGradient(colors: bgColors, startPoint: .topLeading, endPoint: .bottomTrailing)
                    .ignoresSafeArea()

                ScrollView(showsIndicators: false) {
                    VStack(spacing: 18) {
                        appearanceSection
                        themeSection
                        aboutSection
                    }
                    .padding(.horizontal, 16)
                    .padding(.top, 10)
                    .padding(.bottom, 36)
                }
            }
            .navigationTitle("Settings")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Done") { dismiss() }
                        .fontWeight(.semibold)
                        .foregroundStyle(accent)
                }
            }
        }
        .preferredColorScheme(vm.appColorScheme)
    }

    // MARK: - Appearance Section

    private var appearanceSection: some View {
        settingsCard {
            VStack(alignment: .leading, spacing: 12) {
                sectionLabel("Appearance", icon: "paintpalette.fill")

                Picker("Appearance", selection: Binding(
                    get: { vm.appearanceMode },
                    set: { mode in
                        withAnimation(.spring(response: 0.3, dampingFraction: 0.78)) {
                            vm.appearanceMode = mode
                        }
                    }
                )) {
                    ForEach(AppearanceMode.allCases) { mode in
                        Label(mode.label, systemImage: mode.icon).tag(mode)
                    }
                }
                .pickerStyle(.segmented)

                HStack(spacing: 8) {
                    Image(systemName: vm.appearanceMode.icon)
                        .font(.caption.bold())
                        .foregroundStyle(accent)
                    Text(appearanceHint(vm.appearanceMode))
                        .font(.caption)
                        .foregroundStyle(secondaryText)
                }
                .padding(.top, 2)
            }
        }
    }

    private func appearanceHint(_ mode: AppearanceMode) -> String {
        switch mode {
        case .system: return "Automatically matches your iPhone display setting."
        case .light:  return "Bright airy sky palette with high-contrast ink."
        case .dark:   return "Deep atmospheric night palette."
        }
    }

    // MARK: - Theme Section

    private var themeSection: some View {
        settingsCard {
            VStack(alignment: .leading, spacing: 14) {
                sectionLabel("Theme", icon: "wand.and.stars")
                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible()), GridItem(.flexible())], spacing: 10) {
                    ForEach(AtmosTheme.allCases, id: \.self) { t in
                        themeChip(t)
                    }
                }
            }
        }
    }

    private func themeChip(_ t: AtmosTheme) -> some View {
        let selected = vm.accentTheme == t
        let chipAccent = t.accentColor(for: colorScheme)
        let chipColors = t.gradientColors(for: colorScheme)

        return Button {
            withAnimation(.spring(response: 0.35, dampingFraction: 0.75)) {
                vm.accentTheme = t
            }
        } label: {
            VStack(spacing: 7) {
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .fill(LinearGradient(colors: chipColors, startPoint: .topLeading, endPoint: .bottomTrailing))
                    .frame(height: 46)
                    .overlay(
                        RoundedRectangle(cornerRadius: 12, style: .continuous)
                            .stroke(selected ? chipAccent : cardBorder, lineWidth: selected ? 2.2 : 1)
                    )
                    .overlay(
                        Group {
                            if selected {
                                Image(systemName: "checkmark.circle.fill")
                                    .font(.body)
                                    .foregroundStyle(chipAccent)
                                    .background(Circle().fill(isDark ? Color.black.opacity(0.45) : Color.white.opacity(0.85)))
                            }
                        }
                    )

                Text(t.rawValue)
                    .font(.caption.weight(selected ? .bold : .medium))
                    .foregroundStyle(selected ? chipAccent : secondaryText)
            }
        }
        .buttonStyle(.plain)
        .scaleEffect(selected ? 1.03 : 1.0)
        .animation(.spring(response: 0.3), value: selected)
    }

    // MARK: - About Section

    private var aboutSection: some View {
        let grad = vm.accentTheme.gradientColors(for: colorScheme)
        let acc  = accent
        return settingsCard {
            VStack(alignment: .leading, spacing: 12) {
                sectionLabel("About the App", icon: "info.circle.fill")

                HStack(spacing: 14) {
                    RoundedRectangle(cornerRadius: 14, style: .continuous)
                        .fill(LinearGradient(colors: grad, startPoint: .topLeading, endPoint: .bottomTrailing))
                        .frame(width: 50, height: 50)
                        .overlay(
                            RoundedRectangle(cornerRadius: 14, style: .continuous)
                                .stroke(acc.opacity(0.45), lineWidth: 1)
                        )
                        .overlay(
                            Image(systemName: "cloud.sun.fill")
                                .symbolRenderingMode(.multicolor)
                                .font(.title2)
                        )

                    VStack(alignment: .leading, spacing: 2) {
                        Text("Atmos Weather")
                            .font(.headline.bold())
                            .foregroundStyle(primaryText)
                        Text("Version 1.0.0")
                            .font(.caption)
                            .foregroundStyle(secondaryText)
                    }
                    Spacer()
                }

                Text("Live local forecasts, US AQI air quality, 3D weather orb, and interactive home-screen widgets — powered by Open-Meteo.")
                    .font(.subheadline)
                    .foregroundStyle(primaryText.opacity(0.88))
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    // MARK: - Helpers

    private func sectionLabel(_ title: String, icon: String) -> some View {
        Label(title, systemImage: icon)
            .font(.caption.bold())
            .foregroundStyle(secondaryText)
            .textCase(.uppercase)
            .tracking(0.8)
    }

    private func settingsCard<C: View>(@ViewBuilder content: () -> C) -> some View {
        content()
            .padding(16)
            .background(.ultraThinMaterial, in: RoundedRectangle(cornerRadius: 22, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 22, style: .continuous)
                    .stroke(cardBorder, lineWidth: 1)
            )
    }
}
