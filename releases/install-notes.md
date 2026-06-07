# meo — personal build install/update notes

Local build of meo with the opt-in **VS Code theme for code blocks** feature
(branch `feat/codeblocks-vscode-theme`). Distributed via a prerelease on the
fork so it can be installed on multiple machines until the upstream PR lands.

This file lives in `releases/`, which is gitignored — it is not committed.

## Release

- Page: https://github.com/JohnCampionJr/meo/releases/tag/v0.1.24
- Direct `.vsix`: https://github.com/JohnCampionJr/meo/releases/download/v0.1.24/meo-0.1.24.vsix

## Install on a machine

Download-then-install (the `code` CLI does not accept URLs):

```bash
curl -L -o /tmp/meo.vsix \
  https://github.com/JohnCampionJr/meo/releases/download/v0.1.24/meo-0.1.24.vsix \
  && code --install-extension /tmp/meo.vsix
```

Or via the UI: open the release page → download the `.vsix` → VS Code →
Extensions → `...` menu → **Install from VSIX…** → select the file.

Then **reload** VS Code and enable the setting:

```
markdownEditorOptimized.codeBlocks.useVscodeTheme
```

(If `code` isn't on PATH: Command Palette → "Shell Command: Install 'code'
command in PATH".)

Installs as `vadimmelnicuk.meo` at version 0.1.24, one patch above the
marketplace 0.1.23, so VS Code keeps this build and won't auto-revert it.

## Update it after code changes

```bash
cd /Users/john/Git/meo

# 1. bump "version" in package.json (e.g. 0.1.25) so it stays ahead of marketplace
# 2. build + package
bun run build
npx @vscode/vsce package           # -> meo-<version>.vsix

# 3. publish a new prerelease with the new vsix
gh release create v0.1.25 meo-0.1.25.vsix \
  --repo JohnCampionJr/meo \
  --target feat/codeblocks-vscode-theme \
  --prerelease \
  --title "meo 0.1.25 — VS Code theme for code blocks (personal build)" \
  --notes "Personal build."
```

Then re-run the install one-liner (with the new version's URL) on each machine.
The higher version makes VS Code pick up the update.

## Notes

- The `0.1.24` version bump in `package.json` is a local, uncommitted change for
  packaging — it is intentionally not part of the feature commit (which stays at
  `0.1.23`).
- Dev loop: `bun run watch:webview` (rebuilds the webview on save) + F5 to launch
  the Extension Development Host. The `watch:webview` script and
  `.vscode/tasks.json` watch task are local-only (not in the feature commit).
