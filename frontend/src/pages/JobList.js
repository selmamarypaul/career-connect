import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getJobs } from '../api';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useState({
    title: '',
    company: '',
    location: ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    pages: 1,
    total: 0,
    limit: 9
  });
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async (params = {}, page = 1, sort = sortBy) => {
    setLoading(true);
    setError('');
    
    try {
      const queryParams = {
        ...params,
        page,
        limit: pagination.limit,
        sort
      };
      console.log('Fetching jobs with params:', queryParams);
      const response = await getJobs(queryParams);
      console.log('Jobs response:', response.data);
      setJobs(response.data.data);
      setPagination({
        page: response.data.page,
        pages: response.data.pages,
        total: response.data.total,
        limit: pagination.limit
      });
    } catch (err) {
      console.error('Error fetching jobs:', err);
      setError('Failed to fetch jobs. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = {};
    if (searchParams.title) params.title = searchParams.title;
    if (searchParams.company) params.company = searchParams.company;
    if (searchParams.location) params.location = searchParams.location;
    console.log('Search params:', params);
    fetchJobs(params, 1, sortBy);
  };

  const handleReset = () => {
    setSearchParams({ title: '', company: '', location: '' });
    setSortBy('newest');
    fetchJobs({}, 1, 'newest');
  };

  const handlePageChange = (newPage) => {
    const params = {};
    if (searchParams.title) params.title = searchParams.title;
    if (searchParams.company) params.company = searchParams.company;
    if (searchParams.location) params.location = searchParams.location;
    fetchJobs(params, newPage, sortBy);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSortChange = (newSort) => {
    setSortBy(newSort);
    const params = {};
    if (searchParams.title) params.title = searchParams.title;
    if (searchParams.company) params.company = searchParams.company;
    if (searchParams.location) params.location = searchParams.location;
    fetchJobs(params, 1, newSort);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Job Listings</h1>

      {/* Search Form */}
      <div style={styles.searchCard}>
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            type="text"
            placeholder="Search by title"
            value={searchParams.title}
            onChange={(e) => setSearchParams({ ...searchParams, title: e.target.value })}
            style={styles.input}
          />
          <input
            type="text"
            placeholder="Search by company"
            value={searchParams.company}
            onChange={(e) => setSearchParams({ ...searchParams, company: e.target.value })}
            style={styles.input}
          />
          <input
            type="text"
            placeholder="Search by location"
            value={searchParams.location}
            onChange={(e) => setSearchParams({ ...searchParams, location: e.target.value })}
            style={styles.input}
          />
          <button type="submit" style={styles.searchButton}>Search</button>
          <button type="button" onClick={handleReset} style={styles.resetButton}>Reset</button>
        </form>
        
        <div style={styles.sortContainer}>
          <label style={styles.sortLabel}>Sort by:</label>
          <select 
            value={sortBy} 
            onChange={(e) => handleSortChange(e.target.value)}
            style={styles.sortSelect}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="title">Title (A-Z)</option>
            <option value="company">Company (A-Z)</option>
          </select>
        </div>
      </div>

      {!loading && jobs.length > 0 && (
        <div style={styles.resultsInfo}>
          Showing {((pagination.page - 1) * pagination.limit) + 1} - {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} jobs
        </div>
      )}

      {error && <div style={styles.error}>{error}</div>}

      {loading ? (
        <div style={styles.loading}>Loading jobs...</div>
      ) : jobs.length === 0 ? (
        <div style={styles.noJobs}>No jobs found</div>
      ) : (
        <>
          <div style={styles.jobGrid}>
            {jobs.map((job) => (
              <div key={job._id} style={styles.jobCard}>
                <h3 style={styles.jobTitle}>{job.title}</h3>
                <p style={styles.company}>{job.company}</p>
                <p style={styles.location}>📍 {job.location}</p>
                <p style={styles.description}>
                  {job.description.substring(0, 150)}
                  {job.description.length > 150 ? '...' : ''}
                </p>
                <div style={styles.footer}>
                  <span style={styles.date}>Posted: {formatDate(job.createdAt)}</span>
                  <Link to={`/jobs/${job._id}`} style={styles.viewButton}>
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {pagination.pages > 1 && (
            <div style={styles.paginationContainer}>
              <button
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={pagination.page === 1}
                style={{
                  ...styles.pageButton,
                  ...(pagination.page === 1 ? styles.pageButtonDisabled : {})
                }}
              >
                Previous
              </button>
              
              <div style={styles.pageNumbers}>
                {[...Array(pagination.pages)].map((_, index) => {
                  const pageNum = index + 1;
                  // Show first, last, current, and adjacent pages
                  if (
                    pageNum === 1 ||
                    pageNum === pagination.pages ||
                    (pageNum >= pagination.page - 1 && pageNum <= pagination.page + 1)
                  ) {
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        style={{
                          ...styles.pageNumber,
                          ...(pageNum === pagination.page ? styles.pageNumberActive : {})
                        }}
                      >
                        {pageNum}
                      </button>
                    );
                  } else if (
                    pageNum === pagination.page - 2 ||
                    pageNum === pagination.page + 2
                  ) {
                    return <span key={pageNum} style={styles.ellipsis}>...</span>;
                  }
                  return null;
                })}
              </div>

              <button
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={pagination.page === pagination.pages}
                style={{
                  ...styles.pageButton,
                  ...(pagination.page === pagination.pages ? styles.pageButtonDisabled : {})
                }}
              >
                Next
              </button>
            </div>
          )}
        </>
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
  searchCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '2rem'
  },
  searchForm: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem'
  },
  input: {
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem'
  },
  searchButton: {
    padding: '0.75rem',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem'
  },
  resetButton: {
    padding: '0.75rem',
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem'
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
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s, box-shadow 0.3s'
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
  viewButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#2ecc71',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '0.9rem'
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
  noJobs: {
    textAlign: 'center',
    padding: '2rem',
    color: '#7f8c8d',
    backgroundColor: 'white',
    borderRadius: '8px'
  },
  sortContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginTop: '1rem',
    paddingTop: '1rem',
    borderTop: '1px solid #ecf0f1'
  },
  sortLabel: {
    fontWeight: '600',
    color: '#2c3e50'
  },
  sortSelect: {
    padding: '0.5rem 1rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '0.95rem',
    cursor: 'pointer',
    backgroundColor: 'white'
  },
  resultsInfo: {
    textAlign: 'center',
    color: '#7f8c8d',
    fontSize: '0.9rem',
    marginBottom: '1rem'
  },
  paginationContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '10px',
    marginTop: '2rem',
    padding: '1rem'
  },
  pageButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600'
  },
  pageButtonDisabled: {
    backgroundColor: '#95a5a6',
    cursor: 'not-allowed',
    opacity: 0.6
  },
  pageNumbers: {
    display: 'flex',
    gap: '5px',
    alignItems: 'center'
  },
  pageNumber: {
    padding: '0.5rem 0.75rem',
    backgroundColor: 'white',
    color: '#3498db',
    border: '1px solid #3498db',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600'
  },
  pageNumberActive: {
    backgroundColor: '#3498db',
    color: 'white'
  },
  ellipsis: {
    padding: '0.5rem',
    color: '#7f8c8d'
  }
};

export default JobList;
