#!/bin/bash
# RoadSoS AI - Setup Script
# Automatic project setup for Linux/macOS

echo "================================"
echo "RoadSoS AI - Setup Script"
echo "================================"
echo ""

# Check Python installation
echo "Checking Python installation..."
python3 --version

echo ""
echo "Creating virtual environment..."
python3 -m venv venv

echo "Activating virtual environment..."
source venv/bin/activate

echo ""
echo "Installing dependencies..."
pip install -r requirements.txt

echo ""
echo "================================"
echo "Setup Complete!"
echo "================================"
echo ""
echo "To start the application:"
echo "1. Activate virtual environment: source venv/bin/activate"
echo "2. Run application: python app.py"
echo "3. Open browser: http://localhost:5000"
echo ""
