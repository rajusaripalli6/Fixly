import React, { useState, useEffect } from 'react';
import api from '../services/api';

const CommentSection = ({ problemId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComments();
  }, [problemId]);

  const fetchComments = async () => {
    try {
      const res = await api.get(`/comments/${problemId}`);
      setComments(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching comments:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const res = await api.post(`/comments/${problemId}`, { text: newComment });
      setComments([res.data.data, ...comments]);
      setNewComment('');
    } catch (error) {
      alert('Error posting comment');
    }
  };

  if (loading) return <div>Loading comments...</div>;

  return (
    <div style={styles.container}>
      <h3>Comments ({comments.length})</h3>

      <form onSubmit={handleSubmit} style={styles.form}>
        <textarea
          className="form-control"
          placeholder="Add a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          rows="3"
        />
        <button type="submit" className="btn btn-primary" style={styles.submitBtn}>
          Post Comment
        </button>
      </form>

      <div style={styles.comments}>
        {comments.map(comment => (
          <div key={comment._id} style={styles.comment}>
            <div style={styles.commentHeader}>
              <img 
                src={comment.user.avatar} 
                alt={comment.user.fullName}
                style={styles.avatar}
              />
              <div>
                <strong>{comment.user.fullName}</strong>
                <p style={styles.date}>
                  {new Date(comment.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <p style={styles.text}>{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    marginTop: '2rem'
  },
  form: {
    marginTop: '1rem',
    marginBottom: '2rem'
  },
  submitBtn: {
    marginTop: '0.5rem'
  },
  comments: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  comment: {
    padding: '1rem',
    backgroundColor: 'var(--muted)',
    borderRadius: 'var(--radius)'
  },
  commentHeader: {
    display: 'flex',
    gap: '0.75rem',
    marginBottom: '0.5rem'
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%'
  },
  date: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    margin: 0
  },
  text: {
    marginTop: '0.5rem',
    lineHeight: 1.6
  }
};

export default CommentSection;
