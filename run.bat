@echo off
rem Starts the backend and the frontend. The first run takes a few minutes.
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Download it from https://nodejs.org
  pause
  exit /b 1
)

cd /d "%~dp0backend"
if not exist .env (
  echo The .env file is missing. Open a terminal in the backend folder and write:
  echo copy .env.example .env
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installing backend packages...
  call npm install
  if errorlevel 1 goto failed
)

rem add the test data one time only, because seed deletes the old data
if not exist .seeded (
  echo Adding test data...
  call npm run seed
  if errorlevel 1 goto nodb
  echo done> .seeded
)

cd /d "%~dp0frontend"
if not exist node_modules (
  echo Installing frontend packages...
  call npm install
  if errorlevel 1 goto failed
)

start "Warraq backend" /d "%~dp0backend" cmd /k npm start
start "Warraq frontend" /d "%~dp0frontend" cmd /k npm start
echo Warraq is opening on http://localhost:3000
pause
exit /b 0

:nodb
echo.
echo Could not add the test data. Check that MongoDB is running, then try again.
pause
exit /b 1

:failed
echo.
echo npm install failed. Read the error above.
pause
exit /b 1
