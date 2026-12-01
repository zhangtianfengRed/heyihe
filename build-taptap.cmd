@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
node tools\build-taptap.cjs %*
exit /b %errorlevel%
