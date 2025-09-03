# 🚀 Vercel Deployment Guide

This guide will help you deploy your library management system to Vercel.

## 📋 Prerequisites

1. **GitHub Repository**: Your code should be on GitHub
2. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
3. **Backend Hosting**: You'll need to deploy your backend separately (Railway, Render, etc.)

## 🎯 Step-by-Step Deployment

### Step 1: Deploy Backend First

Since Vercel is best for frontend, deploy your backend to Railway or Render:

#### Option A: Railway (Recommended)
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables:
   - `NODE_ENV`: production
   - `JWT_SECRET`: (generate a secure random string)
6. Note your backend URL (e.g., `https://your-app.railway.app`)

#### Option B: Render
1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Click "New Web Service"
4. Connect your repository
5. Configure:
   - **Name**: library-backend
   - **Environment**: Node
   - **Build Command**: `npm run install-client && npm run build`
   - **Start Command**: `npm start`
6. Add environment variables:
   - `NODE_ENV`: production
   - `JWT_SECRET`: (generate a secure random string)
7. Note your backend URL (e.g., `https://your-app.onrender.com`)

### Step 2: Deploy Frontend to Vercel

1. **Go to Vercel Dashboard**
2. **Click "New Project"**
3. **Import your GitHub repository**
4. **Configure the project**:
   - **Framework Preset**: Other
   - **Root Directory**: `./` (leave as is)
   - **Build Command**: `cd client && npm install && npm run build`
   - **Output Directory**: `client/build`
   - **Install Command**: `npm install`

5. **Add Environment Variables**:
   - `REACT_APP_API_URL`: Your backend URL (e.g., `https://your-app.railway.app`)

6. **Click "Deploy"**

## 🔧 Configuration Files

### vercel.json (Already created)
```json
{
  "version": 2,
  "builds": [
    {
      "src": "client/package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "build"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

### Environment Variables
Set these in Vercel dashboard:
```
REACT_APP_API_URL=https://your-backend-url.com
```

## 🐛 Troubleshooting

### Build Error: "npm run build" exited with 1

**Solution**: 
1. Check that all dependencies are installed
2. Ensure the build command is correct: `cd client && npm install && npm run build`
3. Check the build logs for specific errors

### API Calls Not Working

**Solution**:
1. Make sure `REACT_APP_API_URL` is set correctly
2. Update your components to use the API configuration
3. Check CORS settings on your backend

### CORS Errors

**Solution**:
1. Update your backend CORS settings to allow your Vercel domain
2. Add your Vercel URL to the allowed origins

## 📝 Update Your Components

You need to update your API calls to use the configuration. Here's an example:

### Before:
```javascript
const response = await axios.post('/api/auth/login', formData);
```

### After:
```javascript
import API_ENDPOINTS from '../config';
const response = await axios.post(API_ENDPOINTS.LOGIN, formData);
```

## 🔄 Update All Components

Run these commands to update all your components:

```bash
# Update Login.js
sed -i 's|/api/auth/login|API_ENDPOINTS.LOGIN|g' client/src/components/Login.js

# Update Register.js
sed -i 's|/api/auth/register|API_ENDPOINTS.REGISTER|g' client/src/components/Register.js

# Update other components similarly
```

## ✅ Testing Your Deployment

After deployment, test:
1. **Frontend**: Visit your Vercel URL
2. **Login**: Try logging in with admin/admin123
3. **API Calls**: Check browser console for any errors
4. **Backend**: Ensure your backend URL is accessible

## 🎯 Final URLs

- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-backend.railway.app` (or Render)

## 🆘 Common Issues

1. **Build fails**: Check package.json and dependencies
2. **API errors**: Verify backend URL and CORS settings
3. **Environment variables**: Make sure they're set in Vercel dashboard
4. **Database**: Ensure your backend database is working

## 📞 Support

If you encounter issues:
1. Check Vercel build logs
2. Verify backend is running
3. Test API endpoints directly
4. Check browser console for errors

---

**Happy Deploying! 🚀** 