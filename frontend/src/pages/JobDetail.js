import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getJob, applyForJob, saveJob, unsaveJob, checkIfJobSaved } from '../api';
import { getUser, isJobSeeker } from '../utils/auth';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [applying, setApplying] = useState(false);
  const [resumeLink, setResumeLink] = useState('');
  const [message, setMessage] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [savingJob, setSavingJob] = useState(false);
  const user = getUser();

  useEffect(() => {
    fetchJob();
    if (user && isJobSeeker()) {
      checkSavedStatus();
    }
  }, [id]);

  const checkSavedStatus = async () => {
    try {
      const response = await checkIfJobSaved(id);
      setIsSaved(response.data.isSaved);
    } catch (err) {
      console.error('Error checking saved status:', err);
    }
  };

  const fetchJob = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await getJob(id);
      setJob(response.data.data);
    } catch (err) {
      setError('Failed to fetch job details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (e) => {
    e.preventDefault();
    
    if (!user) {
      navigate('/login');
      return;
    }

    setApplying(true);
    setError('');
    setMessage('');

    try {
      await applyForJob({ jobId: id, resumeLink });
      setMessage('Application submitted successfully!');
      setResumeLink('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application.');
    } finally {
      setApplying(false);
    }
  };

  const handleToggleSave = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setSavingJob(true);
    setError('');
    
    try {
      if (isSaved) {
        await unsaveJob(id);
        setIsSaved(false);
        setMessage('Job removed from saved jobs');
      } else {
        await saveJob(id);
        setIsSaved(true);
        setMessage('Job saved successfully!');
      }
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save job.');
    } finally {
      setSavingJob(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return <div style={styles.loading}>Loading job details...</div>;
  }

  if (error && !job) {
    return <div style={styles.error}>{error}</div>;
  }

  if (!job) {
    return <div style={styles.error}>Job not found</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.headerSection}>
          <h1 style={styles.title}>{job.title}</h1>
          {user && isJobSeeker() && (
            <button 
              onClick={handleToggleSave}
              disabled={savingJob}
              style={{
                ...styles.saveButton,
                ...(isSaved ? styles.saveButtonActive : {})
              }}
            >
              {savingJob ? '...' : isSaved ? '★ Saved' : '☆ Save Job'}
            </button>
          )}
        </div>
        
        <div style={styles.info}>
          <div style={styles.infoItem}>
            <strong>Company:</strong> {job.company}
          </div>
          <div style={styles.infoItem}>
            <strong>Location:</strong> 📍 {job.location}
          </div>
          <div style={styles.infoItem}>
            <strong>Posted By:</strong> {job.postedBy?.name}
          </div>
          <div style={styles.infoItem}>
            <strong>Posted On:</strong> {formatDate(job.createdAt)}
          </div>
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Job Description</h2>
          <p style={styles.description}>{job.description}</p>
        </div>

        {user && isJobSeeker() && (
          <div style={styles.applySection}>
            <h2 style={styles.sectionTitle}>Apply for this Job</h2>
            
            {message && <div style={styles.success}>{message}</div>}
            {error && <div style={styles.error}>{error}</div>}
            
            <form onSubmit={handleApply}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Resume Link (optional)</label>
                <input
                  type="url"
                  value={resumeLink}
                  onChange={(e) => setResumeLink(e.target.value)}
                  placeholder="https://your-resume-link.com"
                  style={styles.input}
                />
              </div>
              
              <button type="submit" disabled={applying} style={styles.button}>
                {applying ? 'Submitting...' : 'Apply Now'}
              </button>
            </form>
          </div>
        )}

        {!user && (
          <div style={styles.loginPrompt}>
            <p>Please <a href="/login" style={styles.link}>login</a> as a job seeker to apply for this job.</p>
          </div>
        )}

        <button onClick={() => navigate('/')} style={styles.backButton}>
          ← Back to Jobs
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '0 1rem'
  },
  card: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  headerSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
    borderBottom: '2px solid #3498db',
    paddingBottom: '0.5rem'
  },
  title: {
    color: '#2c3e50',
    margin: 0
  },
  saveButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#fff',
    color: '#f39c12',
    border: '2px solid #f39c12',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s'
  },
  saveButtonActive: {
    backgroundColor: '#f39c12',
    color: '#fff'
  },
  info: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem',
    padding: '1rem',
    backgroundColor: '#ecf0f1',
    borderRadius: '4px'
  },
  infoItem: {
    color: '#34495e'
  },
  section: {
    marginBottom: '2rem'
  },
  sectionTitle: {
    color: '#2c3e50',
    marginBottom: '1rem'
  },
  description: {
    color: '#34495e',
    lineHeight: '1.8',
    whiteSpace: 'pre-wrap'
  },
  applySection: {
    padding: '1.5rem',
    backgroundColor: '#e8f5e9',
    borderRadius: '8px',
    marginBottom: '2rem'
  },
  formGroup: {
    marginBottom: '1rem'
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    color: '#34495e',
    fontWeight: '500'
  },
  input: {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
    boxSizing: 'border-box'
  },
  button: {
    padding: '0.75rem 2rem',
    backgroundColor: '#2ecc71',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer'
  },
  backButton: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer'
  },
  success: {
    backgroundColor: '#2ecc71',
    color: 'white',
    padding: '0.75rem',
    borderRadius: '4px',
    marginBottom: '1rem'
  },
  error: {
    backgroundColor: '#e74c3c',
    color: 'white',
    padding: '0.75rem',
    borderRadius: '4px',
    marginBottom: '1rem'
  },
  loading: {
    textAlign: 'center',
    padding: '2rem',
    color: '#7f8c8d'
  },
  loginPrompt: {
    padding: '1rem',
    backgroundColor: '#fff3cd',
    borderRadius: '4px',
    marginBottom: '2rem',
    textAlign: 'center'
  },
  link: {
    color: '#3498db',
    textDecoration: 'none',
    fontWeight: 'bold'
  }
};

export default JobDetail;
