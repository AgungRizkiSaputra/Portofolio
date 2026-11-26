$tempDir = Join-Path $env:TEMP "chrome_headless_test"
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless --disable-gpu --user-data-dir="$tempDir" --screenshot="g:\My Drive\1. MY FILE\PORTOFOLIO\my porto\scratch\main_snap.png" --window-size=1440,2400 "http://localhost:3000/main.html"
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless --disable-gpu --user-data-dir="$tempDir" --screenshot="g:\My Drive\1. MY FILE\PORTOFOLIO\my porto\scratch\all_snap.png" --window-size=1440,2400 "http://localhost:3000/all-projects.html"
Write-Host "Screenshots captured."
