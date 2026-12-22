@echo off
chdir /d "%~dp0"
echo Importing your Instagram items...
node tools\import-instagram.js
echo.
echo Done. Refresh the website to see your items.
pause
