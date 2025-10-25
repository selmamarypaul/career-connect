const mongoose = require('mongoose');
require('dotenv').config({ path: __dirname + '/../.env' });
const User = require('../models/User');
const Job = require('../models/Job');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB');

    // Clear collections
    await User.deleteMany({});
    await Job.deleteMany({});

    // Create employer user
    const employer = new User({
      name: 'Sample Employer',
      email: 'employer@example.com',
      password: 'password123',
      role: 'employer'
    });
    await employer.save();

    // Create sample jobs with diverse titles, companies, and locations
    const jobs = [
      {
        title: 'Senior Software Engineer',
        company: 'Tech Corp',
        location: 'San Francisco, CA',
        description: 'We are seeking an experienced Senior Software Engineer to build scalable distributed systems and lead engineering initiatives. You will mentor junior developers, architect solutions, and work with cutting-edge technologies including microservices, Kubernetes, and cloud platforms.',
        postedBy: employer._id
      },
      {
        title: 'Frontend Developer',
        company: 'Design Studio',
        location: 'Remote',
        description: 'Join our creative team to build beautiful and accessible user interfaces using React, TypeScript, and modern CSS. You will collaborate with designers to bring mockups to life and ensure excellent user experiences across all devices.',
        postedBy: employer._id
      },
      {
        title: 'Data Analyst',
        company: 'Analytics LLC',
        location: 'New York, NY',
        description: 'Analyze large datasets, create insightful dashboards, and provide data-driven recommendations to stakeholders. Experience with SQL, Python, and BI tools like Tableau or Power BI is required.',
        postedBy: employer._id
      },
      {
        title: 'Full Stack Developer',
        company: 'StartupX',
        location: 'Austin, TX',
        description: 'Build end-to-end features for our growing SaaS platform. Work with Node.js, React, PostgreSQL, and AWS. Great opportunity to work in a fast-paced startup environment with significant ownership.',
        postedBy: employer._id
      },
      {
        title: 'DevOps Engineer',
        company: 'Cloud Solutions Inc',
        location: 'Seattle, WA',
        description: 'Manage CI/CD pipelines, infrastructure as code, and cloud deployments. Experience with Docker, Kubernetes, Terraform, and AWS/Azure required. Help us scale our infrastructure to support millions of users.',
        postedBy: employer._id
      },
      {
        title: 'Product Manager',
        company: 'Innovation Labs',
        location: 'Boston, MA',
        description: 'Lead product strategy and roadmap for our flagship products. Work closely with engineering, design, and business teams to deliver customer-centric solutions. 3+ years of product management experience required.',
        postedBy: employer._id
      },
      {
        title: 'UX/UI Designer',
        company: 'Creative Agency',
        location: 'Los Angeles, CA',
        description: 'Design intuitive and engaging user experiences for web and mobile applications. Create wireframes, prototypes, and high-fidelity designs using Figma. Collaborate with developers to ensure pixel-perfect implementation.',
        postedBy: employer._id
      },
      {
        title: 'Backend Engineer',
        company: 'DataTech Solutions',
        location: 'Chicago, IL',
        description: 'Develop robust APIs and backend services using Python/Django or Node.js. Work with PostgreSQL, Redis, and message queues. Strong focus on performance, security, and scalability.',
        postedBy: employer._id
      },
      {
        title: 'Machine Learning Engineer',
        company: 'AI Innovations',
        location: 'San Francisco, CA',
        description: 'Build and deploy machine learning models for production systems. Experience with TensorFlow, PyTorch, and MLOps tools required. Work on cutting-edge AI applications in computer vision and NLP.',
        postedBy: employer._id
      },
      {
        title: 'Mobile Developer',
        company: 'AppWorks',
        location: 'Remote',
        description: 'Develop native iOS and Android applications using Swift and Kotlin, or cross-platform apps using React Native or Flutter. Build features that delight millions of mobile users worldwide.',
        postedBy: employer._id
      },
      {
        title: 'QA Engineer',
        company: 'Quality First Tech',
        location: 'Denver, CO',
        description: 'Design and execute test plans, automate testing processes, and ensure software quality. Experience with Selenium, Jest, Cypress, and CI/CD integration. Help us maintain high quality standards.',
        postedBy: employer._id
      },
      {
        title: 'Security Engineer',
        company: 'CyberSafe Corp',
        location: 'Washington, DC',
        description: 'Protect our systems from security threats, conduct penetration testing, and implement security best practices. Experience with OWASP, security audits, and compliance frameworks required.',
        postedBy: employer._id
      },
      {
        title: 'Database Administrator',
        company: 'Data Systems Pro',
        location: 'Dallas, TX',
        description: 'Manage and optimize database systems including MySQL, PostgreSQL, and MongoDB. Ensure high availability, performance tuning, backup strategies, and disaster recovery planning.',
        postedBy: employer._id
      },
      {
        title: 'Technical Writer',
        company: 'Documentation Experts',
        location: 'Remote',
        description: 'Create clear and comprehensive technical documentation, API guides, and user manuals. Work closely with engineering teams to document complex technical concepts in an accessible way.',
        postedBy: employer._id
      },
      {
        title: 'Site Reliability Engineer',
        company: 'Reliable Systems Inc',
        location: 'Portland, OR',
        description: 'Ensure system reliability, monitor performance, and respond to incidents. Build automation tools and improve system observability. Experience with Prometheus, Grafana, and incident management.',
        postedBy: employer._id
      },
      {
        title: 'Business Analyst',
        company: 'Enterprise Solutions',
        location: 'Atlanta, GA',
        description: 'Bridge the gap between business needs and technical solutions. Gather requirements, create user stories, and work with stakeholders to deliver business value through technology.',
        postedBy: employer._id
      },
      {
        title: 'Cloud Architect',
        company: 'CloudFirst Technologies',
        location: 'San Jose, CA',
        description: 'Design and implement cloud architecture solutions on AWS, Azure, or GCP. Lead cloud migration projects and establish best practices for cloud-native applications.',
        postedBy: employer._id
      },
      {
        title: 'Scrum Master',
        company: 'Agile Innovations',
        location: 'Remote',
        description: 'Facilitate Scrum ceremonies, remove impediments, and coach teams in Agile practices. Help teams achieve high performance and continuous improvement. CSM certification preferred.',
        postedBy: employer._id
      },
      {
        title: 'Solutions Architect',
        company: 'Enterprise Tech Group',
        location: 'Miami, FL',
        description: 'Design end-to-end solutions for enterprise clients. Work with sales and engineering teams to architect scalable, secure, and cost-effective solutions that meet business requirements.',
        postedBy: employer._id
      },
      {
        title: 'JavaScript Developer',
        company: 'Web Wizards',
        location: 'Phoenix, AZ',
        description: 'Build modern web applications using JavaScript, TypeScript, React, Vue, or Angular. Work on both client-side and server-side JavaScript with Node.js. Strong ES6+ knowledge required.',
        postedBy: employer._id
      }
    ];

    await Job.insertMany(jobs);

    console.log('Seeded database with sample data');
    await mongoose.disconnect();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
