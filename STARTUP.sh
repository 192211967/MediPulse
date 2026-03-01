#!/bin/bash

# Medicine Reminder System - Startup Script for macOS/Linux

echo ""
echo "╔══════════════════════════════════════════════════════════════════╗"
echo "║      Medicine Reminder System - SETUP & STARTUP GUIDE           ║"
echo "╚══════════════════════════════════════════════════════════════════╝"
echo ""

# Check system requirements
echo "[1] SYSTEM REQUIREMENTS CHECK"
echo "================================"
echo "Node.js version:"
node --version
echo ""
echo "npm version:"
npm --version
echo ""

echo "[2] BACKEND SETUP (Manual Steps Required)"
echo "=========================================="
echo ""
echo "Step 1: Install Java 11+"
echo "  macOS: brew install java"
echo "  Linux: sudo apt-get install default-jdk"
echo "  Verify: java -version"
echo ""
echo "Step 2: Install Maven"
echo "  macOS: brew install maven"
echo "  Linux: sudo apt-get install maven"
echo "  Verify: mvn -version"
echo ""
echo "Step 3: Configure Backend"
echo "  Edit: ./backend/src/main/resources/application.properties"
echo "  Update MongoDB, Gmail, Twilio, and JWT settings"
echo ""
echo "Step 4: Build and Run Backend"
echo "  cd backend"
echo "  mvn clean install"
echo "  mvn spring-boot:run"
echo ""

echo "[3] FRONTEND SETUP"
echo "=================="
cd frontend
npm install --legacy-peer-deps
echo "Dependencies installed!"
echo ""

echo "[4] START FRONTEND"
echo "=================="
echo "Starting React development server..."
echo "Frontend will run on: http://localhost:3000"
echo ""

npm start
