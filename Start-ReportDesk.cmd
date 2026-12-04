@echo off
cd /d "%~dp0"
start "" "http://127.0.0.1:4185"
node software\reportdesk\portal\server.mjs
pause
