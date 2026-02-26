#!/bin/bash
# CampusVox Quick Start Script for Mac/Linux
# This script starts both backend and mobile servers

echo "🚀 Starting CampusVox..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "✗ Node.js not found. Please install Node.js 20 LTS from nodejs.org"
    exit 1
fi

NODE_VERSION=$(node --version)
echo "✓ Node.js $NODE_VERSION detected"

# Check if backend dependencies are installed
if [ ! -d "backend/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd backend
    npm install
    cd ..
fi

# Check if mobile dependencies are installed
if [ ! -d "mobile/node_modules" ]; then
    echo "📦 Installing mobile dependencies..."
    cd mobile
    npm install
    cd ..
fi

# Check if .env files exist
if [ ! -f "backend/.env" ]; then
    echo "⚠️  backend/.env not found. Copying from .env.example..."
    cp backend/.env.example backend/.env
    echo "⚠️  Please edit backend/.env with your configuration!"
fi

if [ ! -f "mobile/.env" ]; then
    echo "⚠️  mobile/.env not found. Copying from .env.example..."
    cp mobile/.env.example mobile/.env
    echo "⚠️  Please edit mobile/.env with your IP address!"
fi

echo ""
echo "Starting servers..."
echo "Backend: http://localhost:3000"
echo "Mobile: Scan QR code with Expo Go app"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    exit 0
}

trap cleanup EXIT INT TERM

# Start backend in background
cd backend
npm run dev &
BACKEND_PID=$!
cd ..

# Wait a bit for backend to start
sleep 3

# Start mobile (foreground)
cd mobile
npm start
