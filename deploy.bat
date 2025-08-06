@echo off
echo 🚀 Library Management System Deployment Script
echo ==============================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ Node.js and npm are installed

REM Install dependencies
echo 📦 Installing dependencies...
npm install
cd client && npm install && cd ..

REM Build the application
echo 🔨 Building the application...
npm run build

echo ✅ Build completed successfully!

echo.
echo 🎯 Deployment Options:
echo 1. Vercel (Recommended for React apps)
echo 2. Render (Full-stack hosting)
echo 3. Railway (Simple deployment)
echo 4. Heroku (Classic choice)
echo 5. Netlify (Frontend only)

echo.
echo 📋 Next Steps:
echo 1. Push your code to GitHub
echo 2. Choose a hosting platform from the options above
echo 3. Follow the deployment guide in DEPLOYMENT.md
echo 4. Set up environment variables (NODE_ENV=production, JWT_SECRET)
echo.
echo 💡 Quick Start Commands:
echo - For Vercel: npm install -g vercel && vercel
echo - For Railway: Visit railway.app and connect your GitHub repo
echo - For Render: Visit render.com and create a new web service
echo.
echo 📖 For detailed instructions, see DEPLOYMENT.md
pause 