import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Calendar, Clock, CheckCircle, AlertCircle, BookOpen } from 'lucide-react';

const Borrowings = () => {
  const { user } = useContext(AuthContext);
  const [borrowings, setBorrowings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBorrowings();
  }, []);

  const fetchBorrowings = async () => {
    try {
      const response = await axios.get('/api/borrowings');
      setBorrowings(response.data);
    } catch (error) {
      toast.error('Error fetching borrowings');
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = async (borrowingId) => {
    try {
      await axios.post(`/api/return/${borrowingId}`);
      toast.success('Book returned successfully');
      fetchBorrowings();
    } catch (error) {
      toast.error('Error returning book');
    }
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };

  const getDaysRemaining = (dueDate) => {
    const due = new Date(dueDate);
    const now = new Date();
    const diffTime = due - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (loading) {
    return <div className="loading">Loading borrowings...</div>;
  }

  return (
    <div>
      <div className="mb-20">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: '#495057' }}>
          My Borrowings
        </h1>
        <p style={{ color: '#6c757d' }}>
          Track your borrowed books and return them on time
        </p>
      </div>

      {borrowings.length === 0 ? (
        <div className="card text-center">
          <BookOpen size={64} style={{ color: '#6c757d', marginBottom: '1rem' }} />
          <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>No borrowings found</h3>
          <p style={{ color: '#6c757d' }}>
            You haven't borrowed any books yet. Start exploring the library!
          </p>
        </div>
      ) : (
        <div className="grid grid-2">
          {borrowings.map((borrowing) => (
            <div key={borrowing.id} className="card">
              <div className="flex flex-between" style={{ marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>
                    {borrowing.title}
                  </h3>
                  <p style={{ color: '#6c757d', marginBottom: '0.5rem' }}>
                    by <strong>{borrowing.author}</strong>
                  </p>
                  <p style={{ color: '#6c757d', fontSize: '0.9rem' }}>
                    Borrowed by: <strong>{borrowing.username}</strong>
                  </p>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <span className={`badge ${
                    borrowing.status === 'borrowed' 
                      ? (isOverdue(borrowing.due_date) ? 'badge-danger' : 'badge-warning')
                      : 'badge-success'
                  }`}>
                    {borrowing.status === 'borrowed' ? (
                      <>
                        {isOverdue(borrowing.due_date) ? (
                          <>
                            <AlertCircle size={12} style={{ marginRight: '0.25rem' }} />
                            Overdue
                          </>
                        ) : (
                          <>
                            <Clock size={12} style={{ marginRight: '0.25rem' }} />
                            Borrowed
                          </>
                        )}
                      </>
                    ) : (
                      <>
                        <CheckCircle size={12} style={{ marginRight: '0.25rem' }} />
                        Returned
                      </>
                    )}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <div className="grid grid-2">
                  <div>
                    <p style={{ fontSize: '0.9rem', color: '#6c757d', marginBottom: '0.25rem' }}>
                      <strong>Borrowed:</strong>
                    </p>
                    <p style={{ fontSize: '0.9rem', color: '#495057' }}>
                      {new Date(borrowing.borrow_date).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <div>
                    <p style={{ fontSize: '0.9rem', color: '#6c757d', marginBottom: '0.25rem' }}>
                      <strong>Due Date:</strong>
                    </p>
                    <p style={{ 
                      fontSize: '0.9rem', 
                      color: borrowing.status === 'borrowed' && isOverdue(borrowing.due_date) 
                        ? '#dc3545' 
                        : '#495057'
                    }}>
                      {new Date(borrowing.due_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {borrowing.status === 'borrowed' && !isOverdue(borrowing.due_date) && (
                  <div style={{ 
                    marginTop: '0.5rem',
                    padding: '0.5rem',
                    background: '#fff3cd',
                    border: '1px solid #ffeaa7',
                    borderRadius: '4px',
                    fontSize: '0.9rem',
                    color: '#856404'
                  }}>
                    <Clock size={12} style={{ marginRight: '0.25rem' }} />
                    {getDaysRemaining(borrowing.due_date)} days remaining
                  </div>
                )}

                {borrowing.status === 'borrowed' && isOverdue(borrowing.due_date) && (
                  <div style={{ 
                    marginTop: '0.5rem',
                    padding: '0.5rem',
                    background: '#f8d7da',
                    border: '1px solid #f5c6cb',
                    borderRadius: '4px',
                    fontSize: '0.9rem',
                    color: '#721c24'
                  }}>
                    <AlertCircle size={12} style={{ marginRight: '0.25rem' }} />
                    Overdue by {Math.abs(getDaysRemaining(borrowing.due_date))} days
                  </div>
                )}

                {borrowing.status === 'returned' && borrowing.return_date && (
                  <div style={{ marginTop: '0.5rem' }}>
                    <p style={{ fontSize: '0.9rem', color: '#6c757d' }}>
                      <strong>Returned:</strong> {new Date(borrowing.return_date).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </div>

              {borrowing.status === 'borrowed' && (
                <button
                  onClick={() => handleReturn(borrowing.id)}
                  className="btn btn-success"
                  style={{ width: '100%' }}
                >
                  <CheckCircle size={16} style={{ marginRight: '0.5rem' }} />
                  Return Book
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Borrowings; 