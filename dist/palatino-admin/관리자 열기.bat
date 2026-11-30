@echo off
rem Palatino Members admin - starts a local-only web server (http://localhost:4300) and opens the browser.
rem Keep this window open while using the admin screen.
chcp 65001 > nul
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
