# Building from Source

## Requirements

- [Bun](https://bun.sh) 1.2 or later
- [Rust](https://rustup.rs) (stable)
- The Tauri system dependencies for your OS — see [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/). On Debian/Ubuntu:

```bash
sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev
```

## Run in development

```bash
bun install
bun tauri dev
```

To work on the interface only, in a browser:

```bash
bun run dev
```

Then open http://localhost:1420.

## Test

```bash
bun run test
```

## Build installers

```bash
bun tauri build
```

The installers are written to `src-tauri/target/release/bundle/`.

## Project layout

| Path | Contents |
| --- | --- |
| `src/lib/ielts.ts` | Scoring logic and conversion tables |
| `src/lib/ielts.test.ts` | Unit tests |
| `src/components/` | React components for both calculators |
| `src-tauri/` | Tauri (Rust) shell, app config and icons |
| `wiki/` | Source of this wiki |
| `.github/workflows/` | CI, release and wiki sync |
