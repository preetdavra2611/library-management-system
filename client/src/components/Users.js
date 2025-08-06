import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Users as UsersIcon, User, Mail, Calendar, Shield } from 'lucide-react';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('/api/users');
      setUsers(response.data);
    } catch (error) {
      toast.error('Error fetching users');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  return (
    <div>
      <div className="mb-20">
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: '#495057' }}>
          User Management
        </h1>
        <p style={{ color: '#6c757d' }}>
          Manage library users and their accounts
        </p>
      </div>

      <div className="card">
        <div className="flex flex-between mb-20">
          <h2 style={{ color: '#495057' }}>All Users</h2>
          <div className="flex gap-10" style={{ alignItems: 'center' }}>
            <span style={{ color: '#6c757d', fontSize: '0.9rem' }}>
              Total Users: {users.length}
            </span>
          </div>
        </div>

        {users.length === 0 ? (
          <div className="text-center" style={{ padding: '2rem' }}>
            <UsersIcon size={64} style={{ color: '#6c757d', marginBottom: '1rem' }} />
            <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>No users found</h3>
            <p style={{ color: '#6c757d' }}>
              No users have registered yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-3">
            {users.map((user) => (
              <div key={user.id} className="card">
                <div className="flex flex-between" style={{ marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ color: '#495057', marginBottom: '0.5rem' }}>
                      {user.username}
                    </h3>
                    <p style={{ color: '#6c757d', fontSize: '0.9rem' }}>
                      <Mail size={12} style={{ marginRight: '0.25rem' }} />
                      {user.email}
                    </p>
                  </div>
                  
                  <div style={{ textAlign: 'right' }}>
                    <span className={`badge ${
                      user.role === 'admin' ? 'badge-info' : 'badge-success'
                    }`}>
                      <Shield size={12} style={{ marginRight: '0.25rem' }} />
                      {user.role === 'admin' ? 'Admin' : 'User'}
                    </span>
                  </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <p style={{ fontSize: '0.9rem', color: '#6c757d' }}>
                    <Calendar size={12} style={{ marginRight: '0.25rem' }} />
                    <strong>Joined:</strong> {new Date(user.created_at).toLocaleDateString()}
                  </p>
                </div>

                <div style={{ 
                  padding: '0.5rem',
                  background: '#f8f9fa',
                  borderRadius: '4px',
                  fontSize: '0.8rem',
                  color: '#6c757d'
                }}>
                  <p style={{ marginBottom: '0.25rem' }}>
                    <strong>User ID:</strong> {user.id}
                  </p>
                  <p>
                    <strong>Account Type:</strong> {user.role === 'admin' ? 'Administrator' : 'Regular User'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card mt-20">
        <h2 style={{ color: '#495057', marginBottom: '1rem' }}>User Statistics</h2>
        
        <div className="grid grid-4">
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: '2rem', color: '#667eea', marginBottom: '0.5rem' }}>
              {users.length}
            </h3>
            <p style={{ color: '#6c757d', fontSize: '0.9rem' }}>Total Users</p>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: '2rem', color: '#28a745', marginBottom: '0.5rem' }}>
              {users.filter(user => user.role === 'user').length}
            </h3>
            <p style={{ color: '#6c757d', fontSize: '0.9rem' }}>Regular Users</p>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: '2rem', color: '#17a2b8', marginBottom: '0.5rem' }}>
              {users.filter(user => user.role === 'admin').length}
            </h3>
            <p style={{ color: '#6c757d', fontSize: '0.9rem' }}>Administrators</p>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: '2rem', color: '#ffc107', marginBottom: '0.5rem' }}>
              {users.filter(user => {
                const joinDate = new Date(user.created_at);
                const now = new Date();
                const diffDays = Math.ceil((now - joinDate) / (1000 * 60 * 60 * 24));
                return diffDays <= 30;
              }).length}
            </h3>
            <p style={{ color: '#6c757d', fontSize: '0.9rem' }}>New This Month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users; 