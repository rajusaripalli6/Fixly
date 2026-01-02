import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import api from '../services/api';

const UserDashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [trendingProblems, setTrendingProblems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [profileRes, problemsRes] = await Promise.all([
        api.get(`/profile/${user.id}`),
        api.get('/problems?status=open')
      ]);

      setStats(profileRes.data.data.user.stats);
      setTrendingProblems(problemsRes.data.data.slice(0, 5));
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <>
      <Navbar />
      <div className="container" style={styles.container}>
        <div className="two-column" style={styles.layout}>
          {/* Left Column - Profile Card */}
          <div className="card">
            <div style={styles.avatarSection}>
              <img src={user.avatar} alt={user.fullName} style={styles.avatar} />
              <h3>{user.fullName}</h3>
              <p style={styles.email}>{user.email}</p>
            </div>

            <div style={styles.statsSection}>
              <div style={styles.statItem}>
                <span style={styles.statNumber}>{stats?.problemsPosted || 0}</span>
                <span style={styles.statLabel}>Problems Posted</span>
              </div>
              <div style={styles.statItem}>
                <span style={styles.statNumber}>{stats?.problemsSolved || 0}</span>
                <span style={styles.statLabel}>Problems Solved</span>
              </div>
              <div style={styles.statItem}>
                <span style={styles.statNumber}>{stats?.averageRating || 0}</span>
                <span style={styles.statLabel}>Average Rating</span>
              </div>
            </div>

            <Link to={`/profile/${user.id}`} className="btn btn-outline" style={styles.viewProfileBtn}>
              View Full Profile
            </Link>
          </div>

          {/* Right Column - Actions & Trending */}
          <div>
            <div style={styles.actions}>
              <Link to="/post-problem" className="btn btn-primary" style={styles.actionBtn}>
                Post Problem
              </Link>
              <Link to="/solve-problem" className="btn btn-outline" style={styles.actionBtn}>
                Solve Problem
              </Link>
            </div>

            <h3 style={styles.sectionTitle}>Trending Problems</h3>
            <div style={styles.problemsList}>
              {trendingProblems.map(problem => (
                <Link 
                  key={problem._id} 
                  to={`/problem/${problem._id}`} 
                  className="card" 
                  style={styles.problemCard}
                >
                  <div style={styles.problemHeader}>
                    <span style={styles.category}>{problem.category}</span>
                    <span style={styles.likes}>❤️ {problem.likesCount}</span>
                  </div>
                  <h4>{problem.title}</h4>
                  <p style={styles.problemDesc}>
                    {problem.description.substring(0, 80)}...
                  </p>
                  <div style={styles.problemMeta}>
                    <span>By {problem.poster?.fullName}</span>
                    <span>💬 {problem.commentsCount}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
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
  layout: {
    gap: '2rem'
  },
  avatarSection: {
    textAlign: 'center',
    marginBottom: '2rem'
  },
  avatar: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    marginBottom: '1rem'
  },
  email: {
    color: 'var(--text-secondary)',
    fontSize: '14px'
  },
  statsSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1rem',
    marginBottom: '2rem',
    textAlign: 'center'
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column'
  },
  statNumber: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: 'var(--primary)'
  },
  statLabel: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
    marginTop: '4px'
  },
  viewProfileBtn: {
    width: '100%'
  },
  actions: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
    marginBottom: '2rem'
  },
  actionBtn: {
    width: '100%'
  },
  sectionTitle: {
    marginBottom: '1.5rem'
  },
  problemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  problemCard: {
    textDecoration: 'none',
    color: 'inherit',
    cursor: 'pointer'
  },
  problemHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.5rem'
  },
  category: {
    fontSize: '12px',
    color: 'var(--primary)',
    textTransform: 'uppercase',
    fontWeight: 500
  },
  likes: {
    fontSize: '14px'
  },
  problemDesc: {
    color: 'var(--text-secondary)',
    fontSize: '14px',
    marginTop: '0.5rem'
  },
  problemMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '14px',
    color: 'var(--text-secondary)',
    marginTop: '1rem'
  }
};

export default UserDashboard;
