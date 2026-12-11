@echo off
setlocal
chcp 65001 >nul
title Dungeon of Sword ^& Magic RPG
cd /d "%~dp0"

if not exist "index.html" (
    echo [ERROR] index.html not found in "%CD%"
    pause
    exit /b 1
)

set "PORT=8765"
netstat -ano | findstr /R /C:":%PORT% .*LISTENING" >nul 2>nul
if %errorlevel%==0 (
    start "" "http://127.0.0.1:%PORT%/index.html"
    exit /b 0
)

where python >nul 2>nul
if %errorlevel%==0 (
    echo ============================================================
    echo   DUNGEON OF SWORD ^& MAGIC RPG
    echo   URL: http://127.0.0.1:%PORT%/index.html
    echo   ^(Keep this window open while playing. Press Ctrl+C to exit^)
    echo ============================================================
    start "" cmd /c "timeout /t 1 /nobreak >nul & start "" http://127.0.0.1:%PORT%/index.html"
    python -m http.server %PORT% --bind 127.0.0.1
    exit /b 0
)

where py >nul 2>nul
if %errorlevel%==0 (
    echo ============================================================
    echo   DUNGEON OF SWORD ^& MAGIC RPG
    echo   URL: http://127.0.0.1:%PORT%/index.html
    echo   ^(Keep this window open while playing. Press Ctrl+C to exit^)
    echo ============================================================
    start "" cmd /c "timeout /t 1 /nobreak >nul & start "" http://127.0.0.1:%PORT%/index.html"
    py -m http.server %PORT% --bind 127.0.0.1
    exit /b 0
)

start "" "%~dp0index.html"
exit /b 0
