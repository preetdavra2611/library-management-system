# Library Management System - Setup Guide

This guide will help you set up and run your Library Management System step by step.

## 📋 Prerequisites

Before starting, make sure you have the following installed:

1. **Node.js** (version 14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

## 🚀 Step-by-Step Setup

### Step 1: Navigate to Project Directory
```bash
cd C:\Users\preet\OneDrive\Desktop\Projects\library
```

### Step 2: Install Backend Dependencies
```bash
npm install
```
This will install all required packages including:
- express (web framework)
- sqlite3 (database)
- cors (cross-origin requests)
- bcryptjs (password hashing)
- jsonwebtoken (authentication)
- helmet (security)
- express-rate-limit (rate limiting)

### Step 3: Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```
This will install React and all frontend dependencies.

### Step 4: Build the Frontend
```bash
npm run build
```
This creates an optimized production build of the React frontend.

### Step 5: Start the Server
```bash
npm start
```

## 🌐 Accessing the Application

Once the server is running, you can access the application at:

- **Main Application**: http://localhost:5000
- **API Endpoints**: http://localhost:5000/api/

## 👤 Default Login Credentials

The system comes with a default admin account:

- **Username**: `admin`
- **Password**: `admin123`
- **Role**: Administrator

## 🔧 Development Mode

If you want to run in development mode with hot reloading:

### For Backend Development:
```bash
npm run dev
```

### For Frontend Development:
```bash
npm run client
```

## 📊 Database Information

- **Database Type**: SQLite
- **Database File**: `library.db` (created automatically)
- **Location**: Project root directory

The database will be created automatically when you first run the server.

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the production server |
| `npm run dev` | Start server in development mode |
| `npm run client` | Start React development server |
| `npm run build` | Build React app for production |
| `npm run install-client` | Install client dependencies |

## 🔍 API Endpoints

The system provides the following API endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get specific book
- `POST /api/books` - Create new book (Admin only)
- `PUT /api/books/:id` - Update book (Admin only)
- `DELETE /api/books/:id` - Delete book (Admin only)

### Borrowings
- `POST /api/borrow` - Borrow a book
- `POST /api/return/:id` - Return a book
- `GET /api/borrowings` - Get borrowing history

### Users
- `GET /api/users` - Get all users (Admin only)

## 🎯 Features

### For Regular Users:
- Browse and search books
- Borrow books
- View borrowing history
- Return books
- User registration and login

### For Administrators:
- All user features
- Add, edit, and delete books
- Manage users
- View all borrowing records
- Dashboard with statistics

## 🚨 Troubleshooting

### Common Issues:

1. **Port 5000 already in use**:
   - Change the port in `server.js` or kill the process using port 5000

2. **Database connection error**:
   - Make sure you have write permissions in the project directory
   - Check if `library.db` file is not corrupted

3. **Frontend build errors**:
   - Delete `node_modules` and `package-lock.json` in client folder
   - Run `npm install` again in client directory

4. **Module not found errors**:
   - Run `npm install` in both root and client directories
   - Make sure all dependencies are installed

### Security Notes:
- Change the default admin password after first login
- The JWT secret is set to 'your-secret-key' by default - change this in production
- Rate limiting is enabled (100 requests per 15 minutes per IP)

## 📁 Project Structure

```
library/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/         # React context
│   │   └── ...
│   └── build/              # Production build
├── server.js              # Main server file
├── library.db             # SQLite database
├── package.json           # Backend dependencies
└── README.md
```

## 🎉 Success!

If everything is set up correctly, you should see:
- Server running on port 5000
- Database connected successfully
- React app served from the build directory

You can now access your Library Management System at http://localhost:5000!

## 📞 Support

If you encounter any issues:
1. Check the console output for error messages
2. Verify all dependencies are installed
3. Make sure no other application is using port 5000
4. Check file permissions in the project directory
