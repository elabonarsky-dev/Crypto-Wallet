@echo off
echo Starting DEX MVP...
echo.
echo Starting both API and Web servers...
echo Backend will run on http://localhost:3001
echo Frontend will run on http://localhost:3000
echo.
echo Press Ctrl+C to stop both servers
echo.

start /B cmd /c "cd apps\api && npm run dev 2>&1"
timeout /t 3 /nobreak > nul
start /B cmd /c "cd apps\web && npm run dev 2>&1"

echo.
echo Servers are starting...
echo Wait 10-15 seconds, then open: http://localhost:3000
echo.
pause

