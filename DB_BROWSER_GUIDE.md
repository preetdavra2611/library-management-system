# DB Browser for SQLite - Complete Guide

This guide will help you access and manage your library database using DB Browser for SQLite.

## 🚀 Step 1: Opening Your Database

### Method 1: Direct File Opening
1. **Open DB Browser for SQLite**
2. **Click "Open Database"** button (or File → Open Database)
3. **Navigate to your project folder**: `C:\Users\preet\OneDrive\Desktop\Projects\library`
4. **Select the file**: `library.db`
5. **Click "Open"**

### Method 2: Drag and Drop
1. **Open DB Browser for SQLite**
2. **Navigate to your project folder** in Windows Explorer
3. **Drag `library.db`** into the DB Browser window
4. **The database will open automatically**

## 📊 Step 2: Understanding the Interface

DB Browser has 4 main tabs:

### 1. **Database Structure Tab**
- Shows all tables in your database
- Displays table schemas and relationships
- Your tables: `users`, `books`, `borrowings`

### 2. **Browse Data Tab** (Most Important)
- View and edit data in tables
- Select any table from the dropdown
- See all records in a spreadsheet-like view

### 3. **Execute SQL Tab**
- Run custom SQL queries
- Create, update, delete data
- Advanced database operations

### 4. **Edit Pragmas Tab**
- Database settings and optimization
- Advanced configuration options

## 🔍 Step 3: Exploring Your Data

### View All Tables
1. **Go to "Browse Data" tab**
2. **Select table from dropdown**:
   - `users` - All registered users
   - `books` - All books in library
   - `borrowings` - All borrowing records

### View Users Table
1. **Select "users" from dropdown**
2. **You'll see**:
   - `id` - User ID
   - `username` - Login username
   - `email` - User email
   - `password` - Hashed password
   - `role` - user/admin
   - `created_at` - Registration date

### View Books Table
1. **Select "books" from dropdown**
2. **You'll see**:
   - `id` - Book ID
   - `title` - Book title
   - `author` - Book author
   - `isbn` - ISBN number
   - `genre` - Book genre
   - `published_year` - Publication year
   - `total_copies` - Total copies
   - `available_copies` - Available copies
   - `description` - Book description
   - `created_at` - Added date

### View Borrowings Table
1. **Select "borrowings" from dropdown**
2. **You'll see**:
   - `id` - Borrowing ID
   - `user_id` - User who borrowed
   - `book_id` - Book borrowed
   - `borrow_date` - When borrowed
   - `due_date` - Return due date
   - `return_date` - When returned (if returned)
   - `status` - borrowed/returned

## ✏️ Step 4: Editing Data

### Edit Existing Records
1. **Go to "Browse Data" tab**
2. **Select the table** you want to edit
3. **Click on any cell** to edit
4. **Make your changes**
5. **Press Enter** to save
6. **Click "Write Changes"** button to commit

### Add New Records
1. **Go to "Browse Data" tab**
2. **Select the table** (e.g., "books")
3. **Click "New Record"** button (or right-click → Insert Record)
4. **Fill in the data**:
   - For books: title, author, author, etc.
   - For users: username, email, password (hashed)
5. **Click "Write Changes"** to save

### Delete Records
1. **Right-click on a row**
2. **Select "Delete Record"**
3. **Confirm deletion**
4. **Click "Write Changes"** to commit

## 🔍 Step 5: Using SQL Queries

### Go to "Execute SQL" Tab

### Useful Queries for Your Library:

#### View All Books with Availability
```sql
SELECT id, title, author, genre, total_copies, available_copies 
FROM books 
ORDER BY title;
```

#### Find Books by Genre
```sql
SELECT title, author, genre 
FROM books 
WHERE genre = 'Fiction' 
ORDER BY title;
```

