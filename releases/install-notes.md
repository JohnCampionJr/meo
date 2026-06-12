# meo — personal build install/update notes

Local build of meo (branch `jcamp-dev`) with opt-in features not yet in the
marketplace build:

- **VS Code theme for code blocks** — `markdownEditorOptimized.codeBlocks.useVscodeTheme`
- **GitHub markdown theme** — a "GitHub" theme (plus forced "GitHub Light" /
  "GitHub Dark") that renders markdown in GitHub styling and follows VS Code's
  light/dark setting. Forced light/dark also highlights code blocks with a
  matching light/dark VS Code theme.
- **Line wrap toggle** — a toolbar button (and `markdownEditorOptimized.lineWrap.enabled`
  setting) to turn editor line wrapping on/off. Wrapping stays on by default.

Distributed via a prerelease on the fork so it can be installed on multiple
machines until the upstream PRs land.

## Release

- Page: https://github.com/JohnCampionJr/meo/releases/tag/v0.1.27
- Direct `.vsix`: https://github.com/JohnCampionJr/meo/releases/download/v0.1.27/meo-0.1.27.vsix

## Install on a machine

Download-then-install (the `code` CLI does not accept URLs):

```bash
curl -L -o /tmp/meo.vsix \
  https://github.com/JohnCampionJr/meo/releases/download/v0.1.27/meo-0.1.27.vsix \
  && code --install-extension /tmp/meo.vsix
```

Or via the UI: open the release page → download the `.vsix` → VS Code →
Extensions → `...` menu → **Install from VSIX…** → select the file.

Then **reload** VS Code. To try the features:

- Pick the **GitHub** theme via the meo theme picker.
- Enable `markdownEditorOptimized.codeBlocks.useVscodeTheme` for VS Code-themed
  code blocks.

(If `code` isn't on PATH: Command Palette → "Shell Command: Install 'code'
command in PATH".)

Installs as `vadimmelnicuk.meo` at version 0.1.27, above the marketplace 0.1.23,
so VS Code keeps this build and won't auto-revert it.

## Update it after code changes

```bash
cd /Users/john/Git/meo

# 1. bump "version" in package.json (e.g. 0.1.28) so it stays ahead of marketplace
# 2. build + package
bun run build
npx @vscode/vsce package           # -> meo-<version>.vsix

# 3. publish a new prerelease with the new vsix
gh release create v0.1.28 meo-0.1.28.vsix \
  --repo JohnCampionJr/meo \
  --target jcamp-dev \
  --prerelease \
  --title "meo 0.1.28 — personal build" \
  --notes "Personal build."
```

Then re-run the install one-liner (with the new version's URL) on each machine.
The higher version makes VS Code pick up the update.

## Notes

- The built `.vsix` is gitignored (`*.vsix`); it ships as a release asset, not in
  the repo. This notes file lives in `releases/` and is committed.
- Dev loop: `bun run watch:webview` (rebuilds the webview on save) + F5 to launch
  the Extension Development Host.
