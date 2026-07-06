@echo off
chcp 65001 >nul
title Deploy Tool Launcher

set SCRIPT_DIR=%~dp0

where powershell >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo PowerShell not found!
    pause
    exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%SCRIPT_DIR%1_打包并上传.ps1"

if %ERRORLEVEL% neq 0 (
    echo Step 1 failed!
    pause
    exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%SCRIPT_DIR%2_远程部署并启动.ps1"

if %ERRORLEVEL% neq 0 (
    echo Step 2 failed!
    pause
    exit /b 1
)

echo Done!
pause
