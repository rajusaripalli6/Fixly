import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaComment, FaRegHeart } from 'react-icons/fa';
import api from '../services/api';

const ProblemCard = ({ problem, onUpdate }) => {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(problem.likesCount || 0);

  const handleLike = async () => {
    try {
      const res = await api.post(`/likes/${problem._id}`);
      setLiked(res.data.liked);
      setLikesCount(prev => res.data.liked ? prev + 1 : prev - 1);
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const handleAccept = async () => {
    try {
      await api.put(`/problems/${problem._id}/accept`);
      alert('Problem accepted! Check your Accepted Problems tab.');
      if (onUpdate) onUpdate();
    } catch (error) {
      alert(error.response?.data?.message || 'Error accepting problem');
    }
  };

  return (
    <div className="card" style={styles.card}>
      {problem.images && problem.images.length > 0 && (
        <img 
          src={`http://localhost:5000/${problem.images}`} 
          alt={problem.title}
          style={styles.image}
        />
      )}
      
      <div style={styles.content}>
        <span style={styles.category}>{problem.category}</span>
        <h3>{problem.title}</h3>
        <p style={styles.description}>
          {problem.description.substring(0, 100)}...
        </p>

        <div style={styles.meta}>
          <span>By {problem.poster?.fullName || 'Unknown'}</span>
          <span style={styles.badge}>{problem.status}</span>
        </div>

        <div style={styles.actions}>
          <button onClick={handleLike} style={styles.iconBtn}>
            {liked ? <FaHeart color="red" /> : <FaRegHeart />}
            <span>{likesCount}</span>
          </button>
          
          <button style={styles.iconBtn}>
            <FaComment />
            <span>{problem.commentsCount || 0}</span>
          </button>

          <Link to={`/problem/${problem._id}`} className="btn btn-outline" style={styles.viewBtn}>
            View Details
          </Link>

          {problem.status === 'open' && (
            <button onClick={handleAccept} className="btn btn-primary" style={styles.acceptBtn}>
              Accept
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    overflow: 'hidden',
    transition: 'transform 0.2s'
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover'
  },
  content: {
    padding: '1rem'
  },
  category: {
    fontSize: '14px',
    color: 'var(--primary)',
    fontWeight: 500,
    textTransform: 'uppercase'
  },
  description: {
    color: 'var(--text-secondary)',
    marginTop: '0.5rem'
  },
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '1rem',
    fontSize: '14px',
    color: 'var(--text-secondary)'
  },
  badge: {
    padding: '4px 12px',
    borderRadius: '12px',
    backgroundColor: 'var(--muted)',
    fontSize: '12px',
    fontWeight: 500
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
    marginTop: '1rem',
    alignItems: 'center'
  },
  iconBtn: {
    background: 'none',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    color: 'var(--text-secondary)',
    fontSize: '16px'
  },
  viewBtn: {
    padding: '6px 12px',
    fontSize: '14px'
  },
  acceptBtn: {
    padding: '6px 12px',
    fontSize: '14px',
    marginLeft: 'auto'
  }
};

export default ProblemCard;
