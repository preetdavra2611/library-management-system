import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ArrowLeft, BookOpen, Calendar, User, Edit, Trash2 } from 'lucide-react';

const BookDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      const response = await axios.get(`/api/books/${id}`);
      setBook(response.data);
    } catch (error) {
      toast.error('Error fetching book details');
      navigate('/books');
    } finally {
      setLoading(false);
    }
  };

  const handleBorrow = async () => {
    try {
      await axios.post('/api/borrow', { book_id: id });
      toast.success('Book borrowed successfully');
      fetchBook();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error borrowing book');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this book?')) return;

    try {
      await axios.delete(`/api/books/${id}`);
      toast.success('Book deleted successfully');
      navigate('/books');
    } catch (error) {
      toast.error('Error deleting book');
    }
  };

  if (loading) {
    return <div className="loading">Loading book details...</div>;
  }

  if (!book) {
    return (
      <div className="card text-center">
        <h2>Book not found</h2>
        <Link to="/books" className="btn btn-primary">
          Back to Books
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-20">
        <Link to="/books" className="btn btn-secondary" style={{ marginBottom: '1rem' }}>
          <ArrowLeft size={16} style={{ marginRight: '0.5rem' }} />
          Back to Books
        </Link>
        
        <div className="flex flex-between">
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: '#495057' }}>
              {book.title}
            </h1>
            <p style={{ color: '#6c757d', fontSize: '1.1rem' }}>
              by <strong>{book.author}</strong>
            </p>
          </div>
          
          <div className="flex gap-10">
            {book.available_copies > 0 && (
              <button onClick={handleBorrow} className="btn btn-success">
                <BookOpen size={20} style={{ marginRight: '0.5rem' }} />
                Borrow Book
              </button>
            )}
            
            {user.role === 'admin' && (
              <>
                <Link to={`/books/${id}/edit`} className="btn btn-secondary">
                  <Edit size={20} style={{ marginRight: '0.5rem' }} />
                  Edit
                </Link>
                <button onClick={handleDelete} className="btn btn-danger">
                  <Trash2 size={20} style={{ marginRight: '0.5rem' }} />
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 style={{ color: '#495057', marginBottom: '1.5rem' }}>Book Information</h2>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>Title</h3>
            <p style={{ color: '#6c757d', fontSize: '1.1rem' }}>{book.title}</p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>Author</h3>
            <p style={{ color: '#6c757d', fontSize: '1.1rem' }}>{book.author}</p>
          </div>

          {book.description && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>Description</h3>
              <p style={{ color: '#6c757d', lineHeight: '1.6' }}>{book.description}</p>
            </div>
          )}

          <div className="grid grid-2">
            {book.genre && (
              <div style={{ marginBottom: '1rem' }}>
                <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>Genre</h3>
                <span className="badge badge-info">{book.genre}</span>
              </div>
            )}

            {book.published_year && (
              <div style={{ marginBottom: '1rem' }}>
                <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>Published Year</h3>
                <p style={{ color: '#6c757d' }}>{book.published_year}</p>
              </div>
            )}

            {book.isbn && (
              <div style={{ marginBottom: '1rem' }}>
                <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>ISBN</h3>
                <p style={{ color: '#6c757d' }}>{book.isbn}</p>
              </div>
            )}

            <div style={{ marginBottom: '1rem' }}>
              <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>Availability</h3>
              <p style={{ color: '#6c757d' }}>
                {book.available_copies} of {book.total_copies} copies available
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 style={{ color: '#495057', marginBottom: '1.5rem' }}>Quick Actions</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {book.available_copies > 0 ? (
              <button onClick={handleBorrow} className="btn btn-success" style={{ textAlign: 'left' }}>
                <BookOpen size={20} style={{ marginRight: '0.5rem' }} />
                Borrow This Book
              </button>
            ) : (
              <div style={{ 
                padding: '1rem', 
                background: '#f8d7da', 
                border: '1px solid #f5c6cb',
                borderRadius: '8px',
                color: '#721c24'
              }}>
                <strong>Currently Unavailable</strong>
                <p style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                  All copies of this book are currently borrowed.
                </p>
              </div>
            )}

            <Link to="/borrowings" className="btn btn-secondary" style={{ textAlign: 'left' }}>
              <Calendar size={20} style={{ marginRight: '0.5rem' }} />
              View My Borrowings
            </Link>

            <Link to="/books" className="btn btn-secondary" style={{ textAlign: 'left' }}>
              <BookOpen size={20} style={{ marginRight: '0.5rem' }} />
              Browse More Books
            </Link>

            {user.role === 'admin' && (
              <>
                <Link to={`/books/${id}/edit`} className="btn btn-secondary" style={{ textAlign: 'left' }}>
                  <Edit size={20} style={{ marginRight: '0.5rem' }} />
                  Edit Book Details
                </Link>
                
                <button onClick={handleDelete} className="btn btn-danger" style={{ textAlign: 'left' }}>
                  <Trash2 size={20} style={{ marginRight: '0.5rem' }} />
                  Delete Book
                </button>
              </>
            )}
          </div>

          <div style={{ 
            marginTop: '2rem', 
            padding: '1rem', 
            background: '#f8f9fa', 
            borderRadius: '8px',
            border: '1px solid #e9ecef'
          }}>
            <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>Book Status</h3>
            <div className="flex gap-10" style={{ alignItems: 'center' }}>
              <span className={`badge ${
                book.available_copies > 0 ? 'badge-success' : 'badge-danger'
              }`}>
                {book.available_copies > 0 ? 'Available' : 'Unavailable'}
              </span>
              <span style={{ color: '#6c757d', fontSize: '0.9rem' }}>
                {book.available_copies} copies available
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail; 