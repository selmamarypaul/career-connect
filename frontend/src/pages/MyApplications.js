import React, { useState, useEffect } from 'react';
import { getMyApplications } from '../api';
import { Link } from 'react-router-dom';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMyApplications();
  }, []);

  const fetchMyApplications = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await getMyApplications();
      setApplications(response.data.data);
    } catch (err) {
      setError('Failed to fetch your applications. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Applied': return '#3498db';
      case 'Under Review': return '#f39c12';
      case 'Rejected': return '#e74c3c';
      case 'Accepted': return '#2ecc71';
      default: return '#95a5a6';
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading your applications...</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>My Applications</h1>
      
      {error && <div style={styles.error}>{error}</div>}

      {applications.length === 0 ? (
        <div style={styles.noApplications}>
          <p>You haven't applied to any jobs yet.</p>
          <Link to="/" style={styles.browseLink}>Browse Jobs</Link>
        </div>
      ) : (
        <>
          <div style={styles.statsCard}>
            <h3 style={styles.statsTitle}>Total Applications: {applications.length}</h3>
          </div>

          <div style={styles.applicationsList}>
            {applications.map((application) => (
              <div key={application._id} style={styles.applicationCard}>
                <div style={styles.cardHeader}>
                  <div>
                    <h3 style={styles.jobTitle}>{application.jobId?.title}</h3>
                    <p style={styles.company}>{application.jobId?.company}</p>
                  </div>
                  <span style={styles.date}>{formatDate(application.appliedAt)}</span>
                </div>
                
                <div style={styles.cardBody}>
                  <div style={styles.infoRow}>
                    <strong>Location:</strong> 📍 {application.jobId?.location}
                  </div>
                  <div style={styles.infoRow}>
                    <strong>Status:</strong>{' '}
                    <span style={{
                      ...styles.statusBadge,
                      backgroundColor: getStatusColor(application.status)
                    }}>
                      {application.status || 'Applied'}
                    </span>
                  </div>
                  {application.resumeLink && (
                    <div style={styles.infoRow}>
                      <strong>Resume Submitted:</strong>{' '}
                      <a 
                        href={application.resumeLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={styles.link}
                      >
                        View Resume
                      </a>
                    </div>
                  )}
                  <div style={styles.infoRow}>
                    <strong>Applied:</strong> {formatDate(application.appliedAt)}
                  </div>
                </div>

                <div style={styles.cardFooter}>
                  <Link to={`/jobs/${application.jobId?._id}`} style={styles.viewButton}>
                    View Job Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '0 1rem'
  },
  title: {
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: '2rem'
  },
  loading: {
    textAlign: 'center',
    padding: '2rem',
    color: '#7f8c8d'
  },
  error: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '1rem',
    borderRadius: '4px',
    marginBottom: '1rem'
  },
  noApplications: {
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
  },
  statsCard: {
    backgroundColor: '#2ecc71',
    color: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '2rem',
    textAlign: 'center'
  },
  statsTitle: {
    margin: 0,
    fontSize: '1.5rem'
  },
  applicationsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  applicationCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'start',
    marginBottom: '1rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid #ecf0f1'
  },
  jobTitle: {
    color: '#2c3e50',
    margin: 0,
    marginBottom: '0.5rem'
  },
  company: {
    color: '#3498db',
    fontWeight: 'bold',
    margin: 0
  },
  date: {
    color: '#95a5a6',
    fontSize: '0.9rem'
  },
  cardBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    marginBottom: '1rem'
  },
  infoRow: {
    color: '#34495e',
    fontSize: '1rem'
  },
  cardFooter: {
    paddingTop: '1rem',
    borderTop: '1px solid #ecf0f1'
  },
  viewButton: {
    display: 'inline-block',
    padding: '0.5rem 1rem',
    backgroundColor: '#3498db',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '0.9rem'
  },
  link: {
    color: '#3498db',
    textDecoration: 'none'
  },
  statusBadge: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#fff',
    textTransform: 'capitalize'
  }
};

export default MyApplications;
