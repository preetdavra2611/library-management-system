const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'client/build')));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Database setup
const db = new sqlite3.Database('./library.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  db.serialize(() => {
    // Users table
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'user',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Books table
    db.run(`CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      isbn TEXT UNIQUE,
      genre TEXT,
      published_year INTEGER,
      total_copies INTEGER DEFAULT 1,
      available_copies INTEGER DEFAULT 1,
      description TEXT,
      cover_image TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Borrowings table
    db.run(`CREATE TABLE IF NOT EXISTS borrowings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      book_id INTEGER,
      borrow_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      due_date DATETIME,
      return_date DATETIME,
      status TEXT DEFAULT 'borrowed',
      FOREIGN KEY (user_id) REFERENCES users (id),
      FOREIGN KEY (book_id) REFERENCES books (id)
    )`);

    // Insert default admin user
    const adminPassword = bcrypt.hashSync('admin123', 10);
    db.run(`INSERT OR IGNORE INTO users (username, email, password, role) 
            VALUES ('admin', 'admin@library.com', ?, 'admin')`, [adminPassword]);
  });
}

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Admin middleware
const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

// Routes

// Authentication routes
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;

  db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const validPassword = bcrypt.compareSync(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  });
});

app.post('/api/auth/register', (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  db.run(
    'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
    [username, email, hashedPassword],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'Username or email already exists' });
        }
        return res.status(500).json({ error: 'Database error' });
      }

      const token = jwt.sign(
        { id: this.lastID, username, role: 'user' },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.status(201).json({
        token,
        user: {
          id: this.lastID,
          username,
          email,
          role: 'user'
        }
      });
    }
  );
});

// Books routes
app.get('/api/books', (req, res) => {
  const { search, genre, author } = req.query;
  let query = 'SELECT * FROM books WHERE 1=1';
  let params = [];

  if (search) {
    query += ' AND (title LIKE ? OR author LIKE ? OR isbn LIKE ?)';
    const searchTerm = `%${search}%`;
    params.push(searchTerm, searchTerm, searchTerm);
  }

  if (genre) {
    query += ' AND genre = ?';
    params.push(genre);
  }

  if (author) {
    query += ' AND author = ?';
    params.push(author);
  }

  query += ' ORDER BY title';

  db.all(query, params, (err, books) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(books);
  });
});

app.get('/api/books/:id', (req, res) => {
  db.get('SELECT * FROM books WHERE id = ?', [req.params.id], (err, book) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
  });
});

app.post('/api/books', authenticateToken, requireAdmin, (req, res) => {
  const { title, author, isbn, genre, published_year, total_copies, description } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: 'Title and author are required' });
  }

  db.run(
    'INSERT INTO books (title, author, isbn, genre, published_year, total_copies, available_copies, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [title, author, isbn, genre, published_year, total_copies || 1, total_copies || 1, description],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'ISBN already exists' });
        }
        return res.status(500).json({ error: 'Database error' });
      }

      db.get('SELECT * FROM books WHERE id = ?', [this.lastID], (err, book) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        res.status(201).json(book);
      });
    }
  );
});

app.put('/api/books/:id', authenticateToken, requireAdmin, (req, res) => {
  const { title, author, isbn, genre, published_year, total_copies, description } = req.body;

  db.run(
    'UPDATE books SET title = ?, author = ?, isbn = ?, genre = ?, published_year = ?, total_copies = ?, description = ? WHERE id = ?',
    [title, author, isbn, genre, published_year, total_copies, description, req.params.id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Book not found' });
      }

      db.get('SELECT * FROM books WHERE id = ?', [req.params.id], (err, book) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        res.json(book);
      });
    }
  );
});

app.delete('/api/books/:id', authenticateToken, requireAdmin, (req, res) => {
  db.run('DELETE FROM books WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json({ message: 'Book deleted successfully' });
  });
});

// Borrowing routes
app.post('/api/borrow', authenticateToken, (req, res) => {
  const { book_id } = req.body;
  const user_id = req.user.id;

  db.get('SELECT * FROM books WHERE id = ?', [book_id], (err, book) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    if (book.available_copies <= 0) {
      return res.status(400).json({ error: 'No copies available' });
    }

    const due_date = new Date();
    due_date.setDate(due_date.getDate() + 14); // 2 weeks from now

    db.run(
      'INSERT INTO borrowings (user_id, book_id, due_date) VALUES (?, ?, ?)',
      [user_id, book_id, due_date.toISOString()],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }

        db.run(
          'UPDATE books SET available_copies = available_copies - 1 WHERE id = ?',
          [book_id],
          (err) => {
            if (err) {
              return res.status(500).json({ error: 'Database error' });
            }
            res.json({ message: 'Book borrowed successfully', due_date });
          }
        );
      }
    );
  });
});

app.post('/api/return/:borrowing_id', authenticateToken, (req, res) => {
  const { borrowing_id } = req.params;

  db.get('SELECT * FROM borrowings WHERE id = ?', [borrowing_id], (err, borrowing) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!borrowing) {
      return res.status(404).json({ error: 'Borrowing record not found' });
    }

    db.run(
      'UPDATE borrowings SET return_date = CURRENT_TIMESTAMP, status = ? WHERE id = ?',
      ['returned', borrowing_id],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }

        db.run(
          'UPDATE books SET available_copies = available_copies + 1 WHERE id = ?',
          [borrowing.book_id],
          (err) => {
            if (err) {
              return res.status(500).json({ error: 'Database error' });
            }
            res.json({ message: 'Book returned successfully' });
          }
        );
      }
    );
  });
});

app.get('/api/borrowings', authenticateToken, (req, res) => {
  const user_id = req.user.id;
  const isAdmin = req.user.role === 'admin';

  let query = `
    SELECT b.*, bk.title, bk.author, u.username 
    FROM borrowings b 
    JOIN books bk ON b.book_id = bk.id 
    JOIN users u ON b.user_id = u.id
  `;
  let params = [];

  if (!isAdmin) {
    query += ' WHERE b.user_id = ?';
    params.push(user_id);
  }

  query += ' ORDER BY b.borrow_date DESC';

  db.all(query, params, (err, borrowings) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(borrowings);
  });
});

// User routes
app.get('/api/users', authenticateToken, requireAdmin, (req, res) => {
  db.all('SELECT id, username, email, role, created_at FROM users', (err, users) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(users);
  });
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 