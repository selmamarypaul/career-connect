import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import JobList from './pages/JobList';
import JobDetail from './pages/JobDetail';
import PostJob from './pages/PostJob';
import Dashboard from './pages/Dashboard';
import MyApplications from './pages/MyApplications';
import Profile from './pages/Profile';
import SavedJobs from './pages/SavedJobs';
import { isAuthenticated, isEmployer, isJobSeeker } from './utils/auth';

// Protected Route Component for Employers
const EmployerRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }
  if (!isEmployer()) {
    return <Navigate to="/" />;
  }
  return children;
};

// Protected Route Component for Job Seekers
const JobSeekerRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }
  if (!isJobSeeker()) {
    return <Navigate to="/" />;
  }
  return children;
};

// Protected Route Component for All Authenticated Users
const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <div style={styles.app}>
        <Navbar />
        <div style={styles.content}>
          <Routes>
            <Route path="/" element={<JobList />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/jobs/:id" element={<JobDetail />} />
            
            {/* Employer Routes */}
            <Route 
              path="/post-job" 
              element={
                <EmployerRoute>
                  <PostJob />
                </EmployerRoute>
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                <EmployerRoute>
                  <Dashboard />
                </EmployerRoute>
              } 
            />
            
            {/* Job Seeker Routes */}
            <Route 
              path="/my-applications" 
              element={
                <JobSeekerRoute>
                  <MyApplications />
                </JobSeekerRoute>
              } 
            />
            <Route 
              path="/saved-jobs" 
              element={
                <JobSeekerRoute>
                  <SavedJobs />
                </JobSeekerRoute>
              } 
            />

            {/* Protected Routes for All Users */}
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } 
            />

            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5'
  },
  content: {
    paddingBottom: '2rem'
  }
};

export default App;
