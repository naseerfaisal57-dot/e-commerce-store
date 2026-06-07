@echo off
echo ============================================
echo   AlphaShop - Starting Server
echo ============================================

REM Try common Node.js locations
set NODE_PATH=
if exist "C:\Program Files\nodejs\npm.cmd" set NODE_PATH=C:\Program Files\nodejs
if exist "C:\Program Files (x86)\nodejs\npm.cmd" set NODE_PATH=C:\Program Files (x86)\nodejs

if "%NODE_PATH%"=="" (
    echo Node.js not found in standard locations.
    echo Please install Node.js from https://nodejs.org
    echo.
    echo The website still works WITHOUT Node.js ^(mock mode^)!
    echo Just open client\index.html in your browser.
    pause
    exit /b 1
)

set PATH=%NODE_PATH%;%PATH%

echo [1/2] Installing dependencies...
cd /d "%~dp0client\server\config"
call "%NODE_PATH%\npm.cmd" install

echo.
echo [2/2] Starting AlphaShop server...
echo.
echo Server will be available at: http://localhost:5000
echo Open client\index.html in your browser to shop!
echo.
echo Press Ctrl+C to stop the server.
echo.
call "%NODE_PATH%\node.exe" server.js
pause
