import React, { useState, useEffect } from 'react';
import { getApplications, updateApplicationStatus } from '../api';

const Dashboard = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await getApplications();
      setApplications(response.data.data);
    } catch (err) {
      setError('Failed to fetch applications. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    setUpdatingId(applicationId);
    setError('');
    setMessage('');

    try {
      const response = await updateApplicationStatus(applicationId, newStatus);
      setMessage('Status updated successfully');
      
      // Update local state
      setApplications(applications.map(app => 
        app._id === applicationId 
          ? { ...app, status: newStatus }
          : app
      ));
      
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdatingId(null);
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

  if (loading) {
    return <div style={styles.loading}>Loading applications...</div>;
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'Applied': return '#3498db';
      case 'Under Review': return '#f39c12';
      case 'Rejected': return '#e74c3c';
      case 'Accepted': return '#2ecc71';
      default: return '#95a5a6';
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Applications Dashboard</h1>
      
      {message && <div style={styles.success}>{message}</div>}
      {error && <div style={styles.error}>{error}</div>}

      {applications.length === 0 ? (
        <div style={styles.noApplications}>
          <p>No applications received yet.</p>
          <p style={styles.hint}>Applications for your posted jobs will appear here.</p>
        </div>
      ) : (
        <div style={styles.statsCard}>
          <h3 style={styles.statsTitle}>Total Applications: {applications.length}</h3>
        </div>
      )}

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
                <strong>Location:</strong> {application.jobId?.location}
              </div>
              <div style={styles.infoRow}>
                <strong>Applicant:</strong> {application.userId?.name}
              </div>
              <div style={styles.infoRow}>
                <strong>Email:</strong> {application.userId?.email}
              </div>
              {application.resumeLink && (
                <div style={styles.infoRow}>
                  <strong>Resume:</strong>{' '}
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
              
              <div style={styles.statusSection}>
                <label style={styles.statusLabel}>
                  <strong>Status:</strong>
                </label>
                <select
                  value={application.status}
                  onChange={(e) => handleStatusChange(application._id, e.target.value)}
                  disabled={updatingId === application._id}
                  style={{
                    ...styles.statusSelect,
                    backgroundColor: getStatusColor(application.status),
                    opacity: updatingId === application._id ? 0.6 : 1
                  }}
                >
                  <option value="Applied">Applied</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Accepted">Accepted</option>
                </select>
                {updatingId === application._id && (
                  <span style={styles.updating}>Updating...</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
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
  success: {
    backgroundColor: '#d4edda',
    color: '#155724',
    padding: '1rem',
    borderRadius: '4px',
    marginBottom: '1rem',
    border: '1px solid #c3e6cb'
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
  hint: {
    fontSize: '0.9rem',
    marginTop: '0.5rem'
  },
  statsCard: {
    backgroundColor: '#3498db',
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
    alignItems: 'center',
    marginBottom: '1rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid #ecf0f1'
  },
  jobTitle: {
    color: '#2c3e50',
    margin: 0
  },
  date: {
    color: '#95a5a6',
    fontSize: '0.9rem'
  },
  cardBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  },
  infoRow: {
    color: '#34495e',
    fontSize: '1rem'
  },
  link: {
    color: '#3498db',
    textDecoration: 'none'
  },
  company: {
    color: '#6c757d',
    fontSize: '14px',
    margin: '4px 0 0 0'
  },
  statusSection: {
    marginTop: '16px',
    paddingTop: '16px',
    borderTop: '1px solid #e9ecef',
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  statusLabel: {
    margin: 0
  },
  statusSelect: {
    padding: '8px 12px',
    borderRadius: '4px',
    border: '1px solid #ddd',
    fontSize: '14px',
    fontWeight: '600',
    color: '#fff',
    cursor: 'pointer',
    outline: 'none',
    transition: 'opacity 0.2s'
  },
  updating: {
    fontSize: '14px',
    color: '#6c757d',
    fontStyle: 'italic'
  }
};

export default Dashboard;
