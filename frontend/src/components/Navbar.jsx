import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaBell, FaUser } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.container}>
        <Link to="/user-dashboard" style={styles.logo}>
          Fixly
        </Link>

        <div style={styles.menu}>
          <Link to="/user-dashboard" style={styles.link}>
            Home
          </Link>
          <Link to="/solve-problem" style={styles.link}>
            Browse
          </Link>
          <Link to="/notifications" style={styles.iconBtn} title="Notifications">
            <FaBell size={20} />
          </Link>
          <Link to={`/profile/${user?.id}`} style={styles.iconBtn} title="Profile">
            <FaUser size={20} />
          </Link>
          <button onClick={handleLogout} className="btn btn-outline" style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: 'white',
    borderBottom: '1px solid var(--border)',
    padding: '1rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: 'var(--primary)',
    textDecoration: 'none'
  },
  menu: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem'
  },
  link: {
    color: 'var(--text)',
    textDecoration: 'none',
    fontWeight: 500,
    transition: 'color 0.2s'
  },
  iconBtn: {
    color: 'var(--text)',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
    padding: '0.5rem',
    borderRadius: 'var(--radius)',
    transition: 'background 0.2s'
  },
  logoutBtn: {
    padding: '0.5rem 1rem'
  }
};

export default Navbar;
