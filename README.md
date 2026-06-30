# Markdown Viewer

Lightweight local Markdown viewer for opening `.md` files in the browser.

This project is designated for Windows. The included launchers are intended for Windows environments with Node.js installed.

## Files

- `markdown-viewer.html` - the viewer UI
- `markdown-viewer-server.js` - a small local HTTP server
- `open-markdown-viewer.ps1` - PowerShell launcher
- `open-markdown-viewer.bat` - double-click launcher for Windows

## Requirements

- Windows
- Node.js

## Run

You can start the viewer in either of these ways:

```powershell
.\open-markdown-viewer.ps1
```

or by double-clicking:

```text
open-markdown-viewer.bat
```

The app opens at `http://127.0.0.1:8766/`.
