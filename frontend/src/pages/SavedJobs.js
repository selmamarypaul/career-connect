import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getSavedJobs, unsaveJob } from '../api';

const SavedJobs = () => {
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchSavedJobs();
  }, []);

  const fetchSavedJobs = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await getSavedJobs();
      setSavedJobs(response.data.data);
    } catch (err) {
      setError('Failed to fetch saved jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleUnsave = async (jobId) => {
    try {
      await unsaveJob(jobId);
      setMessage('Job removed from saved list');
      setSavedJobs(savedJobs.filter(item => item.jobId._id !== jobId));
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError('Failed to remove job');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return <div style={styles.loading}>Loading saved jobs...</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Saved Jobs</h1>
      
      {message && <div style={styles.success}>{message}</div>}
      {error && <div style={styles.error}>{error}</div>}

      {savedJobs.length === 0 ? (
        <div style={styles.noJobs}>
          <p>You haven't saved any jobs yet.</p>
          <Link to="/" style={styles.browseLink}>Browse Jobs</Link>
        </div>
      ) : (
        <div style={styles.jobGrid}>
          {savedJobs.map((item) => (
            <div key={item._id} style={styles.jobCard}>
              <h3 style={styles.jobTitle}>{item.jobId?.title}</h3>
              <p style={styles.company}>{item.jobId?.company}</p>
              <p style={styles.location}>📍 {item.jobId?.location}</p>
              <p style={styles.description}>
                {item.jobId?.description?.substring(0, 150)}
                {item.jobId?.description?.length > 150 ? '...' : ''}
              </p>
              <div style={styles.footer}>
                <span style={styles.date}>Saved: {formatDate(item.savedAt)}</span>
                <div style={styles.actions}>
                  <Link to={`/jobs/${item.jobId?._id}`} style={styles.viewButton}>
                    View
                  </Link>
                  <button 
                    onClick={() => handleUnsave(item.jobId?._id)} 
                    style={styles.removeButton}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem'
  },
  title: {
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: '2rem'
  },
  jobGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem'
  },
  jobCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  jobTitle: {
    color: '#2c3e50',
    marginBottom: '0.5rem'
  },
  company: {
    color: '#3498db',
    fontWeight: 'bold',
    marginBottom: '0.5rem'
  },
  location: {
    color: '#7f8c8d',
    marginBottom: '1rem'
  },
  description: {
    color: '#34495e',
    lineHeight: '1.6',
    marginBottom: '1rem'
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '1rem',
    paddingTop: '1rem',
    borderTop: '1px solid #ecf0f1'
  },
  date: {
    fontSize: '0.85rem',
    color: '#95a5a6'
  },
  actions: {
    display: 'flex',
    gap: '0.5rem'
  },
  viewButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#3498db',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '0.9rem'
  },
  removeButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '0.9rem',
    cursor: 'pointer'
  },
  loading: {
    textAlign: 'center',
    padding: '2rem',
    color: '#7f8c8d'
  },
  success: {
    backgroundColor: '#2ecc71',
    color: 'white',
    padding: '1rem',
    borderRadius: '4px',
    marginBottom: '1rem'
  },
  error: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '1rem',
    borderRadius: '4px',
    marginBottom: '1rem'
  },
  noJobs: {
    backgroundColor: 'white',
    padding: '3rem',
    borderRadius: '8px',
    textAlign: 'center',
    color: '#7f8c8d'
  },
  browseLink: {
    display: 'inline-block',
    marginTop: '1rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: '#3498db',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px'
  }
};

export default SavedJobs;
