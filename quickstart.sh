#!/bin/bash
# Quick start script for MCQ Application (macOS/Linux)
# This script opens two terminals - one for backend, one for frontend

echo ""
echo "========================================="
echo "MCQ Application - Quick Start (Unix/Mac)"
echo "========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed or not in PATH"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python 3 is not installed or not in PATH"
    echo "Please install Python from https://www.python.org/"
    exit 1
fi

echo "✓ Node.js found: $(node --version)"
echo "✓ Python found: $(python3 --version)"
echo ""

# Make sure we're in the project root
if [ ! -f "package.json" ]; then
    echo "ERROR: package.json not found. Please run this script from the project root."
    exit 1
fi

# Create .env if it doesn't exist
if [ ! -f ".env" ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
fi

echo "Starting Flask Backend..."
echo ""

# Start backend in a new terminal (macOS) or tmux session (Linux)
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS - use open command
    open -a Terminal --args bash -c "cd '$(pwd)/backend' && python3 -m venv venv && source venv/bin/activate && pip install -r requirements.txt > /dev/null 2>&1 && python3 app.py"
else
    # Linux - use gnome-terminal or xterm
    if command -v gnome-terminal &> /dev/null; then
        gnome-terminal --title="MCQ Backend" -- bash -c "cd '$(pwd)/backend' && python3 -m venv venv && source venv/bin/activate && pip install -r requirements.txt > /dev/null 2>&1 && python3 app.py; exec bash"
    elif command -v xterm &> /dev/null; then
        xterm -title "MCQ Backend" -e bash -c "cd '$(pwd)/backend' && python3 -m venv venv && source venv/bin/activate && pip install -r requirements.txt > /dev/null 2>&1 && python3 app.py; exec bash" &
    else
        echo "Please start the backend manually:"
        echo "  cd backend"
        echo "  python3 -m venv venv"
        echo "  source venv/bin/activate"
        echo "  pip install -r requirements.txt"
        echo "  python3 app.py"
    fi
fi

# Wait for backend to start
sleep 3

echo "Starting React Frontend..."
echo ""

if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    open -a Terminal --args bash -c "cd '$(pwd)' && npm start"
else
    # Linux
    if command -v gnome-terminal &> /dev/null; then
        gnome-terminal --title="MCQ Frontend" -- bash -c "cd '$(pwd)' && npm start; exec bash"
    elif command -v xterm &> /dev/null; then
        xterm -title "MCQ Frontend" -e bash -c "cd '$(pwd)' && npm start; exec bash" &
    else
        echo "Please start the frontend manually:"
        echo "  npm start"
    fi
fi

echo ""
echo "========================================="
echo "Application Started!"
echo "========================================="
echo ""
echo "Backend:  http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "Note: It may take 30-60 seconds for both to be fully ready"
echo ""
