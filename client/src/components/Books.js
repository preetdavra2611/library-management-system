import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Search, Filter, BookOpen, Edit, Trash2, Eye } from 'lucide-react';

const Books = () => {
  const { user } = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedAuthor, setSelectedAuthor] = useState('');
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (selectedGenre) params.append('genre', selectedGenre);
      if (selectedAuthor) params.append('author', selectedAuthor);

      const response = await axios.get(`/api/books?${params}`);
      setBooks(response.data);

      // Extract unique genres and authors for filters
      const uniqueGenres = [...new Set(response.data.map(book => book.genre).filter(Boolean))];
      const uniqueAuthors = [...new Set(response.data.map(book => book.author).filter(Boolean))];
      
      setGenres(uniqueGenres);
      setAuthors(uniqueAuthors);
    } catch (error) {
      toast.error('Error fetching books');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchBooks();
  };

  const handleDelete = async (bookId) => {
    if (!window.confirm('Are you sure you want to delete this book?')) return;

    try {
      await axios.delete(`/api/books/${bookId}`);
      toast.success('Book deleted successfully');
      fetchBooks();
    } catch (error) {
      toast.error('Error deleting book');
    }
  };

  const handleBorrow = async (bookId) => {
    try {
      await axios.post('/api/borrow', { book_id: bookId });
      toast.success('Book borrowed successfully');
      fetchBooks();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error borrowing book');
    }
  };

  if (loading) {
    return <div className="loading">Loading books...</div>;
  }

  return (
    <div>
      <div className="flex flex-between mb-20">
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: '#495057' }}>
            Library Books
          </h1>
          <p style={{ color: '#6c757d' }}>
            Browse and manage the library collection
          </p>
        </div>
        {user.role === 'admin' && (
          <Link to="/add-book" className="btn btn-primary">
            <BookOpen size={20} style={{ marginRight: '0.5rem' }} />
            Add New Book
          </Link>
        )}
      </div>

      {/* Search and Filters */}
      <div className="card mb-20">
        <form onSubmit={handleSearch}>
          <div className="grid grid-3">
            <div className="form-group">
              <label className="form-label">
                <Search size={16} style={{ marginRight: '0.5rem' }} />
                Search Books
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-control"
                placeholder="Search by title, author, or ISBN..."
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <Filter size={16} style={{ marginRight: '0.5rem' }} />
                Genre
              </label>
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="form-control"
              >
                <option value="">All Genres</option>
                {genres.map(genre => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">
                <Filter size={16} style={{ marginRight: '0.5rem' }} />
                Author
              </label>
              <select
                value={selectedAuthor}
                onChange={(e) => setSelectedAuthor(e.target.value)}
                className="form-control"
              >
                <option value="">All Authors</option>
                {authors.map(author => (
                  <option key={author} value={author}>{author}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-10">
            <button type="submit" className="btn btn-primary">
              Search
            </button>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setSelectedGenre('');
                setSelectedAuthor('');
                fetchBooks();
              }}
              className="btn btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        </form>
      </div>

      {/* Books Grid */}
      {books.length === 0 ? (
        <div className="card text-center">
          <BookOpen size={64} style={{ color: '#6c757d', marginBottom: '1rem' }} />
          <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>No books found</h3>
          <p style={{ color: '#6c757d' }}>
            Try adjusting your search criteria or add some books to the library.
          </p>
        </div>
      ) : (
        <div className="grid grid-3">
          {books.map(book => (
            <div key={book.id} className="card">
              <div style={{ marginBottom: '1rem' }}>
                <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>
                  {book.title}
                </h3>
                <p style={{ color: '#6c757d', marginBottom: '0.5rem' }}>
                  by <strong>{book.author}</strong>
                </p>
                {book.genre && (
                  <span className="badge badge-info" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>
                    {book.genre}
                  </span>
                )}
              </div>

              <div style={{ marginBottom: '1rem' }}>
                {book.description && (
                  <p style={{ color: '#6c757d', fontSize: '0.9rem', lineHeight: '1.4' }}>
                    {book.description.length > 100 
                      ? `${book.description.substring(0, 100)}...` 
                      : book.description
                    }
                  </p>
                )}
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.9rem', color: '#6c757d' }}>
                  <strong>Available:</strong> {book.available_copies} / {book.total_copies}
                </p>
                {book.published_year && (
                  <p style={{ fontSize: '0.9rem', color: '#6c757d' }}>
                    <strong>Published:</strong> {book.published_year}
                  </p>
                )}
                {book.isbn && (
                  <p style={{ fontSize: '0.9rem', color: '#6c757d' }}>
                    <strong>ISBN:</strong> {book.isbn}
                  </p>
                )}
              </div>

              <div className="flex gap-10">
                <Link to={`/books/${book.id}`} className="btn btn-secondary">
                  <Eye size={16} style={{ marginRight: '0.5rem' }} />
                  View
                </Link>
                
                {book.available_copies > 0 && (
                  <button
                    onClick={() => handleBorrow(book.id)}
                    className="btn btn-success"
                  >
                    Borrow
                  </button>
                )}

                {user.role === 'admin' && (
                  <>
                    <Link to={`/books/${book.id}/edit`} className="btn btn-secondary">
                      <Edit size={16} style={{ marginRight: '0.5rem' }} />
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(book.id)}
                      className="btn btn-danger"
                    >
                      <Trash2 size={16} style={{ marginRight: '0.5rem' }} />
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Books; 