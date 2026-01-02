import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import api from '../services/api';

const Profile = () => {
  const { userId } = useParams();
  const { user: currentUser } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isOwnProfile = currentUser?.id === userId;

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  const fetchProfile = async () => {
    try {
      const res = await api.get(`/profile/${userId}`);
      setProfile(res.data.data);
      setEditData({
        fullName: res.data.data.user.fullName,
        bio: res.data.data.user.bio || '',
        skills: res.data.data.user.skills || [],
        prototypeLinks: res.data.data.user.prototypeLinks || []
      });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching profile:', error);
      setError('Profile not found or error loading profile');
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    try {
      await api.put('/profile', editData);
      alert('Profile updated successfully!');
      setIsEditing(false);
      fetchProfile();
    } catch (error) {
      alert('Error updating profile');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error || !profile) {
    return (
      <>
        <Navbar />
        <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
          <h2>Profile Not Found</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>
            {error || 'The profile you are looking for does not exist.'}
          </p>
          <Link to="/user-dashboard" className="btn btn-primary" style={{ marginTop: '2rem' }}>
            Go to Dashboard
          </Link>
        </div>
      </>
    );
  }

  const { user, problemsPosted, problemsSolved, ratings } = profile;

  return (
    <>
      <Navbar />
      <div className="container" style={styles.container}>
        <div className="card" style={styles.profileCard}>
          <div style={styles.header}>
            <img src={user.avatar} alt={user.fullName} style={styles.avatar} />
            <div style={styles.headerInfo}>
              {isEditing ? (
                <input
                  type="text"
                  className="form-control"
                  value={editData.fullName}
                  onChange={(e) => setEditData({ ...editData, fullName: e.target.value })}
                />
              ) : (
                <h2>{user.fullName}</h2>
              )}
              <p style={styles.email}>{user.email}</p>
              
              {isOwnProfile && (
                <button
                  onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                  className="btn btn-primary"
                  style={styles.editBtn}
                >
                  {isEditing ? 'Save Profile' : 'Edit Profile'}
                </button>
              )}
            </div>
          </div>

          <div style={styles.stats}>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>{user.stats.problemsPosted}</span>
              <span style={styles.statLabel}>Problems Posted</span>
            </div>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>{user.stats.problemsSolved}</span>
              <span style={styles.statLabel}>Problems Solved</span>
            </div>
            <div style={styles.statItem}>
              <span style={styles.statNumber}>{user.stats.averageRating}</span>
              <span style={styles.statLabel}>Average Rating</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>About</h3>
          {isEditing ? (
            <textarea
              className="form-control"
              value={editData.bio}
              onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
              placeholder="Write something about yourself..."
              rows="4"
            />
          ) : (
            <p style={styles.bio}>{user.bio || 'No bio yet.'}</p>
          )}
        </div>

        {user.skills && user.skills.length > 0 && (
          <div className="card">
            <h3>Skills</h3>
            <div style={styles.skills}>
              {user.skills.map((skill, idx) => (
                <span key={idx} style={styles.skillTag}>{skill}</span>
              ))}
            </div>
          </div>
        )}

        {user.prototypeLinks && user.prototypeLinks.length > 0 && (
          <div className="card">
            <h3>Prototype Links</h3>
            <div style={styles.links}>
              {user.prototypeLinks.map((link, idx) => (
                <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" style={styles.link}>
                  {link.title || link.url}
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="card">
          <h3>Problems Posted ({problemsPosted.length})</h3>
          {problemsPosted.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No problems posted yet.</p>
          ) : (
            <div style={styles.problemsList}>
              {problemsPosted.map(problem => (
                <Link key={problem._id} to={`/problem/${problem._id}`} style={styles.problemItem}>
                  <h4>{problem.title}</h4>
                  <span style={styles.problemMeta}>{problem.category} • {problem.status}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h3>Problems Solved ({problemsSolved.length})</h3>
          {problemsSolved.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No problems solved yet.</p>
          ) : (
            <div style={styles.problemsList}>
              {problemsSolved.map(problem => (
                <Link key={problem._id} to={`/problem/${problem._id}`} style={styles.problemItem}>
                  <h4>{problem.title}</h4>
                  <span style={styles.problemMeta}>{problem.category} • Solved</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {ratings.length > 0 && (
          <div className="card">
            <h3>Ratings & Reviews ({ratings.length})</h3>
            <div style={styles.ratingsList}>
              {ratings.map(rating => (
                <div key={rating._id} style={styles.ratingItem}>
                  <div style={styles.ratingHeader}>
                    <span style={styles.raterName}>{rating.rater.fullName}</span>
                    <span style={styles.ratingStars}>{'⭐'.repeat(rating.rating)}</span>
                  </div>
                  {rating.review && <p style={styles.review}>{rating.review}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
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
  profileCard: {
    marginBottom: '2rem'
  },
  header: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'flex-start',
    marginBottom: '2rem'
  },
  avatar: {
    width: '120px',
    height: '120px',
    borderRadius: '50%'
  },
  headerInfo: {
    flex: 1
  },
  email: {
    color: 'var(--text-secondary)',
    marginBottom: '1rem'
  },
  editBtn: {
    marginTop: '1rem'
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '2rem',
    textAlign: 'center',
    paddingTop: '2rem',
    borderTop: '1px solid var(--border)'
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column'
  },
  statNumber: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: 'var(--primary)'
  },
  statLabel: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    marginTop: '4px'
  },
  bio: {
    color: 'var(--text-secondary)',
    lineHeight: 1.8
  },
  skills: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem'
  },
  skillTag: {
    padding: '6px 12px',
    backgroundColor: 'var(--muted)',
    borderRadius: '12px',
    fontSize: '14px'
  },
  links: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  link: {
    color: 'var(--primary)',
    textDecoration: 'underline'
  },
  problemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  problemItem: {
    padding: '1rem',
    backgroundColor: 'var(--muted)',
    borderRadius: 'var(--radius)',
    textDecoration: 'none',
    color: 'inherit'
  },
  problemMeta: {
    fontSize: '14px',
    color: 'var(--text-secondary)'
  },
  ratingsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  ratingItem: {
    padding: '1rem',
    backgroundColor: 'var(--muted)',
    borderRadius: 'var(--radius)'
  },
  ratingHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '0.5rem'
  },
  raterName: {
    fontWeight: 500
  },
  ratingStars: {
    fontSize: '14px'
  },
  review: {
    color: 'var(--text-secondary)',
    marginTop: '0.5rem'
  }
};

export default Profile;
