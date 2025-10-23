@echo off
echo Starting Baihe Game...
echo.

REM Check if node_modules folder exists
if not exist "node_modules" (
    echo Dependencies not found, installing...
    echo.
    npm install
    if errorlevel 1 (
        echo.
        echo Installation failed! Please check your network connection or try:
        echo npm install --registry https://registry.npmmirror.com
        echo.
        pause
        exit /b 1
    )
    echo.
    echo Dependencies installed successfully!
    echo.
)

echo Starting game...
npm run dev

if errorlevel 1 (
    echo.
    echo Failed to start! Please check error messages.
    pause
)