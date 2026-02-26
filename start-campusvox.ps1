# CampusVox Quick Start Script for Windows
# This script starts both backend and mobile servers

Write-Host "🚀 Starting CampusVox..." -ForegroundColor Green
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js $nodeVersion detected" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found. Please install Node.js 20 LTS from nodejs.org" -ForegroundColor Red
    exit 1
}

# Check if backend dependencies are installed
if (-not (Test-Path "backend/node_modules")) {
    Write-Host "📦 Installing backend dependencies..." -ForegroundColor Yellow
    Set-Location backend
    npm install
    Set-Location ..
}

# Check if mobile dependencies are installed
if (-not (Test-Path "mobile/node_modules")) {
    Write-Host "📦 Installing mobile dependencies..." -ForegroundColor Yellow
    Set-Location mobile
    npm install
    Set-Location ..
}

# Check if .env files exist
if (-not (Test-Path "backend/.env")) {
    Write-Host "⚠️  backend/.env not found. Copying from .env.example..." -ForegroundColor Yellow
    Copy-Item "backend/.env.example" "backend/.env"
    Write-Host "⚠️  Please edit backend/.env with your configuration!" -ForegroundColor Yellow
}

if (-not (Test-Path "mobile/.env")) {
    Write-Host "⚠️  mobile/.env not found. Copying from .env.example..." -ForegroundColor Yellow
    Copy-Item "mobile/.env.example" "mobile/.env"
    Write-Host "⚠️  Please edit mobile/.env with your IP address!" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Starting servers..." -ForegroundColor Green
Write-Host "Backend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "Mobile: Scan QR code with Expo Go app" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop both servers" -ForegroundColor Yellow
Write-Host ""

# Start backend in background
$backendJob = Start-Job -ScriptBlock {
    Set-Location $using:PWD/backend
    npm run dev
}

# Wait a bit for backend to start
Start-Sleep -Seconds 3

# Start mobile (this will be the foreground process)
Set-Location mobile
npm start

# Cleanup: Stop backend when mobile stops
Stop-Job $backendJob
Remove-Job $backendJob
