@echo off
cd /d "%~dp0"
node analysis\build-android-preview.cjs
if errorlevel 1 (echo APK build failed.) else (echo APK: output\apk\NaoziGenbushang-offline.apk)
pause
