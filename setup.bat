@echo off
REM RoadSoS AI - Setup Script for Windows
REM Automatic project setup

echo ================================
echo RoadSoS AI - Setup Script
echo ================================
echo.

echo Checking Python installation...
python --version

echo.
echo Creating virtual environment...
python -m venv venv

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo.
echo Installing dependencies...
pip install -r requirements.txt

echo.
echo ================================
echo Setup Complete!
echo ================================
echo.
echo To start the application:
echo 1. Activate virtual environment: venv\Scripts\activate
echo 2. Run application: python app.py
echo 3. Open browser: http://localhost:5000
echo.
pause
