import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import ProblemCard from '../components/ProblemCard';
import AIChatBox from '../components/AIChatBox';
import api from '../services/api';

const SolveProblem = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: '' });

  useEffect(() => {
    fetchProblems();
  }, [activeTab, filters]);

  const fetchProblems = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ tab: activeTab });
      if (filters.category) params.append('category', filters.category);

      const res = await api.get(`/problems?${params.toString()}`);
      setProblems(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching problems:', error);
      setLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <>
      <Navbar />
      <div className="container" style={styles.container}>
        <h2>Browse Problems</h2>
        
        {/* Tabs */}
        <div style={styles.tabs}>
          <button 
            onClick={() => handleTabChange('all')}
            style={activeTab === 'all' ? styles.activeTab : styles.tab}
          >
            All Problems
          </button>
          <button 
            onClick={() => handleTabChange('accepted')}
            style={activeTab === 'accepted' ? styles.activeTab : styles.tab}
          >
            Accepted Problems
          </button>
          <button 
            onClick={() => handleTabChange('solved')}
            style={activeTab === 'solved' ? styles.activeTab : styles.tab}
          >
            Solved Problems
          </button>
        </div>

        {/* Filters */}
        <div style={styles.filters}>
          <select
            className="form-control"
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            style={styles.filterSelect}
          >
            <option value="">All Categories</option>
            <option value="technology">Technology</option>
            <option value="design">Design</option>
            <option value="business">Business</option>
            <option value="education">Education</option>
            <option value="health">Health</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Problems Grid */}
        {loading ? (
          <div className="loading">Loading problems...</div>
        ) : problems.length === 0 ? (
          <div style={styles.empty}>
            <p>No problems found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-2">
            {problems.map(problem => (
              <ProblemCard 
                key={problem._id} 
                problem={problem} 
                onUpdate={fetchProblems}
              />
            ))}
          </div>
        )}
      </div>

      <AIChatBox />
    </>
  );
};

const styles = {
  container: {
    paddingTop: '2rem',
    paddingBottom: '2rem'
  },
  tabs: {
    display: 'flex',
    gap: '1rem',
    marginTop: '2rem',
    marginBottom: '1.5rem',
    borderBottom: '2px solid var(--border)'
  },
  tab: {
    padding: '12px 24px',
    background: 'none',
    border: 'none',
    borderBottom: '3px solid transparent',
    fontWeight: 500,
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  activeTab: {
    padding: '12px 24px',
    background: 'none',
    border: 'none',
    borderBottom: '3px solid var(--primary)',
    fontWeight: 500,
    color: 'var(--primary)',
    cursor: 'pointer'
  },
  filters: {
    marginBottom: '2rem'
  },
  filterSelect: {
    maxWidth: '250px'
  },
  empty: {
    textAlign: 'center',
    padding: '4rem 2rem',
    color: 'var(--text-secondary)'
  }
};

export default SolveProblem;
