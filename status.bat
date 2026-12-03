@echo off
title GameLens - Status
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\gamelens.ps1" -Action status
echo.
pause
