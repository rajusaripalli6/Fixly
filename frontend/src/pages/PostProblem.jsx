import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import api from '../services/api';

const PostProblem = () => {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'technology'
  });
  const [images, setImages] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files).slice(0, 4);
    setImages(files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('category', formData.category);
      
      images.forEach(image => {
        data.append('images', image);
      });

      const token = localStorage.getItem('token');
      
      await api.post('/problems', data, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }
      });

      alert('Problem posted successfully!');
      navigate('/solve-problem');
    } catch (err) {
      console.error('Error posting problem:', err);
      setError(err.response?.data?.message || 'Failed to post problem. Please try again.');
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container" style={styles.container}>
        <div style={styles.content}>
          <h2>Post a Problem</h2>
          <p style={styles.subtitle}>Share your challenge with the community</p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="card">
            <div className="form-group">
              <label className="form-label">Problem Title *</label>
              <input
                type="text"
                name="title"
                className="form-control"
                placeholder="Enter a clear, concise title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Description *</label>
              <textarea
                name="description"
                className="form-control"
                placeholder="Describe your problem in detail..."
                value={formData.description}
                onChange={handleChange}
                rows="6"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Category *</label>
              <select
                name="category"
                className="form-control"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="technology">Technology</option>
                <option value="design">Design</option>
                <option value="business">Business</option>
                <option value="education">Education</option>
                <option value="health">Health</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Images (Max 4)</label>
              <input
                type="file"
                className="form-control"
                accept="image/*"
                multiple
                onChange={handleImageChange}
              />
              {images.length > 0 && (
                <p style={styles.imageCount}>{images.length} image(s) selected</p>
              )}
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={styles.submitBtn}
              disabled={loading}
            >
              {loading ? 'Posting...' : 'Post Problem'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

const styles = {
  container: {
    paddingTop: '2rem',
    paddingBottom: '2rem'
  },
  content: {
    maxWidth: '700px',
    margin: '0 auto'
  },
  subtitle: {
    color: 'var(--text-secondary)',
    marginBottom: '2rem'
  },
  imageCount: {
    marginTop: '0.5rem',
    fontSize: '14px',
    color: 'var(--text-secondary)'
  },
  submitBtn: {
    width: '100%'
  }
};

export default PostProblem;
