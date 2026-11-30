import SwiftUI

struct AtmosSettingsView: View {
    @ObservedObject var vm: AtmosAppViewModel
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            ZStack {
                LinearGradient(
                    colors: [Color(red: 0.07, green: 0.09, blue: 0.17),
                             Color(red: 0.03, green: 0.04, blue: 0.10)],
                    startPoint: .topLeading, endPoint: .bottomTrailing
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
                    .padding(.bottom, 40)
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

    // MARK: - Appearance Section

    private var appearanceSection: some View {
        settingsCard {
            VStack(alignment: .leading, spacing: 14) {
                sectionLabel("Appearance", icon: "paintpalette.fill")
                VStack(spacing: 8) {
                    ForEach(AppearanceMode.allCases) { mode in
                        appearanceRow(mode)
                    }
                }
            }
        }
    }

    private func appearanceRow(_ mode: AppearanceMode) -> some View {
        let selected = mode == vm.appearanceMode
        let accent   = vm.accentTheme.accentColor
        return Button {
            withAnimation(.spring(response: 0.3, dampingFraction: 0.75)) {
                vm.appearanceMode = mode
            }
        } label: {
            HStack(spacing: 14) {
                Image(systemName: mode.icon)
                    .font(.body)
                    .foregroundStyle(selected ? accent : .white.opacity(0.55))
                    .frame(width: 24)
                Text(mode.label)
                    .font(.body.weight(.medium))
                    .foregroundStyle(.white)
                Spacer()
                if selected {
                    Image(systemName: "checkmark.circle.fill")
                        .foregroundStyle(accent)
                }
            }
            .padding(.vertical, 10)
            .padding(.horizontal, 14)
            .background(
                selected ? Color.white.opacity(0.12) : Color.clear,
                in: RoundedRectangle(cornerRadius: 12, style: .continuous)
            )
        }
        .buttonStyle(.plain)
    }

    // MARK: - Theme Section

    private var themeSection: some View {
        settingsCard {
            VStack(alignment: .leading, spacing: 14) {
                sectionLabel("Theme", icon: "wand.and.stars")
                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 10) {
                    ForEach(AtmosTheme.allCases, id: \.self) { t in
                        themeChip(t)
                    }
                }
            }
        }
    }

    private func themeChip(_ t: AtmosTheme) -> some View {
        let selected = vm.accentTheme == t
        return Button {
            withAnimation(.spring(response: 0.35, dampingFraction: 0.75)) {
                vm.accentTheme = t
            }
        } label: {
            VStack(spacing: 8) {
                RoundedRectangle(cornerRadius: 10, style: .continuous)
                    .fill(LinearGradient(
                        colors: t.gradientColors,
                        startPoint: .topLeading, endPoint: .bottomTrailing))
                    .frame(height: 48)
                    .overlay(
                        RoundedRectangle(cornerRadius: 10, style: .continuous)
                            .stroke(selected ? t.accentColor : Color.white.opacity(0.15),
                                    lineWidth: selected ? 2 : 1)
                    )
                    .overlay(
                        Group {
                            if selected {
                                Image(systemName: "checkmark.circle.fill")
                                    .font(.title3)
                                    .foregroundStyle(t.accentColor)
                                    .shadow(color: .black.opacity(0.4), radius: 4)
                            }
                        }
                    )
                Text(t.rawValue)
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(selected ? t.accentColor : .white.opacity(0.75))
            }
        }
        .buttonStyle(.plain)
        .scaleEffect(selected ? 1.03 : 1.0)
        .animation(.spring(response: 0.3), value: selected)
    }

    // MARK: - About Section

    private var aboutSection: some View {
        let grad = vm.accentTheme.gradientColors
        let acc  = vm.accentTheme.accentColor
        return settingsCard {
            VStack(alignment: .leading, spacing: 14) {
                sectionLabel("About", icon: "info.circle.fill")

                HStack(spacing: 14) {
                    RoundedRectangle(cornerRadius: 16, style: .continuous)
                        .fill(LinearGradient(colors: grad, startPoint: .topLeading, endPoint: .bottomTrailing))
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

                Divider().overlay(Color.white.opacity(0.12))

                aboutRow("location.fill",   "Live GPS + city search",                   accent: acc)
                aboutRow("widget.medium",   "WidgetKit — small, medium & large",        accent: acc)
                aboutRow("network",         "Powered by Open-Meteo (free, no API key)", accent: acc)
                aboutRow("leaf.fill",       "Air quality index (US AQI) included",      accent: acc)

                Divider().overlay(Color.white.opacity(0.12))

                Text("\"Live weather. Animated character. WidgetKit.\"")
                    .font(.caption.italic())
                    .foregroundStyle(.white.opacity(0.5))
            }
        }
    }

    private func aboutRow(_ icon: String, _ text: String, accent: Color) -> some View {
        HStack(spacing: 10) {
            Image(systemName: icon)
                .font(.caption.bold())
                .foregroundStyle(accent)
                .frame(width: 20)
            Text(text)
                .font(.subheadline)
                .foregroundStyle(.white.opacity(0.85))
        }
        .padding(.vertical, 2)
    }

    // MARK: - Helpers

    private func sectionLabel(_ title: String, icon: String) -> some View {
        Label(title, systemImage: icon)
            .font(.caption.bold())
            .foregroundStyle(.white.opacity(0.6))
            .tracking(0.8)
    }

    private func settingsCard<C: View>(@ViewBuilder content: () -> C) -> some View {
        content()
            .padding(18)
            .background(.ultraThinMaterial.opacity(0.75),
                        in: RoundedRectangle(cornerRadius: 22, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 22, style: .continuous)
                    .stroke(Color.white.opacity(0.12), lineWidth: 1)
            )
    }
}
