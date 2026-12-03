@echo off
title GameLens - Stopping
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\gamelens.ps1" -Action stop
echo.
pause
