@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
echo [Build] Starting Douyin game build...
echo [Build] Project: %CD%
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required. Install Node.js and reopen this window.
  pause
  exit /b 1
)
node tools\build-douyin.cjs %*
set "build_result=%errorlevel%"
if "%build_result%"=="0" echo [Build] Completed. Output folders are shown above.
if not "%build_result%"=="0" echo Build failed. Read the message above.
pause
exit /b %build_result%
