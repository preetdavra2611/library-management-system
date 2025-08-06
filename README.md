# 📚 Library Management System

A modern, full-stack library management system built with React.js, Node.js, and SQLite. This application provides a complete solution for managing books, users, and borrowing operations.

## ✨ Features

### 🔐 Authentication & Authorization
- User registration and login
- Role-based access control (Admin/User)
- JWT token authentication
- Secure password hashing

### 📖 Book Management
- Add, edit, and delete books
- Book search and filtering
- Book details with cover images
- ISBN tracking
- Genre categorization
- Published year tracking

### 👥 User Management
- User registration and profiles
- Admin user management
- User activity tracking
- Role-based permissions

### 📚 Borrowing System
- Borrow and return books
- Due date tracking
- Borrowing history
- Status management (borrowed/returned)
- Copy availability tracking

### 🎨 Modern UI/UX
- Responsive design
- Modern React components
- Toast notifications
- Loading states
- Error handling
- Beautiful icons and styling

## 🛠️ Tech Stack

### Frontend
- **React.js** - User interface
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Hot Toast** - Notifications
- **Lucide React** - Additional icons

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **Multer** - File uploads
- **Helmet** - Security headers
- **Express Rate Limit** - Rate limiting

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/library-management-system.git
   cd library-management-system
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   npm install
   
   # Install frontend dependencies
   cd client
   npm install
   cd ..
   ```

3. **Start the development server**
   ```bash
   # Start backend server (from root directory)
   npm start
   
   # Start frontend (in a new terminal, from root directory)
   npm run client
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📋 Default Credentials

### Admin Account
- **Username**: admin
- **Password**: admin123
- **Email**: admin@library.com

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
NODE_ENV=development
JWT_SECRET=your-secret-key-here
PORT=5000
```

### Database
The application uses SQLite by default. The database file (`library.db`) will be created automatically on first run.

## 📁 Project Structure

```
library-management-system/
├── client/                 # React frontend
│   ├── public/            # Static files
│   ├── src/               # Source code
│   │   ├── components/    # React components
│   │   ├── context/       # React context
│   │   └── App.js         # Main app component
│   └── package.json       # Frontend dependencies
├── server.js              # Express server
├── library.db             # SQLite database
├── package.json           # Backend dependencies
└── README.md             # This file
```

## 🚀 Deployment

This project can be deployed to various platforms:

- **Vercel** - For frontend deployment
- **Render** - For full-stack deployment
- **Railway** - Simple deployment
- **Heroku** - Classic choice
- **Netlify** - Frontend only

See `DEPLOYMENT.md` for detailed deployment instructions.

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Rate limiting
- Security headers with Helmet
- CORS protection
- Input validation

## 📊 API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login

### Books
- `GET /api/books` - Get all books
- `POST /api/books` - Add new book (admin only)
- `PUT /api/books/:id` - Update book (admin only)
- `DELETE /api/books/:id` - Delete book (admin only)

### Borrowings
- `POST /api/borrow/:book_id` - Borrow a book
- `POST /api/return/:borrowing_id` - Return a book
- `GET /api/borrowings` - Get borrowing history

### Users
- `GET /api/users` - Get all users (admin only)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React.js team for the amazing framework
- Express.js team for the web framework
- All the open-source contributors whose packages made this possible

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Made with ❤️ by [Your Name]** 