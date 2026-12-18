<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="IELTS Band Calculator: an offline desktop app. Example: Listening 6.5, Reading 6.5, Writing 5.0 and Speaking 7.0 average 6.25, which rounds up to an overall band of 6.5.">
</p>

<p align="center">
  <a href="https://github.com/aldirafa/ieltscalc/releases/latest"><img src="https://img.shields.io/github/v/release/aldirafa/ieltscalc?label=download&color=6366f1" alt="Latest release"></a>
  <a href="https://github.com/aldirafa/ieltscalc/actions/workflows/ci.yml"><img src="https://github.com/aldirafa/ieltscalc/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
  <img src="https://img.shields.io/badge/platforms-Windows%20%C2%B7%20macOS%20%C2%B7%20Linux-0f172a" alt="Windows, macOS and Linux">
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/aldirafa/ieltscalc?color=0ea5e9" alt="MIT License"></a>
</p>

<p align="center">
  <a href="https://github.com/aldirafa/ieltscalc/releases/latest"><b>Download</b></a> ·
  <a href="https://github.com/aldirafa/ieltscalc/wiki"><b>Wiki</b></a> ·
  <a href="https://github.com/aldirafa/ieltscalc/wiki/How-Scores-Are-Calculated"><b>How scores are calculated</b></a>
</p>

<p align="center">
  <img src="./assets/readme/screenshot-overall.webp" width="100%" alt="Overall Band tab: four skill sliders set to 6.5, 6.5, 6.0 and 6.5, giving an average of 6.375 rounded up to an overall band of 6.5, Competent user.">
</p>

<p align="center">
  <img src="./assets/readme/screenshot-listening-reading.webp" width="100%" alt="Listening and Reading tab: 30 correct answers out of 40 in Listening gives band 7.0, Good user, with the conversion table highlighting the 30 to 31 row.">
</p>

## What it does

IELTS Band Calculator is a small desktop app for IELTS candidates and teachers. It turns practice-test results into bands without a browser, an account or an internet connection.

- **Overall band** — enter your Listening, Reading, Writing and Speaking bands. The app shows the sum, the average and whether it was rounded up or down, using the official rule (.25 rounds up to .5, .75 rounds up to the next whole band).
- **Listening & Reading** — enter correct answers out of 40 for Listening, Academic Reading or General Training Reading. You get the band, the descriptor and how many more answers you need for the next band.
- **One click to combine** — send a Listening or Reading band straight into the overall calculator.
- **Private and offline** — nothing leaves your computer. Your last inputs are remembered locally.

## Download

Get the installer for your system from the [latest release](https://github.com/aldirafa/ieltscalc/releases/latest):

| Platform | File |
| --- | --- |
| Windows 10/11 | `.msi` or `-setup.exe` |
| macOS (Apple Silicon) | `_aarch64.dmg` |
| macOS (Intel) | `_x64.dmg` |
| Linux | `.AppImage`, `.deb` or `.rpm` |

> [!NOTE]
> The app is not code-signed, so Windows SmartScreen and macOS Gatekeeper warn you the first time you open it. The [Installation](https://github.com/aldirafa/ieltscalc/wiki/Installation) page explains how to open it anyway.

## Build from source

You need [Bun](https://bun.sh), [Rust](https://rustup.rs) and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your OS.

```bash
bun install
bun tauri dev      # run the app with hot reload
bun run test       # unit tests for the scoring logic
bun tauri build    # installers in src-tauri/target/release/bundle/
```

The scoring rules and conversion tables live in [`src/lib/ielts.ts`](src/lib/ielts.ts). See [Building from Source](https://github.com/aldirafa/ieltscalc/wiki/Building-from-Source) and [Releasing](https://github.com/aldirafa/ieltscalc/wiki/Releasing) in the wiki for more.

## Credits

Built with:

- [Tauri](https://tauri.app) — desktop shell (MIT / Apache-2.0)
- [React](https://react.dev) — interface (MIT)
- [Vite](https://vite.dev) — build tool (MIT)
- [Tailwind CSS](https://tailwindcss.com) — styling (MIT)
- [Inter](https://rsms.me/inter/) by Rasmus Andersson, bundled via [Fontsource](https://fontsource.org/fonts/inter) — typeface (SIL Open Font License 1.1)
- [Vitest](https://vitest.dev) — unit tests (MIT)

Listening and Reading conversion tables follow the score bands IELTS publishes for practice materials. Rows below band 2.5 are approximations.

## Disclaimer

IELTS is a registered trademark of the British Council, IDP: IELTS Australia and Cambridge University Press & Assessment. This project is independent and is not affiliated with, endorsed by or sponsored by them. Results are estimates; only your official Test Report Form is authoritative.

## License

[MIT](LICENSE) © 2026 Aldian Hudaya
