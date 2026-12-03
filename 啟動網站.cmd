@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo 請先安裝 Node.js，或使用 README 中的 Python 啟動方式。
  pause
  exit /b 1
)
node scripts\serve.mjs --open
pause
