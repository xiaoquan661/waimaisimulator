@echo off
setlocal
chcp 936 >nul
title 巷里速递 · 本地运行
cd /d "%~dp0"

rem 可选：一键启动.cmd [端口]（默认 4317）
set "PORT=4317"
if not "%~1"=="" set "PORT=%~1"
set "URL=http://127.0.0.1:%PORT%/local/index.html"

where node >nul 2>nul
if errorlevel 1 (
  echo [X] 未找到 Node.js，请先安装后再双击本文件。
  echo     下载地址: https://nodejs.org/
  pause
  exit /b 1
)

rem 端口已被占用（本地服务器已在运行）→ 直接打开页面
powershell -NoProfile -Command "try { $c = New-Object Net.Sockets.TcpClient('127.0.0.1', %PORT%); $c.Close(); exit 0 } catch { exit 1 }"
if not errorlevel 1 (
  echo 本地服务器已在运行，正在打开游戏...
  if not defined LANE_NO_BROWSER start "" "%URL%"
  exit /b 0
)

echo.
echo   巷里速递 · 本地服务器启动中
echo   游戏地址: %URL%
echo   关闭本窗口即可停止服务器。
echo.

rem 稍等片刻再打开默认浏览器，避免页面先于服务器加载
if not defined LANE_NO_BROWSER (
  start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Milliseconds 1200; Start-Process '%URL%'"
)

node tools/serve.cjs %PORT%
echo.
echo 服务器已停止。
pause