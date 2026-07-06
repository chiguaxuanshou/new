@echo off
chcp 65001 >nul
title Deploy Tool

set SCRIPT_DIR=%~dp0

powershell -NoProfile -ExecutionPolicy Bypass -File "%SCRIPT_DIR%upload.ps1"

if %ERRORLEVEL% neq 0 (
    echo Upload failed!
    pause
    exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%SCRIPT_DIR%deploy.ps1"

if %ERRORLEVEL% neq 0 (
    echo Deploy failed!
    pause
    exit /b 1
)

echo Done!
pause
