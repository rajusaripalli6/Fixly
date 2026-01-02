import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import CommentSection from '../components/CommentSection';
import api from '../services/api';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

const ProblemDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [problem, setProblem] = useState(null);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProblem();
    checkLikeStatus();
  }, [id]);

  const fetchProblem = async () => {
    try {
      const res = await api.get(`/problems/${id}`);
      setProblem(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching problem:', error);
      setLoading(false);
    }
  };

  const checkLikeStatus = async () => {
    try {
      const res = await api.get(`/likes/${id}/check`);
      setLiked(res.data.liked);
    } catch (error) {
      console.error('Error checking like status:', error);
    }
  };

  const handleLike = async () => {
    try {
      const res = await api.post(`/likes/${id}`);
      setLiked(res.data.liked);
      setProblem(prev => ({
        ...prev,
        likesCount: res.data.liked ? prev.likesCount + 1 : prev.likesCount - 1
      }));
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const handleAccept = async () => {
    try {
      await api.put(`/problems/${id}/accept`);
      alert('Problem accepted! Check your dashboard.');
      fetchProblem();
    } catch (error) {
      alert(error.response?.data?.message || 'Error accepting problem');
    }
  };

  const handleMarkSolved = async () => {
    try {
      await api.put(`/problems/${id}/solve`);
      alert('Problem marked as solved!');
      fetchProblem();
    } catch (error) {
      alert(error.response?.data?.message || 'Error marking as solved');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!problem) return <div>Problem not found</div>;

  const canMarkSolved = problem.poster?._id === user.id || problem.solver?._id === user.id;

  return (
    <>
      <Navbar />
      <div className="container" style={styles.container}>
        <div style={styles.hero}>
          <span style={styles.category}>{problem.category}</span>
          <h1>{problem.title}</h1>
          
          <div style={styles.meta}>
            <span>Posted by <Link to={`/profile/${problem.poster._id}`}>{problem.poster.fullName}</Link></span>
            <span style={styles.badge}>{problem.status}</span>
          </div>

          {problem.images && problem.images.length > 0 && (
            <div style={styles.imageGallery}>
              {problem.images.map((img, idx) => (
                <img 
                  key={idx}
                  src={`http://localhost:5000/${img}`}
                  alt={`Problem ${idx + 1}`}
                  style={styles.image}
                />
              ))}
            </div>
          )}
        </div>

        <div className="card" style={styles.content}>
          <h3>Description</h3>
          <p style={styles.description}>{problem.description}</p>

          {problem.solver && (
            <div style={styles.solverInfo}>
              <h4>Solver</h4>
              <Link to={`/profile/${problem.solver._id}`} style={styles.solverLink}>
                <img src={problem.solver.avatar} alt={problem.solver.fullName} style={styles.solverAvatar} />
                <span>{problem.solver.fullName}</span>
              </Link>
            </div>
          )}
        </div>

        <div style={styles.actions}>
          <button onClick={handleLike} className="btn btn-outline">
            {liked ? <FaHeart color="red" /> : <FaRegHeart />}
            <span>{problem.likesCount} Likes</span>
          </button>

          {problem.status === 'open' && (
            <button onClick={handleAccept} className="btn btn-primary">
              Accept Problem
            </button>
          )}

          {canMarkSolved && problem.status !== 'solved' && (
            <button onClick={handleMarkSolved} className="btn btn-primary">
              Mark as Solved
            </button>
          )}
        </div>

        <CommentSection problemId={id} />
      </div>
    </>
  );
};

const styles = {
  container: {
    paddingTop: '2rem',
    paddingBottom: '2rem',
    maxWidth: '900px'
  },
  hero: {
    marginBottom: '2rem'
  },
  category: {
    fontSize: '14px',
    color: 'var(--primary)',
    textTransform: 'uppercase',
    fontWeight: 500
  },
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '1rem',
    marginBottom: '2rem',
    color: 'var(--text-secondary)'
  },
  badge: {
    padding: '6px 12px',
    borderRadius: '12px',
    backgroundColor: 'var(--muted)',
    fontSize: '14px',
    fontWeight: 500
  },
  imageGallery: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '1rem',
    marginTop: '2rem'
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: 'var(--radius)'
  },
  content: {
    marginBottom: '2rem'
  },
  description: {
    lineHeight: 1.8,
    color: 'var(--text-secondary)',
    whiteSpace: 'pre-wrap'
  },
  solverInfo: {
    marginTop: '2rem',
    paddingTop: '2rem',
    borderTop: '1px solid var(--border)'
  },
  solverLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    marginTop: '0.5rem',
    textDecoration: 'none',
    color: 'inherit'
  },
  solverAvatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%'
  },
  actions: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem',
    flexWrap: 'wrap'
  }
};

export default ProblemDetails;
