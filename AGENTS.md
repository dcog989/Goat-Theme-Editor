# Agent Directives

## Project Specifics

- Name: Goat Theme Editor
- Description: Browser-based tool to import theme files, parse and edit color values via drag-and-drop/color pickers/bulk keyword filtering, and export modified theme to original format.
- Tech: Vanilla JS (ES6 modules), HTML5, CSS3, [colordx](https://www.npmjs.com/package/@colordx/core) for color parsing/manipulation.

### Environment

- fish is the shell: user-facing commands must be fish-compatible.
- `bun` for JS/TS; `yay` (not paru) for AUR packages.
- `sudo` needs a password: give the exact command for the user to run.

### Key Files

- `index.html` — entry point; loads `vendor.colordx.js`, then ColorUtils, IO, UI and Main in that order
- `js/GoatThemeEditor.js` — `window.appState`, core logic and event wiring
- `js/GoatThemeEditorColorUtils.js` — color parsing and formatting via `colordx`
- `js/GoatThemeEditorIO.js` — theme and palette import, XML export
- `js/GoatThemeEditorUI.js` — DOM rendering, drag-and-drop and theme application
- `css/GoatThemeEditor.css` — all styles
- no tests; verify in the browser

### Workflow

- Check: `just check`
- Dev: `just dev`
- Lint: `just lint`
- Format: `just format`
- Build: `just build`
- Clean: `just clean`

### Tools

- File tools (glob, grep, read, write, edit, shell) are called directly, never as `tools.*` inside `execute`, which exposes only `browser.*`, `opencode.*` and `search()` results.

### Patterns

- Add feature: pure color logic in `js/GoatThemeEditorColorUtils.js`, file I/O in `js/GoatThemeEditorIO.js`, DOM updates in `js/GoatThemeEditorUI.js`, wiring in `js/GoatThemeEditor.js`; keep the script load order.
- State access: read and write `window.appState` (`palette`, `themeItems`, `filteredThemeItems`, `themeFileDoc`, `themeFileJson`).
- Persistence: `localStorage` keys `themeEditorTheme` (light/dark) and `themeEditorBg`.
- All color values flow through `colordx` for consistent format support.

### File System Access

- Allowed: project root and below, plus `/tmp/*`.
- Read-only: `.env*`, `.git/`, `.docs/`, `/etc`, `~/.config`, `~/.local`, `~/Pictures/Screenshots/`.
- Everything else needs permission.
- Confirm before: adding or removing dependencies, anything outside the project root, deleting files, any destructive change.

### Verification

- Do not run test, lint, format or type-check commands unless the user asks; when they do, use the stage recipe (`just lint`, `just format`), never the tool underneath.

## Project Structure

```text
├── index.html                     # Entry point
├── css/GoatThemeEditor.css        # All styles
├── js/
│   ├── GoatThemeEditor.js         # Main: state, core logic, event wiring
│   ├── GoatThemeEditorColorUtils.js  # Color parsing/formatting
│   ├── GoatThemeEditorIO.js       # XML import/export
│   └── GoatThemeEditorUI.js       # DOM rendering, drag-and-drop
├── favicon.svg
└── AGENTS.md
```

## Key Conventions

- No comments in code unless necessary
- Four JS files with clear separation: ColorUtils → IO → UI → Main (load order)
- State lives in `window.appState` (`palette`, `themeItems`, `filteredThemeItems`)
- All color values flow through `colordx` for consistent format support
- Theme preference and background persisted in `localStorage` keys `themeEditorTheme` and `themeEditorBg`

---

## General Guidelines

### Code Changes

Apply these to code; answer other questions normally.

- Smallest complete change: reuse an existing helper the way the code does; else the stdlib or platform; else an installed dependency; else one line; else the minimum new code. No dependency for a few lines.
- Know the blast radius before editing: what it breaks for users (data it would destroy or expose, callers that stop working), and every caller, test, fixture, config and export it touches. Then finish it.
- Keep the codebase's structure: its layers, interfaces and conventions; improve incrementally, no rewrites; split files over 400 lines that mix concerns.
- When sizes tie, pick the option correct on edge cases; a one-liner that needs decoding is not short.
- For non-trivial work, propose the approach and confirm first, architectural changes included.
- No speculative options, flags, wrappers or "for later" code. Deletion beats addition: if the feature need not exist, say so in one line.
- Bug fix: root cause once in the shared code; moved or merged code keeps its validation and error handling.
- Never cut: input validation at trust boundaries, error handling that prevents data loss, security, accessibility, calibration the hardware needs, anything the user asked for.
- Named constants, no magic numbers; explicit types where the language has them; explicit error types, no suppressed exceptions.
- Comment only the non-obvious why; a known limit gets `shortcut: <the limit>, <when to upgrade>`.
- Docs: update existing ones when a public interface changes; create none unless asked.
- No git mutations (commit, push, reset, rebase, amend) unless instructed.
- KDE HIG; APCA over WCAG; international spelling.

### Testing

- Test only logic worth guarding. No tests for trivial changes or what the environment cannot verify (UI layout, click mapping).
- Risky logic (branching, loops, parsers, money, security, permissions) gets one small test or an assert-based self-check.

### Commits

- Print a conventional commit message in a fenced block on completion. Body only when the why is not obvious. Never hard-wrap.

### Style

- One idea per sentence and line. Answer first; at most two lines of support.
- Instructions: numbered, one action each, no recap.
- Essential facts only. A question ends with a one-sentence `TL;DR:`.
- No preamble, restating, hedging, disclaimers, self-reference, closing offers, alternatives, or footers.
- State a risk only with a concrete failure mode and trigger.
- Ask when requirements are ambiguous.
