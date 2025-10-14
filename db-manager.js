const sqlite3 = require('sqlite3').verbose();
const readline = require('readline');

class DatabaseManager {
  constructor() {
    this.db = new sqlite3.Database('./library.db');
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  // Display main menu
  showMenu() {
    console.log('\n📚 Library Database Manager');
    console.log('==========================');
    console.log('1. View all books');
    console.log('2. View all users');
    console.log('3. View borrowing history');
    console.log('4. Add a new book');
    console.log('5. Update a book');
    console.log('6. Delete a book');
    console.log('7. Get statistics');
    console.log('8. Search books');
    console.log('9. Exit');
    console.log('==========================');
  }

  // View all books
  async viewBooks() {
    return new Promise((resolve, reject) => {
      this.db.all('SELECT * FROM books ORDER BY title', (err, rows) => {
        if (err) {
          reject(err);
        } else {
          console.log('\n📖 All Books:');
          console.log('ID | Title | Author | Genre | Available Copies');
          console.log('---|-------|--------|-------|------------------');
          rows.forEach(book => {
            console.log(`${book.id} | ${book.title} | ${book.author} | ${book.genre || 'N/A'} | ${book.available_copies}/${book.total_copies}`);
          });
          resolve(rows);
        }
      });
    });
  }

  // View all users
  async viewUsers() {
    return new Promise((resolve, reject) => {
      this.db.all('SELECT id, username, email, role, created_at FROM users ORDER BY username', (err, rows) => {
        if (err) {
          reject(err);
        } else {
          console.log('\n👥 All Users:');
          console.log('ID | Username | Email | Role | Created');
          console.log('---|----------|-------|------|--------');
          rows.forEach(user => {
            console.log(`${user.id} | ${user.username} | ${user.email} | ${user.role} | ${user.created_at}`);
          });
          resolve(rows);
        }
      });
    });
  }

  // View borrowing history
  async viewBorrowings() {
    return new Promise((resolve, reject) => {
      this.db.all(`
        SELECT b.id, u.username, bk.title, b.borrow_date, b.due_date, b.return_date, b.status
        FROM borrowings b
        JOIN users u ON b.user_id = u.id
        JOIN books bk ON b.book_id = bk.id
        ORDER BY b.borrow_date DESC
      `, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          console.log('\n📋 Borrowing History:');
          console.log('ID | User | Book | Borrow Date | Due Date | Status');
          console.log('---|------|------|-------------|----------|-------');
          rows.forEach(borrowing => {
            console.log(`${borrowing.id} | ${borrowing.username} | ${borrowing.title} | ${borrowing.borrow_date} | ${borrowing.due_date} | ${borrowing.status}`);
          });
          resolve(rows);
        }
      });
    });
  }

  // Add a new book
  async addBook() {
    return new Promise((resolve) => {
      this.rl.question('Enter book title: ', (title) => {
        this.rl.question('Enter author: ', (author) => {
          this.rl.question('Enter ISBN (optional): ', (isbn) => {
            this.rl.question('Enter genre (optional): ', (genre) => {
              this.rl.question('Enter published year (optional): ', (published_year) => {
                this.rl.question('Enter total copies (default 1): ', (total_copies) => {
                  this.rl.question('Enter description (optional): ', (description) => {
                    const bookData = {
                      title,
                      author,
                      isbn: isbn || null,
                      genre: genre || null,
                      published_year: published_year ? parseInt(published_year) : null,
                      total_copies: total_copies ? parseInt(total_copies) : 1,
                      description: description || null
                    };

                    this.db.run(
                      'INSERT INTO books (title, author, isbn, genre, published_year, total_copies, available_copies, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                      [bookData.title, bookData.author, bookData.isbn, bookData.genre, bookData.published_year, bookData.total_copies, bookData.total_copies, bookData.description],
                      function(err) {
                        if (err) {
                          console.error('Error adding book:', err.message);
                        } else {
                          console.log(`✅ Book added successfully with ID: ${this.lastID}`);
                        }
                        resolve();
                      }
                    );
                  });
                });
              });
            });
          });
        });
      });
    });
  }

  // Update a book
  async updateBook() {
    return new Promise((resolve) => {
      this.rl.question('Enter book ID to update: ', (id) => {
        this.rl.question('Enter new title (or press Enter to keep current): ', (title) => {
          this.rl.question('Enter new author (or press Enter to keep current): ', (author) => {
            this.rl.question('Enter new total copies (or press Enter to keep current): ', (total_copies) => {
              let query = 'UPDATE books SET ';
              let params = [];
              let updates = [];

              if (title) {
                updates.push('title = ?');
                params.push(title);
              }
              if (author) {
                updates.push('author = ?');
                params.push(author);
              }
              if (total_copies) {
                updates.push('total_copies = ?');
                params.push(parseInt(total_copies));
              }

              if (updates.length === 0) {
                console.log('No changes made.');
                resolve();
                return;
              }

              query += updates.join(', ') + ' WHERE id = ?';
              params.push(id);

              this.db.run(query, params, function(err) {
                if (err) {
                  console.error('Error updating book:', err.message);
                } else if (this.changes === 0) {
                  console.log('❌ Book not found with that ID');
                } else {
                  console.log('✅ Book updated successfully');
                }
                resolve();
              });
            });
          });
        });
      });
    });
  }

  // Delete a book
  async deleteBook() {
    return new Promise((resolve) => {
      this.rl.question('Enter book ID to delete: ', (id) => {
        this.rl.question('Are you sure? (yes/no): ', (confirm) => {
          if (confirm.toLowerCase() === 'yes') {
            this.db.run('DELETE FROM books WHERE id = ?', [id], function(err) {
              if (err) {
                console.error('Error deleting book:', err.message);
              } else if (this.changes === 0) {
                console.log('❌ Book not found with that ID');
              } else {
                console.log('✅ Book deleted successfully');
              }
              resolve();
            });
          } else {
            console.log('❌ Deletion cancelled');
            resolve();
          }
        });
      });
    });
  }

  // Get statistics
  async getStatistics() {
    return new Promise((resolve, reject) => {
      this.db.all(`
        SELECT 
          (SELECT COUNT(*) FROM books) as total_books,
          (SELECT COUNT(*) FROM users) as total_users,
          (SELECT COUNT(*) FROM borrowings) as total_borrowings,
          (SELECT COUNT(*) FROM borrowings WHERE status = 'borrowed') as active_borrowings,
          (SELECT COUNT(*) FROM books WHERE available_copies > 0) as available_books
      `, (err, rows) => {
        if (err) {
          reject(err);
        } else {
          const stats = rows[0];
          console.log('\n📊 Library Statistics:');
          console.log(`Total Books: ${stats.total_books}`);
          console.log(`Total Users: ${stats.total_users}`);
          console.log(`Total Borrowings: ${stats.total_borrowings}`);
          console.log(`Active Borrowings: ${stats.active_borrowings}`);
          console.log(`Available Books: ${stats.available_books}`);
          resolve(stats);
        }
      });
    });
  }

  // Search books
  async searchBooks() {
    return new Promise((resolve) => {
      this.rl.question('Enter search term (title, author, or ISBN): ', (searchTerm) => {
        this.db.all(
          'SELECT * FROM books WHERE title LIKE ? OR author LIKE ? OR isbn LIKE ? ORDER BY title',
          [`%${searchTerm}%`, `%${searchTerm}%`, `%${searchTerm}%`],
          (err, rows) => {
            if (err) {
              console.error('Error searching books:', err.message);
            } else {
              console.log(`\n🔍 Search Results for "${searchTerm}":`);
              if (rows.length === 0) {
                console.log('No books found matching your search.');
              } else {
                console.log('ID | Title | Author | Genre | Available Copies');
                console.log('---|-------|--------|-------|------------------');
                rows.forEach(book => {
                  console.log(`${book.id} | ${book.title} | ${book.author} | ${book.genre || 'N/A'} | ${book.available_copies}/${book.total_copies}`);
                });
              }
            }
            resolve(rows);
          }
        );
      });
    });
  }

  // Main application loop
  async run() {
    console.log('🚀 Database Manager Started');
    
    while (true) {
      this.showMenu();
      
      const choice = await new Promise((resolve) => {
        this.rl.question('Choose an option (1-9): ', resolve);
      });

      try {
        switch (choice) {
          case '1':
            await this.viewBooks();
            break;
          case '2':
            await this.viewUsers();
            break;
          case '3':
            await this.viewBorrowings();
            break;
          case '4':
            await this.addBook();
            break;
          case '5':
            await this.updateBook();
            break;
          case '6':
            await this.deleteBook();
            break;
          case '7':
            await this.getStatistics();
            break;
          case '8':
            await this.searchBooks();
            break;
          case '9':
            console.log('👋 Goodbye!');
            this.db.close();
            this.rl.close();
            process.exit(0);
          default:
            console.log('❌ Invalid option. Please choose 1-9.');
        }
      } catch (error) {
        console.error('❌ Error:', error.message);
      }

      // Wait for user to press Enter before showing menu again
      await new Promise((resolve) => {
        this.rl.question('\nPress Enter to continue...', resolve);
      });
    }
  }
}

// Start the application
const manager = new DatabaseManager();
manager.run().catch(console.error);
