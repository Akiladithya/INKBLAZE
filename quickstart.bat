@echo off
REM Quick start script for MCQ Application (Windows)
REM This script opens two terminals - one for backend, one for frontend

setlocal enabledelayedexpansion

echo.
echo =========================================
echo MCQ Application - Quick Start (Windows)
echo =========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if Python is installed
where python >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python from https://www.python.org/
    pause
    exit /b 1
)

echo ✓ Node.js found
echo ✓ Python found
echo.

REM Start backend
echo Starting Flask Backend...
echo.
start "MCQ Backend" cmd /k "cd backend && python -m venv venv 2>nul & .\venv\Scripts\activate.bat & pip install -r requirements.txt >nul 2>nul & python app.py"

REM Wait a moment for backend to start
timeout /t 3 /nobreak

REM Start frontend
echo Starting React Frontend...
echo.
start "MCQ Frontend" cmd /k "npm start"

echo.
echo =========================================
echo Application Started!
echo =========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Note: It may take 30-60 seconds for both to be fully ready
echo Press Ctrl+C in either terminal to stop
echo.

pause
