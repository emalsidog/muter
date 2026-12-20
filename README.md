
Muter is a Windows desktop application that lets you mute the app you are using with a global keyboard shortcut — without switching focus or opening a mixer.

## What it does

Muter runs in the system tray and continuously tracks processes that use audio.

- **Mute/Unmute focused window** — toggle audio for whichever process owns the currently active window. The default shortcut is `F10`, and you can change it in Settings.
- **Process list** — see and search the apps that use audio. Muted apps are labeled and pinned to the top.
- **Overlay** — an always-on-top layer on the primary display, enabled by default:
  - **Notifications** — a popup whenever the shortcut mutes or unmutes an app, with configurable position and duration.
  - **Clock** — an optional clock with 12/24-hour format, optional seconds and configurable position. It fades out on hover.
- **Stats** — how many times you have toggled mute for each app.
- **Settings** — keybinding, theme (light, dark or system), open on startup, start minimized and overlay options.

## Tech stack

- [Electron](https://www.electronjs.org/) — desktop shell
- [React](https://react.dev/) + [MUI](https://mui.com/) — renderer UI
- C# backend ([`MuterApi`](https://github.com/emalsidog/muter-api)) — spawned as a child process; handles Windows audio session enumeration and muting via a JSON-based stdio protocol

## Development

Requires Windows, Node.js and npm.

```bash
npm install
npm start
```

| Command | Description |
|---|---|
| `npm start` | Run the app in development mode |
| `npm run lint` | Run ESLint |
| `npm run package` | Build the app and package it with electron-builder |

The backend is included as a prebuilt executable, `bin/MuterApi.exe`. To update it, build [`muter-api`](https://github.com/emalsidog/muter-api) and replace that file.
