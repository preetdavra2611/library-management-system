#!/bin/bash

# Library Management System Deployment Script
echo "🚀 Library Management System Deployment Script"
echo "=============================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install
cd client && npm install && cd ..

# Build the application
echo "🔨 Building the application..."
npm run build

echo "✅ Build completed successfully!"

echo ""
echo "🎯 Deployment Options:"
echo "1. Vercel (Recommended for React apps)"
echo "2. Render (Full-stack hosting)"
echo "3. Railway (Simple deployment)"
echo "4. Heroku (Classic choice)"
echo "5. Netlify (Frontend only)"

echo ""
echo "📋 Next Steps:"
echo "1. Push your code to GitHub"
echo "2. Choose a hosting platform from the options above"
echo "3. Follow the deployment guide in DEPLOYMENT.md"
echo "4. Set up environment variables (NODE_ENV=production, JWT_SECRET)"
echo ""
echo "💡 Quick Start Commands:"
echo "- For Vercel: npm install -g vercel && vercel"
echo "- For Railway: Visit railway.app and connect your GitHub repo"
echo "- For Render: Visit render.com and create a new web service"
echo ""
echo "📖 For detailed instructions, see DEPLOYMENT.md" 