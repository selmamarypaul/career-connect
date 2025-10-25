const mongoose = require('mongoose');
require('dotenv').config({ path: __dirname + '/../.env' });
const User = require('../models/User');
const Job = require('../models/Job');

async function main() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB');
    const jobs = await Job.find({}).populate('postedBy', 'name email').lean();
    console.log('Job count:', jobs.length);
    console.log('\n=== All Jobs ===\n');
    jobs.forEach((job, index) => {
      console.log(`${index + 1}. ${job.title}`);
      console.log(`   Company: ${job.company}`);
      console.log(`   Location: ${job.location}`);
      console.log(`   Posted by: ${job.postedBy?.name || 'Unknown'}`);
      console.log(`   Created: ${new Date(job.createdAt).toLocaleDateString()}`);
      console.log('');
    });
    await mongoose.disconnect();
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

main();
