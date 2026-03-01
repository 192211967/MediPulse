@echo off
REM Medicine Reminder System - Quick Setup Guide

echo.
echo ╔══════════════════════════════════════════════════════════════════╗
echo ║      Medicine Reminder System - SETUP & STARTUP GUIDE           ║
echo ╚══════════════════════════════════════════════════════════════════╝
echo.

echo [1] SYSTEM REQUIREMENTS CHECK
echo ================================
node --version
npm --version
echo.

echo [2] BACKEND SETUP (Manual Steps Required)
echo ==========================================
echo.
echo Step 1: Install Java 11+ 
echo   Download from: https://www.oracle.com/java/technologies/downloads/
echo   Verify: java -version
echo.
echo Step 2: Install Maven
echo   Download from: https://maven.apache.org/download.cgi
echo   Verify: mvn -version
echo.
echo Step 3: Configure Backend
echo   Navigate to: %CD%\..\backend\src\main\resources\application.properties
echo   Update these values:
echo     - spring.data.mongodb.uri (MongoDB Atlas connection string)
echo     - spring.mail.username (Gmail email)
echo     - spring.mail.password (Gmail app password)
echo     - twilio.account.sid (Twilio SID)
echo     - twilio.auth.token (Twilio auth token)
echo     - twilio.phone.number (Twilio phone number)
echo     - jwt.secret (any random secret string)
echo.
echo Step 4: Build and Run Backend
echo   cd ..\backend
echo   mvn clean install
echo   mvn spring-boot:run
echo   Backend will run on: http://localhost:8080
echo.

echo [3] FRONTEND SETUP (Automated)
echo ===============================
echo Installing frontend dependencies...
cd /d "%CD%"
npm install --legacy-peer-deps
echo Dependencies installed!
echo.

echo [4] START FRONTEND
echo ==================
echo Starting React development server...
echo Frontend will run on: http://localhost:3000
echo.
echo Press any key to start the frontend...
pause

npm start

echo.
echo Frontend started! Open http://localhost:3000 in your browser
echo Make sure backend is also running on http://localhost:8080
