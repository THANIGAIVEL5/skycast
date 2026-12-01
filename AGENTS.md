# Agent Instructions

## Token & Context Efficiency (Always Active)
Follow the `context-efficiency` skill (`C:\Users\kranj\.gemini\config\skills\context-efficiency\SKILL.md`) on every turn:

1. **Constrain bulk outputs at the source** — Always bound shell commands (`git log -n 10 --oneline`, scoped `rg`/`Select-String`, `Select-Object -First N`, `StartLine`/`EndLine` on `read_file`). Never dump unbounded logs or directory trees.
2. **Don't re-read files in the same session** — If a file is already in context and unchanged, work from the existing read.
3. **Prefer `edit_file` over `write_file`** — Use `edit_file` for targeted changes to existing files; reserve `write_file` for new files or true full-file rewrites.
4. **Parallelize independent tool calls** — Fire independent reads, searches, and checks in a single turn.
5. **Don't quote tool results back in prose** — State concise conclusions and file links rather than pasting tool output.
6. **Delegate bulk reading** — Use `research` subagent when scanning many files/docs.

## Project Notes (Atmos Weather)
- iOS SwiftUI + WidgetKit sources live in `mobile_app/ios/` (`project.yml` via XcodeGen).
- Shared models/theme/store used by both app and widget extension live in `mobile_app/ios/Shared/AtmosModels.swift`.

## Project Skills (Load `SKILL.md` on Matching Work)
Base path: `C:\Users\kranj\.gemini\config\skills\<skill>\SKILL.md`

- **Always active:** `context-efficiency`, `verification-before-completion` (verify CI/build output before claiming done)
- **iOS / SwiftUI / WidgetKit (`mobile_app/ios/`):** `swiftui-expert-skill`, `swiftui-ui-patterns`, `ios-review`
- **Android / Kotlin (`mobile_app/android/`):** `android-kotlin`
- **Web 3D Orb & React (`web_app/src/`):** `threejs-fundamentals`, `react-component-performance`
- **UI / UX Design & Audit:** `ui-ux-pro-max`, `hallmark` (new web UI/pages or `/hallmark` redesign/audit), `taste-skill` (`C:\Users\kranj\.gemini\config\skills\taste-skill\skills\taste-skill\SKILL.md` — web frontend design/restyle/polish)
- **CI Failures (`.github/workflows/`):** `github-actions-debugger`
- **Large Multi-File Scans:** `delegate-reading`
