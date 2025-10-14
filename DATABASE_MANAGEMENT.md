# Database Management Guide

This guide covers various ways to manage your SQLite database for the Library Management System.

## 🗄️ Database Information

- **Database Type**: SQLite
- **Database File**: `library.db`
- **Location**: Project root directory
- **Tables**: users, books, borrowings

## 📊 Method 1: Using SQLite Command Line (Recommended)

### Install SQLite Command Line Tool

**Windows:**
1. Download SQLite from: https://www.sqlite.org/download.html
2. Download "sqlite-tools-win32-x86-*.zip"
3. Extract and add to your PATH

**macOS:**
```bash
brew install sqlite3
```

**Linux:**
```bash
sudo apt-get install sqlite3
```

### Basic SQLite Commands

```bash
# Connect to your database
sqlite3 library.db

# View all tables
.tables

# View table structure
.schema users
.schema books
.schema borrowings

# View all data from a table
SELECT * FROM users;
SELECT * FROM books;
SELECT * FROM borrowings;

# Exit SQLite
.quit
```

### Useful Queries

```sql
-- View all users
SELECT id, username, email, role, created_at FROM users;

-- View all books with availability
SELECT id, title, author, total_copies, available_copies FROM books;

-- View borrowing history
SELECT b.id, u.username, bk.title, b.borrow_date, b.due_date, b.status 
FROM borrowings b 
JOIN users u ON b.user_id = u.id 
JOIN books bk ON b.book_id = bk.id;

-- Count books by genre
SELECT genre, COUNT(*) as count FROM books GROUP BY genre;

-- Find overdue books
SELECT u.username, bk.title, b.due_date 
FROM borrowings b 
JOIN users u ON b.user_id = u.id 
JOIN books bk ON b.book_id = bk.id 
WHERE b.status = 'borrowed' AND b.due_date < datetime('now');
```

## 🛠️ Method 2: Using Database Browser (GUI Tool)

### Install DB Browser for SQLite

1. Download from: https://sqlitebrowser.org/
2. Install and open the application
3. Open your `library.db` file

### Features:
- Visual table browsing
- SQL query editor
- Data editing
- Export/Import capabilities
- Database structure visualization

## 🔧 Method 3: Using Node.js Scripts

### Create a Database Management Script

```javascript
// db-manager.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class DatabaseManager {
  constructor() {
    this.db = new sqlite3.Database('./library.db');
  }

  // View all users
  async getAllUsers() {
    return new Promise((resolve, reject) => {
      this.db.all('SELECT * FROM users', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  // View all books
  async getAllBooks() {
    return new Promise((resolve, reject) => {
      this.db.all('SELECT * FROM books', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  // Add a new book
  async addBook(bookData) {
    return new Promise((resolve, reject) => {
      const { title, author, isbn, genre, published_year, total_copies, description } = bookData;
      this.db.run(
        'INSERT INTO books (title, author, isbn, genre, published_year, total_copies, available_copies, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [title, author, isbn, genre, published_year, total_copies, total_copies, description],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, ...bookData });
        }
      );
    });
  }

  // Update book
  async updateBook(id, bookData) {
    return new Promise((resolve, reject) => {
      const { title, author, isbn, genre, published_year, total_copies, description } = bookData;
      this.db.run(
        'UPDATE books SET title = ?, author = ?, isbn = ?, genre = ?, published_year = ?, total_copies = ?, description = ? WHERE id = ?',
        [title, author, isbn, genre, published_year, total_copies, description, id],
        function(err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
  }

  // Delete book
  async deleteBook(id) {
    return new Promise((resolve, reject) => {
      this.db.run('DELETE FROM books WHERE id = ?', [id], function(err) {
        if (err) reject(err);
        else resolve({ changes: this.changes });
      });
    });
  }

  // Get borrowing statistics
  async getBorrowingStats() {
    return new Promise((resolve, reject) => {
      this.db.all(`
        SELECT 
          COUNT(*) as total_borrowings,
          COUNT(CASE WHEN status = 'borrowed' THEN 1 END) as active_borrowings,
          COUNT(CASE WHEN status = 'returned' THEN 1 END) as returned_borrowings
        FROM borrowings
      `, (err, rows) => {
        if (err) reject(err);
        else resolve(rows[0]);
      });
    });
  }

  // Close database connection
  close() {
    this.db.close();
  }
}

module.exports = DatabaseManager;
```

