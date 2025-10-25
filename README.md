# Job Board Application - MERN Stack

A full-stack job board application built with MongoDB, Express.js, React, and Node.js.

## Features

- **User Authentication** - JWT-based authentication with role-based access (Employer/Job Seeker)
- **Job Management** - Create, read, update, and delete job postings (Employers)
- **Job Applications** - Apply for jobs with resume links (Job Seekers)
- **Application Status Workflow** - Track application progress (Applied, Under Review, Rejected, Accepted)
- **Saved Jobs** - Save/favorite jobs for later viewing
- **User Profiles** - Edit user information and resume links
- **Search & Filter** - Search jobs by title, company, or location
- **Pagination & Sorting** - Browse jobs with page navigation and multiple sort options

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB Atlas (Cloud Database)
- Mongoose ODM
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router DOM
- Axios for API calls
- CSS-in-JS styling

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file in backend folder:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

4. Start the backend server:
```bash
node server.js
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

Frontend will run on http://localhost:3000

### Database Seeding (Optional)

To populate the database with sample jobs:

```bash
cd backend
node scripts/seed.js
```

## Project Structure

```
job/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Authentication middleware
│   ├── scripts/         # Utility scripts
│   └── server.js        # Express server
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/  # React components
│       ├── pages/       # Page components
│       ├── utils/       # Helper functions
│       ├── api.js       # API service
│       └── App.js       # Main app component
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user

### Jobs
- `GET /api/jobs` - Get all jobs (with pagination, search, sort)
- `GET /api/jobs/:id` - Get single job
- `POST /api/jobs` - Create job (Employer only)
- `PUT /api/jobs/:id` - Update job (Employer only)
- `DELETE /api/jobs/:id` - Delete job (Employer only)

### Applications
- `POST /api/applications` - Apply for job (Job Seeker only)
- `GET /api/applications` - Get applications for employer's jobs
- `GET /api/applications/my-applications` - Get user's applications
- `PUT /api/applications/:id/status` - Update application status (Employer only)

### Saved Jobs
- `POST /api/saved-jobs` - Save a job (Job Seeker only)
- `GET /api/saved-jobs` - Get saved jobs
- `DELETE /api/saved-jobs/:jobId` - Remove saved job
- `GET /api/saved-jobs/check/:jobId` - Check if job is saved

### Profile
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

## Usage

1. **Register** as either an Employer or Job Seeker
2. **Employers** can:
   - Post new jobs
   - View applications
   - Update application status
   - Edit/delete their job postings
3. **Job Seekers** can:
   - Browse and search jobs
   - Apply for jobs
   - Save favorite jobs
   - Track application status
4. **All users** can edit their profile information

## License

MIT

## Author

Created as a MERN stack project

A full-stack job board application built with MongoDB, Express.js, React, and Node.js (MERN stack). This application allows employers to post jobs and job seekers to browse and apply for positions.

## Features

### For Employers
- Register and login with JWT authentication
- Post new job listings
- View all applications received for posted jobs
- Update and delete job postings
- Dashboard to manage applications

### For Job Seekers
- Register and login with JWT authentication
- Browse job listings
- Search and filter jobs by title, company, or location
- View detailed job descriptions
- Apply for jobs with optional resume link
- Track application history

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **CSS** - Styling

## Project Structure

```
job/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   └── Application.js
│   ├── routes/
│   │   ├── users.js
│   │   ├── jobs.js
│   │   └── applications.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── JobList.js
│   │   │   ├── JobDetail.js
│   │   │   ├── PostJob.js
│   │   │   ├── Dashboard.js
│   │   │   └── MyApplications.js
│   │   ├── utils/
│   │   │   └── auth.js
│   │   ├── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:
   ```bash
   copy .env.example .env
   ```

4. Update the `.env` file with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/jobboard
   JWT_SECRET=your_super_secret_jwt_key_change_this
   NODE_ENV=development
   ```

5. Make sure MongoDB is running (if using local MongoDB):
   ```bash
   # Windows (if MongoDB is installed as a service)
   net start MongoDB
   ```

6. Start the backend server:
   ```bash
   npm start
   # Or for development with auto-reload:
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user

### Jobs
- `GET /api/jobs` - Get all jobs (with optional query params: title, company, location)
- `GET /api/jobs/:id` - Get single job by ID
- `POST /api/jobs` - Create new job (Employer only)
- `PUT /api/jobs/:id` - Update job (Employer only, own jobs)
- `DELETE /api/jobs/:id` - Delete job (Employer only, own jobs)

### Applications
- `POST /api/applications` - Apply for a job (Job seeker only)
- `GET /api/applications` - Get applications for employer's jobs (Employer only)
- `GET /api/applications/my-applications` - Get job seeker's applications (Job seeker only)

## Usage

### Creating an Account

1. Navigate to `http://localhost:3000/register`
2. Fill in your details:
   - Name
   - Email
   - Password (minimum 6 characters)
   - Role (Employer or Job Seeker)
3. Click "Register"

### For Employers

1. **Post a Job:**
   - Login as an employer
   - Click "Post Job" in the navigation
   - Fill in job details (title, company, location, description)
   - Submit the form

2. **View Applications:**
   - Click "Dashboard" in the navigation
   - View all applications received for your posted jobs

### For Job Seekers

1. **Browse Jobs:**
   - Visit the home page to see all job listings
   - Use the search form to filter by title, company, or location

2. **Apply for a Job:**
   - Click "View Details" on any job listing
   - Click "Apply Now"
   - Optionally provide a resume link
   - Submit your application

3. **Track Applications:**
   - Click "My Applications" in the navigation
   - View all jobs you've applied to

## Security Features

- Passwords are hashed using bcryptjs
- JWT tokens for authentication
- Protected routes with middleware
- Role-based authorization (employer vs job seeker)
- Preventing duplicate applications

## Error Handling

The application includes comprehensive error handling:
- Form validation on both frontend and backend
- User-friendly error messages
- Unauthorized access prevention
- Database error handling

## Future Enhancements

- File upload for resumes
- Email notifications
- Application status tracking
- Advanced search with filters
- Job categories and tags
- Company profiles
- User profile pages
- Admin dashboard
- Application analytics

## License

MIT

## Author

Created as a full-stack MERN job board application demonstration.
