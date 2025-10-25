import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUser, clearAuthData } from '../utils/auth';

const Navbar = () => {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    clearAuthData();
    navigate('/login');
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <Link to="/" style={styles.brand}>
          Job Board
        </Link>
        
        <div style={styles.nav}>
          {user ? (
            <>
              <span style={styles.welcome}>
                Welcome, {user.name} ({user.role})
              </span>
              <Link to="/" style={styles.link}>Jobs</Link>
              {user.role === 'employer' ? (
                <>
                  <Link to="/post-job" style={styles.link}>Post Job</Link>
                  <Link to="/dashboard" style={styles.link}>Dashboard</Link>
                </>
              ) : (
                <>
                  <Link to="/my-applications" style={styles.link}>My Applications</Link>
                  <Link to="/saved-jobs" style={styles.link}>Saved Jobs</Link>
                </>
              )}
              <Link to="/profile" style={styles.link}>Profile</Link>
              <button onClick={handleLogout} style={styles.button}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.link}>Login</Link>
              <Link to="/register" style={styles.link}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: '#2c3e50',
    padding: '1rem 0',
    marginBottom: '2rem',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  brand: {
    color: 'white',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    textDecoration: 'none'
  },
  nav: {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center'
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1rem',
    transition: 'opacity 0.3s'
  },
  welcome: {
    color: '#ecf0f1',
    fontSize: '0.9rem'
  },
  button: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem'
  }
};

export default Navbar;
