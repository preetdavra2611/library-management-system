// API Configuration
const getDefaultBaseUrl = () => {
  if (typeof window !== 'undefined' && window.location && window.location.origin) {
    return window.location.origin;
  }
  return 'http://localhost:5000';
};

const API_BASE_URL = process.env.REACT_APP_API_URL || getDefaultBaseUrl();

export const API_ENDPOINTS = {
  // Authentication
  LOGIN: `${API_BASE_URL}/api/auth/login`,
  REGISTER: `${API_BASE_URL}/api/auth/register`,
  
  // Books
  BOOKS: `${API_BASE_URL}/api/books`,
  BOOK_DETAIL: (id) => `${API_BASE_URL}/api/books/${id}`,
  
  // Borrowings
  BORROWINGS: `${API_BASE_URL}/api/borrowings`,
  BORROW: `${API_BASE_URL}/api/borrow`,
  RETURN: (id) => `${API_BASE_URL}/api/return/${id}`,
  
  // Users
  USERS: `${API_BASE_URL}/api/users`,
  
  // Dashboard
  DASHBOARD_BOOKS: `${API_BASE_URL}/api/books`,
  DASHBOARD_BORROWINGS: `${API_BASE_URL}/api/borrowings`,
  DASHBOARD_USERS: `${API_BASE_URL}/api/users`,
};

export default API_ENDPOINTS; 