### Usage Example

```javascript
// example-usage.js
const DatabaseManager = require('./db-manager');

async function main() {
  const db = new DatabaseManager();
  
  try {
    // Get all books
    const books = await db.getAllBooks();
    console.log('All books:', books);
    
    // Get borrowing statistics
    const stats = await db.getBorrowingStats();
    console.log('Borrowing statistics:', stats);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    db.close();
  }
}

main();
```

## 📈 Method 4: Using API Endpoints

Your application already provides API endpoints for database management:

### Authentication Required Endpoints

```bash
# Get all books
curl -X GET http://localhost:5000/api/books

# Get specific book
curl -X GET http://localhost:5000/api/books/1

# Add new book (requires admin token)
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "New Book",
    "author": "Author Name",
    "isbn": "1234567890",
    "genre": "Fiction",
    "published_year": 2023,
    "total_copies": 5,
    "description": "Book description"
  }'

# Update book
curl -X PUT http://localhost:5000/api/books/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Updated Title",
    "author": "Updated Author"
  }'

# Delete book
curl -X DELETE http://localhost:5000/api/books/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🔍 Method 5: Database Backup and Restore

### Backup Database

```bash
# Create backup
cp library.db library_backup_$(date +%Y%m%d_%H%M%S).db

# Or using SQLite
sqlite3 library.db ".backup library_backup.db"
```

### Restore Database

```bash
# Restore from backup
cp library_backup.db library.db
```

## 📊 Method 6: Database Analysis Queries

### Useful Analysis Queries

```sql
-- Most popular books (by borrowings)
SELECT bk.title, bk.author, COUNT(b.id) as borrow_count
FROM books bk
LEFT JOIN borrowings b ON bk.id = b.book_id
GROUP BY bk.id, bk.title, bk.author
ORDER BY borrow_count DESC;

-- User activity
SELECT u.username, COUNT(b.id) as total_borrowings,
       COUNT(CASE WHEN b.status = 'borrowed' THEN 1 END) as active_borrowings
FROM users u
LEFT JOIN borrowings b ON u.id = b.user_id
GROUP BY u.id, u.username
ORDER BY total_borrowings DESC;

-- Books by genre
SELECT genre, COUNT(*) as book_count, 
       SUM(total_copies) as total_copies,
       SUM(available_copies) as available_copies
FROM books 
GROUP BY genre 
ORDER BY book_count DESC;

-- Monthly borrowing trends
SELECT strftime('%Y-%m', borrow_date) as month, COUNT(*) as borrowings
FROM borrowings
GROUP BY strftime('%Y-%m', borrow_date)
ORDER BY month;
```

## 🛡️ Method 7: Database Maintenance

### Regular Maintenance Tasks

```sql
-- Check database integrity
PRAGMA integrity_check;

-- Optimize database
VACUUM;

-- Analyze database for better performance
ANALYZE;

-- Check database size
SELECT page_count * page_size as size FROM pragma_page_count(), pragma_page_size();
```

## 🚨 Troubleshooting

### Common Issues:

1. **Database locked error**:
   - Make sure no other process is using the database
   - Check if the server is running

2. **Permission denied**:
   - Check file permissions on library.db
   - Run with appropriate user permissions

3. **Database corruption**:
   - Use `PRAGMA integrity_check;` to check
   - Restore from backup if needed

### Database Recovery:

```sql
-- Check for corruption
PRAGMA integrity_check;

-- If corruption found, try to recover
PRAGMA quick_check;
```

## 📝 Best Practices

1. **Regular Backups**: Create backups before major changes
2. **Index Optimization**: Monitor query performance
3. **Data Validation**: Always validate data before insertion
4. **Connection Management**: Close connections properly
5. **Error Handling**: Implement proper error handling in scripts

## 🎯 Quick Commands Reference

```bash
# Connect to database
sqlite3 library.db

# View all tables
.tables

# View table structure
.schema

# Export data to CSV
.mode csv
.output books.csv
SELECT * FROM books;

# Import data from CSV
.mode csv
.import books.csv books

# Exit
.quit
```

This comprehensive guide gives you multiple ways to manage your SQLite database effectively!
