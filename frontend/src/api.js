import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor - Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const register = (userData) => api.post('/users/register', userData);
export const login = (credentials) => api.post('/users/login', credentials);

// Job APIs
export const getJobs = (params) => api.get('/jobs', { params });
export const getJob = (id) => api.get(`/jobs/${id}`);
export const createJob = (jobData) => api.post('/jobs', jobData);
export const updateJob = (id, jobData) => api.put(`/jobs/${id}`, jobData);
export const deleteJob = (id) => api.delete(`/jobs/${id}`);

// Application APIs
export const applyForJob = (applicationData) => api.post('/applications', applicationData);
export const getApplications = () => api.get('/applications');
export const getMyApplications = () => api.get('/applications/my-applications');
export const updateApplicationStatus = (id, status) => api.put(`/applications/${id}/status`, { status });

// Profile APIs
export const getProfile = () => api.get('/users/profile');
export const updateProfile = (profileData) => api.put('/users/profile', profileData);

// Saved Jobs APIs
export const saveJob = (jobId) => api.post('/saved-jobs', { jobId });
export const getSavedJobs = () => api.get('/saved-jobs');
export const unsaveJob = (jobId) => api.delete(`/saved-jobs/${jobId}`);
export const checkIfJobSaved = (jobId) => api.get(`/saved-jobs/check/${jobId}`);

export default api;
