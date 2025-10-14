# 🚀 Quick Start: Access Your Database with DB Browser

## 📍 Your Database Location
```
C:\Users\preet\OneDrive\Desktop\Projects\library\library.db
```

## 🎯 Step-by-Step Instructions

### Step 1: Open DB Browser for SQLite
1. **Launch** DB Browser for SQLite from your desktop or start menu
2. **You'll see** the main interface with 4 tabs at the top

### Step 2: Open Your Database
1. **Click "Open Database"** button (top-left)
2. **Navigate to**: `C:\Users\preet\OneDrive\Desktop\Projects\library`
3. **Select**: `library.db`
4. **Click "Open"**

### Step 3: Explore Your Data
1. **Click "Browse Data" tab** (second tab)
2. **Select table from dropdown**:
   - **users** - See all registered users
   - **books** - See all books in library  
   - **borrowings** - See all borrowing records

### Step 4: View Your Data
- **Users table**: Shows admin and any registered users
- **Books table**: Shows all books (initially empty)
- **Borrowings table**: Shows borrowing history (initially empty)

## 🔍 What You'll See

### Users Table (Default Admin User)
| id | username | email | role | created_at |
|----|----------|-------|------|------------|
| 1  | admin    | admin@library.com | admin | 2025-01-13... |

### Books Table (Empty Initially)
| id | title | author | isbn | genre | total_copies | available_copies |
|----|-------|--------|------|-------|--------------|------------------|
| (empty) |

### Borrowings Table (Empty Initially)
| id | user_id | book_id | borrow_date | due_date | status |
|----|---------|---------|-------------|----------|--------|
| (empty) |

## ✏️ Try These Actions

### 1. Add a Test Book
1. **Go to "Browse Data" tab**
2. **Select "books" from dropdown**
3. **Click "New Record"** button
4. **Fill in**:
   - title: "Harry Potter"
   - author: "J.K. Rowling"
   - genre: "Fantasy"
   - total_copies: 3
   - available_copies: 3
5. **Click "Write Changes"**

### 2. Run a SQL Query
1. **Go to "Execute SQL" tab**
2. **Type this query**:
```sql
SELECT * FROM books;
```
3. **Click "Execute"** (play button)**

### 3. View All Users
1. **Go to "Execute SQL" tab**
2. **Type this query**:
```sql
SELECT username, email, role FROM users;
```
3. **Click "Execute"**

## 🛠️ Common Tasks

### Add a New Book
```sql
INSERT INTO books (title, author, genre, total_copies, available_copies) 
VALUES ('The Great Gatsby', 'F. Scott Fitzgerald', 'Fiction', 2, 2);
```

### View Available Books
```sql
SELECT title, author, available_copies 
FROM books 
WHERE available_copies > 0;
```

### Get Library Statistics
```sql
SELECT 
    COUNT(*) as total_books,
    SUM(total_copies) as total_copies,
    SUM(available_copies) as available_copies
FROM books;
```

## ⚠️ Important Notes

1. **Stop your server** before opening database in DB Browser
   - Press `Ctrl+C` in the terminal where server is running
   - Then open DB Browser

2. **Always click "Write Changes"** after editing data
   - Your changes won't save until you click this button

3. **Backup your database** before making major changes
   - File → Export → Database to SQL file

## 🎉 You're Ready!

Now you can:
- ✅ View all your library data
- ✅ Add, edit, and delete books
- ✅ Manage users
- ✅ View borrowing history
- ✅ Run custom SQL queries
- ✅ Export/import data

Your database is now fully accessible through DB Browser for SQLite!