#### View Borrowing History with User Names
```sql
SELECT 
    b.id,
    u.username,
    bk.title,
    b.borrow_date,
    b.due_date,
    b.status
FROM borrowings b
JOIN users u ON b.user_id = u.id
JOIN books bk ON b.book_id = bk.id
ORDER BY b.borrow_date DESC;
```

#### Find Overdue Books
```sql
SELECT 
    u.username,
    bk.title,
    b.due_date
FROM borrowings b
JOIN users u ON b.user_id = u.id
JOIN books bk ON b.book_id = bk.id
WHERE b.status = 'borrowed' 
AND b.due_date < datetime('now');
```

#### Get Library Statistics
```sql
SELECT 
    (SELECT COUNT(*) FROM books) as total_books,
    (SELECT COUNT(*) FROM users) as total_users,
    (SELECT COUNT(*) FROM borrowings) as total_borrowings,
    (SELECT COUNT(*) FROM borrowings WHERE status = 'borrowed') as active_borrowings;
```

#### Search Books
```sql
SELECT title, author, genre, available_copies
FROM books 
WHERE title LIKE '%Harry%' 
OR author LIKE '%Rowling%'
ORDER BY title;
```

## 🛠️ Step 6: Database Management

### Backup Your Database
1. **File → Export → Database to SQL file**
2. **Choose location** and filename
3. **Click "OK"** to create backup

### Restore from Backup
1. **File → Import → Database from SQL file**
2. **Select your backup file**
3. **Click "OK"** to restore

### Optimize Database
1. **Go to "Edit Pragmas" tab**
2. **Click "VACUUM"** to optimize database
3. **Click "ANALYZE"** for better performance

## 📊 Step 7: Advanced Features

### Create Views
```sql
CREATE VIEW book_availability AS
SELECT 
    id, title, author, 
    total_copies, available_copies,
    (total_copies - available_copies) as borrowed_copies
FROM books;
```

### Export Data to CSV
1. **Go to "Browse Data" tab**
2. **Select your table**
3. **File → Export → Table(s) as CSV file**
4. **Choose location and filename**

### Import Data from CSV
1. **File → Import → Table from CSV file**
2. **Select your CSV file**
3. **Configure import settings**
4. **Click "OK"**

## 🔧 Step 8: Troubleshooting

### Common Issues:

#### Database is Locked
- **Solution**: Make sure your server is not running
- **Stop server**: Press `Ctrl+C` in terminal where server is running
- **Then open** DB Browser

#### Cannot Edit Data
- **Solution**: Click "Write Changes" button after making edits
- **Or**: Go to File → Write Changes

#### SQL Query Errors
- **Check syntax**: Make sure SQL is correct
- **Check table names**: Use exact table names (case-sensitive)
- **Check column names**: Use exact column names

### Best Practices:

1. **Always backup** before making major changes
2. **Test queries** on small datasets first
3. **Use transactions** for multiple related changes
4. **Close DB Browser** when done to release locks

## 🎯 Quick Reference Commands

### Essential SQL Commands:
```sql
-- View all data
SELECT * FROM table_name;

-- Count records
SELECT COUNT(*) FROM table_name;

-- Filter data
SELECT * FROM books WHERE genre = 'Fiction';

-- Update data
UPDATE books SET available_copies = 5 WHERE id = 1;

-- Delete data
DELETE FROM books WHERE id = 1;

-- Insert data
INSERT INTO books (title, author) VALUES ('New Book', 'Author Name');
```

## 🚀 Getting Started Checklist

- [ ] Open DB Browser for SQLite
- [ ] Open your `library.db` file
- [ ] Explore the "Browse Data" tab
- [ ] Check all three tables: users, books, borrowings
- [ ] Try running a simple SQL query
- [ ] Make a small edit and save it
- [ ] Create a backup of your database

## 🎉 You're Ready!

Now you can:
- ✅ View all your library data
- ✅ Edit books, users, and borrowing records
- ✅ Run custom SQL queries
- ✅ Export/import data
- ✅ Backup and restore your database

Your library management system database is now fully accessible through DB Browser for SQLite!
