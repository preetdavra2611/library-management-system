import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { BookOpen, Users, Calendar, TrendingUp, Book, Clock, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalUsers: 0,
    totalBorrowings: 0,
    availableBooks: 0
  });
  const [recentBorrowings, setRecentBorrowings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [booksResponse, borrowingsResponse, usersResponse] = await Promise.all([
        axios.get('/api/books'),
        axios.get('/api/borrowings'),
        user.role === 'admin' ? axios.get('/api/users') : Promise.resolve({ data: [] })
      ]);

      const books = booksResponse.data;
      const borrowings = borrowingsResponse.data;
      const users = usersResponse.data;

      setStats({
        totalBooks: books.length,
        totalUsers: users.length,
        totalBorrowings: borrowings.length,
        availableBooks: books.reduce((sum, book) => sum + book.available_copies, 0)
      });

      setRecentBorrowings(borrowings.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  const StatCard = ({ icon: Icon, title, value, color }) => (
    <div className="card" style={{ textAlign: 'center' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        marginBottom: '1rem',
        color: color || '#667eea'
      }}>
        <Icon size={32} />
      </div>
      <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#495057' }}>
        {value}
      </h3>
      <p style={{ color: '#6c757d', fontWeight: '600' }}>{title}</p>
    </div>
  );

  return (
    <div>
      <div className="mb-20">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: '#495057' }}>
          Welcome back, {user.username}!
        </h1>
        <p style={{ color: '#6c757d', fontSize: '1.1rem' }}>
          Here's what's happening in your library today.
        </p>
      </div>

      <div className="grid grid-4 mb-20">
        <StatCard 
          icon={BookOpen} 
          title="Total Books" 
          value={stats.totalBooks} 
          color="#667eea"
        />
        <StatCard 
          icon={Users} 
          title="Total Users" 
          value={stats.totalUsers} 
          color="#28a745"
        />
        <StatCard 
          icon={Calendar} 
          title="Total Borrowings" 
          value={stats.totalBorrowings} 
          color="#ffc107"
        />
        <StatCard 
          icon={TrendingUp} 
          title="Available Books" 
          value={stats.availableBooks} 
          color="#17a2b8"
        />
      </div>

      <div className="grid grid-2">
        <div className="card">
          <div className="flex flex-between mb-20">
            <h2 style={{ color: '#495057' }}>Recent Borrowings</h2>
            <Link to="/borrowings" className="btn btn-secondary">
              View All
            </Link>
          </div>
          
          {recentBorrowings.length === 0 ? (
            <p style={{ color: '#6c757d', textAlign: 'center', padding: '2rem' }}>
              No recent borrowings
            </p>
          ) : (
            <div>
              {recentBorrowings.map((borrowing) => (
                <div 
                  key={borrowing.id} 
                  style={{
                    padding: '1rem',
                    border: '1px solid #e9ecef',
                    borderRadius: '8px',
                    marginBottom: '1rem',
                    background: '#f8f9fa'
                  }}
                >
                  <div className="flex flex-between">
                    <div>
                      <h4 style={{ marginBottom: '0.5rem', color: '#495057' }}>
                        {borrowing.title}
                      </h4>
                      <p style={{ color: '#6c757d', fontSize: '0.9rem' }}>
                        by {borrowing.author}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span className={`badge ${
                        borrowing.status === 'borrowed' ? 'badge-warning' : 'badge-success'
                      }`}>
                        {borrowing.status === 'borrowed' ? (
                          <>
                            <Clock size={12} style={{ marginRight: '0.25rem' }} />
                            Borrowed
                          </>
                        ) : (
                          <>
                            <CheckCircle size={12} style={{ marginRight: '0.25rem' }} />
                            Returned
                          </>
                        )}
                      </span>
                      <p style={{ color: '#6c757d', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                        {new Date(borrowing.borrow_date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2 style={{ color: '#495057', marginBottom: '1.5rem' }}>Quick Actions</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Link to="/books" className="btn btn-primary" style={{ textAlign: 'left' }}>
              <Book size={20} style={{ marginRight: '0.5rem' }} />
              Browse Books
            </Link>
            
            <Link to="/borrowings" className="btn btn-secondary" style={{ textAlign: 'left' }}>
              <Calendar size={20} style={{ marginRight: '0.5rem' }} />
              View My Borrowings
            </Link>
            
            {user.role === 'admin' && (
              <>
                <Link to="/add-book" className="btn btn-success" style={{ textAlign: 'left' }}>
                  <BookOpen size={20} style={{ marginRight: '0.5rem' }} />
                  Add New Book
                </Link>
                
                <Link to="/users" className="btn btn-secondary" style={{ textAlign: 'left' }}>
                  <Users size={20} style={{ marginRight: '0.5rem' }} />
                  Manage Users
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 