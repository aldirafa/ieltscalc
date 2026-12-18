# Releasing

Releases are built by GitHub Actions. Pushing a version tag builds the app for Windows, macOS (Apple Silicon and Intel) and Linux and publishes the installers on a GitHub Release.

## Steps

1. Bump the version to the same number in all three files:
   - `package.json` → `"version"`
   - `src-tauri/tauri.conf.json` → `"version"`
   - `src-tauri/Cargo.toml` → `version` (then run `cargo check` in `src-tauri` so `Cargo.lock` updates)
2. Commit and push to `main`.
3. Tag and push the tag:

```bash
git tag v0.2.0
git push origin v0.2.0
```

4. Watch the **Release** workflow in the Actions tab. It:
   1. checks the tag matches the version in the three files,
   2. creates a draft release,
   3. builds and uploads installers for each platform,
   4. publishes the release once every build has succeeded.

If a build fails, the release stays a draft. Fix the problem, then re-run the workflow from the Actions tab (**Run workflow** with the tag) or delete and re-push the tag.

## Wiki

The wiki is generated from the `wiki/` folder. Edit the Markdown files there and push to `main`; the **Wiki** workflow copies them to the GitHub wiki. Edits made in the GitHub wiki editor are overwritten on the next sync.

File names become page names: `Building-from-Source.md` → *Building from Source*. `_Sidebar.md` and `_Footer.md` are shown on every page.
