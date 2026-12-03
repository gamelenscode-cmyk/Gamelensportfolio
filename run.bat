@echo off
title GameLens - Starting
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\gamelens.ps1" -Action start
echo.
pause
