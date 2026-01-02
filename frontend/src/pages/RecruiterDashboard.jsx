import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const RecruiterDashboard = () => {
  const { logout } = useContext(AuthContext);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSolvedProblems();
  }, []);

  const fetchSolvedProblems = async () => {
    try {
      const res = await api.get('/problems?status=solved');
      setSolvedProblems(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching solved problems:', error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <h2 style={styles.logo}>Fixly</h2>
        <button onClick={logout} className="btn btn-outline">
          Sign Out
        </button>
      </nav>

      <div className="container" style={styles.content}>
        <h1 style={styles.title}>Solved Problems</h1>
        <p style={styles.subtitle}>Discover talented problem-solvers</p>

        <div style={styles.grid}>
          {solvedProblems.map(problem => (
            <div key={problem._id} className="card" style={styles.card}>
              {problem.images && problem.images.length > 0 && (
                <img
                  src={`http://localhost:5000/${problem.images[0]}`}
                  alt={problem.title}
                  style={styles.image}
                />
              )}

              <div style={styles.cardContent}>
                <h3>{problem.title}</h3>
                <p style={styles.description}>
                  {problem.description.substring(0, 100)}...
                </p>

                {problem.solver && (
                  <Link 
                    to={`/profile/${problem.solver._id}`} 
                    style={styles.solverInfo}
                  >
                    <img 
                      src={problem.solver.avatar} 
                      alt={problem.solver.fullName}
                      style={styles.solverAvatar}
                    />
                    <div>
                      <strong>{problem.solver.fullName}</strong>
                      <p style={styles.solverMeta}>
                        ⭐ {problem.solver.stats?.averageRating || 0} • 
                        {problem.solver.stats?.problemsSolved || 0} solved
                      </p>
                    </div>
                  </Link>
                )}

                <div style={styles.actions}>
                  <Link 
                    to={`/profile/${problem.solver._id}`} 
                    className="btn btn-primary"
                    style={styles.actionBtn}
                  >
                    View Profile
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: 'var(--background)'
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    borderBottom: '1px solid var(--border)',
    backgroundColor: 'white'
  },
  logo: {
    color: 'var(--primary)',
    margin: 0
  },
  content: {
    paddingTop: '3rem',
    paddingBottom: '3rem'
  },
  title: {
    fontSize: '36px',
    marginBottom: '0.5rem'
  },
  subtitle: {
    color: 'var(--text-secondary)',
    marginBottom: '3rem',
    fontSize: '18px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '2rem'
  },
  card: {
    overflow: 'hidden',
    cursor: 'pointer'
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover'
  },
  cardContent: {
    padding: '1.5rem'
  },
  description: {
    color: 'var(--text-secondary)',
    fontSize: '14px',
    marginTop: '0.5rem'
  },
  solverInfo: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'center',
    marginTop: '1.5rem',
    marginBottom: '1.5rem',
    textDecoration: 'none',
    color: 'inherit',
    padding: '1rem',
    backgroundColor: 'var(--muted)',
    borderRadius: 'var(--radius)'
  },
  solverAvatar: {
    width: '50px',
    height: '50px',
    borderRadius: '50%'
  },
  solverMeta: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    margin: 0
  },
  actions: {
    display: 'flex',
    gap: '0.5rem'
  },
  actionBtn: {
    flex: 1,
    textAlign: 'center'
  }
};

export default RecruiterDashboard;
