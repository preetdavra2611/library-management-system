import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { BookOpen, ArrowLeft, Save } from 'lucide-react';

const AddBook = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    genre: '',
    published_year: '',
    total_copies: '1',
    description: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.author) {
      toast.error('Title and author are required');
      return;
    }

    setLoading(true);

    try {
      const bookData = {
        ...formData,
        published_year: formData.published_year ? parseInt(formData.published_year) : null,
        total_copies: parseInt(formData.total_copies) || 1
      };

      await axios.post('/api/books', bookData);
      toast.success('Book added successfully');
      navigate('/books');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error adding book');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-20">
        <button 
          onClick={() => navigate('/books')} 
          className="btn btn-secondary"
          style={{ marginBottom: '1rem' }}
        >
          <ArrowLeft size={16} style={{ marginRight: '0.5rem' }} />
          Back to Books
        </button>
        
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: '#495057' }}>
          Add New Book
        </h1>
        <p style={{ color: '#6c757d' }}>
          Add a new book to the library collection
        </p>
      </div>

      <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">
                <BookOpen size={16} style={{ marginRight: '0.5rem' }} />
                Book Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter book title"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <BookOpen size={16} style={{ marginRight: '0.5rem' }} />
                Author *
              </label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter author name"
                required
              />
            </div>
          </div>

          <div className="grid grid-3">
            <div className="form-group">
              <label className="form-label">ISBN</label>
              <input
                type="text"
                name="isbn"
                value={formData.isbn}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter ISBN (optional)"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Genre</label>
              <select
                name="genre"
                value={formData.genre}
                onChange={handleChange}
                className="form-control"
              >
                <option value="">Select Genre</option>
                <option value="Fiction">Fiction</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Science Fiction">Science Fiction</option>
                <option value="Fantasy">Fantasy</option>
                <option value="Mystery">Mystery</option>
                <option value="Romance">Romance</option>
                <option value="Thriller">Thriller</option>
                <option value="Biography">Biography</option>
                <option value="History">History</option>
                <option value="Science">Science</option>
                <option value="Technology">Technology</option>
                <option value="Philosophy">Philosophy</option>
                <option value="Religion">Religion</option>
                <option value="Self-Help">Self-Help</option>
                <option value="Travel">Travel</option>
                <option value="Cooking">Cooking</option>
                <option value="Art">Art</option>
                <option value="Music">Music</option>
                <option value="Sports">Sports</option>
                <option value="Children">Children</option>
                <option value="Young Adult">Young Adult</option>
                <option value="Poetry">Poetry</option>
                <option value="Drama">Drama</option>
                <option value="Comics">Comics</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Published Year</label>
              <input
                type="number"
                name="published_year"
                value={formData.published_year}
                onChange={handleChange}
                className="form-control"
                placeholder="e.g., 2023"
                min="1800"
                max={new Date().getFullYear() + 1}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Number of Copies</label>
            <input
              type="number"
              name="total_copies"
              value={formData.total_copies}
              onChange={handleChange}
              className="form-control"
              placeholder="Number of copies"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter book description (optional)"
              rows="4"
              style={{ resize: 'vertical' }}
            />
          </div>

          <div className="flex gap-10">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              <Save size={20} style={{ marginRight: '0.5rem' }} />
              {loading ? 'Adding Book...' : 'Add Book'}
            </button>
            
            <button
              type="button"
              onClick={() => navigate('/books')}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBook; 