import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <h2 style={styles.logo}>Fixly</h2>
        <div style={styles.navLinks}>
          <Link to="/login" className="btn btn-outline">Login as User</Link>
          <Link to="/recruiter-login" className="btn btn-outline">Login as Recruiter</Link>
          <Link to="/signup" className="btn btn-primary">Sign Up</Link>
        </div>
      </nav>

      <section style={styles.hero}>
        <h1 style={styles.title}>Solve Problems. Build Your Portfolio.</h1>
        <p style={styles.subtitle}>
          Post your problems or help solve others'. Get discovered by recruiters.
        </p>
        <div style={styles.cta}>
          <Link to="/signup" className="btn btn-primary" style={styles.ctaBtn}>
            Get Started
          </Link>
          <Link to="/login" className="btn btn-outline" style={styles.ctaBtn}>
            Login
          </Link>
        </div>
      </section>

      <section style={styles.features}>
        <div className="container">
          <h2 style={styles.sectionTitle}>How It Works</h2>
          <div style={styles.grid}>
            <div className="card">
              <h3>1. Post Problems</h3>
              <p>Share challenges you need help with. Add images, descriptions, and categories.</p>
            </div>
            <div className="card">
              <h3>2. Solve Problems</h3>
              <p>Browse open problems and showcase your skills by providing solutions.</p>
            </div>
            <div className="card">
              <h3>3. Get Discovered</h3>
              <p>Recruiters can view your solved problems and reach out for opportunities.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh'
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    borderBottom: '1px solid var(--border)'
  },
  logo: {
    color: 'var(--primary)',
    margin: 0
  },
  navLinks: {
    display: 'flex',
    gap: '1rem'
  },
  hero: {
    textAlign: 'center',
    padding: '5rem 2rem',
    maxWidth: '800px',
    margin: '0 auto'
  },
  title: {
    fontSize: '48px',
    marginBottom: '1rem',
    color: 'var(--text)'
  },
  subtitle: {
    fontSize: '20px',
    color: 'var(--text-secondary)',
    marginBottom: '2rem'
  },
  cta: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center'
  },
  ctaBtn: {
    padding: '12px 24px',
    fontSize: '18px'
  },
  features: {
    padding: '4rem 2rem',
    backgroundColor: 'var(--muted)'
  },
  sectionTitle: {
    textAlign: 'center',
    marginBottom: '3rem',
    fontSize: '32px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem'
  }
};

export default Landing;
