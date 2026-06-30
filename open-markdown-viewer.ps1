$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Start-Process -FilePath node `
  -ArgumentList @("markdown-viewer-server.js") `
  -WorkingDirectory $root `
  -WindowStyle Hidden

Start-Sleep -Seconds 1
Start-Process "http://127.0.0.1:8766/"
