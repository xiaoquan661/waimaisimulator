@echo off
setlocal
chcp 936 >nul
title 重生之我送外卖当卷王 · 本地运行
cd /d "%~dp0"

rem 可选：一键启动.cmd [端口]（默认 4317）
set "PORT=4317"
if not "%~1"=="" set "PORT=%~1"
set "URL=http://127.0.0.1:%PORT%/local/index.html"

rem 依次查找 node：PATH → 常见安装目录 → Cherry Studio 内置 mise 工具链
set "NODE_EXE="
for %%N in (node.exe) do if not defined NODE_EXE if exist "%%~$PATH:N" set "NODE_EXE=%%~$PATH:N"
if not defined NODE_EXE if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" set "NODE_EXE=%LOCALAPPDATA%\Programs\nodejs\node.exe"
if not defined NODE_EXE if exist "%ProgramFiles%\nodejs\node.exe" set "NODE_EXE=%ProgramFiles%\nodejs\node.exe"
if not defined NODE_EXE if exist "%ProgramFiles(x86)%\nodejs\node.exe" set "NODE_EXE=%ProgramFiles(x86)%\nodejs\node.exe"
if not defined NODE_EXE if exist "%APPDATA%\CherryStudio\Toolchain\mise\shims\node.exe" set "NODE_EXE=%APPDATA%\CherryStudio\Toolchain\mise\shims\node.exe"
if not defined NODE_EXE for /d %%D in ("%APPDATA%\CherryStudio\Toolchain\mise\installs\node\*") do if exist "%%~fD\node.exe" set "NODE_EXE=%%~fD\node.exe"

if not defined NODE_EXE (
  echo [X] 未找到 Node.js，请先安装后再双击本文件。
  echo     下载地址: https://nodejs.org/
  echo     已检查: PATH / %%LOCALAPPDATA%%\Programs\nodejs / Program Files\nodejs / Cherry Studio 内置工具链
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
echo   重生之我送外卖当卷王 · 本地服务器启动中
echo   游戏地址: %URL%
echo   关闭本窗口即可停止服务器。
echo.

rem 稍等片刻再打开默认浏览器，避免页面先于服务器加载
if not defined LANE_NO_BROWSER (
  start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Milliseconds 1200; Start-Process '%URL%'"
)

"%NODE_EXE%" tools/serve.cjs %PORT%
echo.
echo 服务器已停止。
pause
