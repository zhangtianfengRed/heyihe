@echo off
cd /d "%~dp0"
node analysis\build-web.cjs
if errorlevel 1 goto failed
echo Web: recreation\cocos-3.8.8\build\web
node tools\run-web-preview.cjs
:failed
pause
