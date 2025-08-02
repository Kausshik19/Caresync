@echo off
chcp 65001 >nul
echo.
echo ============================================================
echo CareSync Hospital Management System - Master Script
echo ============================================================
echo.

if "%1"=="help" goto help
if "%1"=="install" goto install
if "%1"=="setup" goto setup
if "%1"=="check" goto check
if "%1"=="start" goto start
if "%1"=="all" goto all

:all
echo [1/4] Installing dependencies...
call npm install
cd backend && call npm install && cd ..
cd frontend && call npm install && cd ..
cd dashboard && call npm install && cd ..

echo [2/4] Setting up database...
cd backend
call npm run upload:images
call npm run setup:cloudinary
call npm run check
cd ..

echo [3/4] Starting all services...
echo.
echo Starting Backend...
start "Backend" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul

echo Starting Frontend...
start "Frontend" cmd /k "cd frontend && npm run dev"
timeout /t 3 /nobreak >nul

echo Starting Dashboard...
start "Dashboard" cmd /k "cd dashboard && npm run dev"
timeout /t 3 /nobreak >nul

echo.
echo ============================================================
echo ✅ All services started successfully!
echo ============================================================
echo.
echo 🌐 Access URLs:
echo    Frontend: http://localhost:5173
echo    Dashboard: http://localhost:5174
echo    Backend API: http://localhost:4000
echo.
echo 👥 Login Credentials:
echo    Admin: admin@gmail.com / 123456789
echo    Doctors: [email] / doctor123
echo.
echo Press any key to exit...
pause >nul
goto end

:install
echo Installing dependencies...
call npm install
cd backend && call npm install && cd ..
cd frontend && call npm install && cd ..
cd dashboard && call npm install && cd ..
echo ✅ Dependencies installed successfully!
goto end

:setup
echo Setting up database...
cd backend
call npm run upload:images
call npm run setup:cloudinary
call npm run check
cd ..
echo ✅ Database setup completed!
goto end

:check
echo Verifying setup...
cd backend
call npm run check
cd ..
goto end

:start
echo Starting all services...
echo.
echo Starting Backend...
start "Backend" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul

echo Starting Frontend...
start "Frontend" cmd /k "cd frontend && npm run dev"
timeout /t 3 /nobreak >nul

echo Starting Dashboard...
start "Dashboard" cmd /k "cd dashboard && npm run dev"
timeout /t 3 /nobreak >nul

echo.
echo ✅ All services started successfully!
echo.
echo 🌐 Access URLs:
echo    Frontend: http://localhost:5173
echo    Dashboard: http://localhost:5174
echo    Backend API: http://localhost:4000
echo.
pause
goto end

:help
echo.
echo CareSync Hospital Management System - Available Commands
echo ======================================================
echo.
echo run-all.bat          - Full setup and start all services
echo run-all.bat install  - Install dependencies only
echo run-all.bat setup    - Setup database only
echo run-all.bat check    - Verify setup only
echo run-all.bat start    - Start services only
echo run-all.bat help     - Show this help
echo.
echo Individual Commands:
echo   cd backend
echo   npm run upload:images      # Upload images to Cloudinary
echo   npm run setup:cloudinary   # Setup database with Cloudinary URLs
echo   npm run setup              # Setup with local file paths
echo   npm run setup:admin        # Add admin only
echo   npm run setup:doctors      # Add doctors only
echo   npm run check              # Verify current setup
echo   npm run dev                # Start backend server
echo.
echo   cd frontend
echo   npm run dev                # Start frontend server
echo.
echo   cd dashboard
echo   npm run dev                # Start dashboard server
echo.
echo Login Credentials:
echo   Admin: admin@gmail.com / 123456789
echo   Doctors: [email] / doctor123
echo.
echo Access URLs:
echo   Frontend: http://localhost:5173
echo   Dashboard: http://localhost:5174
echo   Backend API: http://localhost:4000
echo.
goto end

:end 