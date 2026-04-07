# naughty-claude

Small Electron tray app that shows a spanking overlay and sends a paste-and-enter macro to the active terminal/app.

## Requirements

- Node.js 18+
- macOS or Windows

## Install

```bash
npm install
```

## Run

```bash
npm start
```

This launches the tray app from the repo root using [`package.json`](/Users/shobhit/Documents/projects/workview-os/naughty-claude/package.json).

## How It Works

- Click the tray icon to show the overlay
- Move the mouse left quickly to trigger the slap GIF once
- Click anywhere to dismiss the overlay
- On trigger, the app copies a phrase, pastes it into the active app, and presses Enter

## macOS Permissions

If paste/Enter does not work on macOS, enable:

- `System Settings > Privacy & Security > Accessibility`
- `System Settings > Privacy & Security > Automation`

Allow your terminal app and Electron to control `System Events`.

## Project Layout

- [`naughtyclaude/main.js`](/Users/shobhit/Documents/projects/workview-os/naughty-claude/naughtyclaude/main.js): Electron main process and macro logic
- [`naughtyclaude/overlay.html`](/Users/shobhit/Documents/projects/workview-os/naughty-claude/naughtyclaude/overlay.html): overlay rendering, GIF playback, text bubble, and trigger logic
- [`naughtyclaude/assets`](/Users/shobhit/Documents/projects/workview-os/naughty-claude/naughtyclaude/assets): `200.gif` and `claude-ai.svg`
- [`naughtyclaude/sounds`](/Users/shobhit/Documents/projects/workview-os/naughty-claude/naughtyclaude/sounds): `spank.mp3` and `spank2.mp3`
- [`naughtyclaude/icon`](/Users/shobhit/Documents/projects/workview-os/naughty-claude/naughtyclaude/icon): tray/menu icon assets
