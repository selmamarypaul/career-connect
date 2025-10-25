const express = require('express');
const router = express.Router();
const SavedJob = require('../models/SavedJob');
const Job = require('../models/Job');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/saved-jobs
// @desc    Save/favorite a job
// @access  Private (Job seeker only)
router.post('/', protect, authorize('jobseeker'), async (req, res) => {
  try {
    const { jobId } = req.body;

    if (!jobId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a job ID'
      });
    }

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check if already saved
    const existingSaved = await SavedJob.findOne({
      userId: req.user._id,
      jobId
    });

    if (existingSaved) {
      return res.status(400).json({
        success: false,
        message: 'Job already saved'
      });
    }

    const savedJob = await SavedJob.create({
      userId: req.user._id,
      jobId
    });

    const populatedSaved = await SavedJob.findById(savedJob._id)
      .populate('jobId', 'title company location');

    res.status(201).json({
      success: true,
      data: populatedSaved,
      message: 'Job saved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/saved-jobs
// @desc    Get all saved jobs for current user
// @access  Private (Job seeker only)
router.get('/', protect, authorize('jobseeker'), async (req, res) => {
  try {
    const savedJobs = await SavedJob.find({ userId: req.user._id })
      .populate('jobId', 'title company location description createdAt')
      .sort({ savedAt: -1 });

    res.status(200).json({
      success: true,
      count: savedJobs.length,
      data: savedJobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/saved-jobs/:jobId
// @desc    Remove a saved job
// @access  Private (Job seeker only)
router.delete('/:jobId', protect, authorize('jobseeker'), async (req, res) => {
  try {
    const savedJob = await SavedJob.findOneAndDelete({
      userId: req.user._id,
      jobId: req.params.jobId
    });

    if (!savedJob) {
      return res.status(404).json({
        success: false,
        message: 'Saved job not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Job removed from saved list'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/saved-jobs/check/:jobId
// @desc    Check if a job is saved
// @access  Private (Job seeker only)
router.get('/check/:jobId', protect, authorize('jobseeker'), async (req, res) => {
  try {
    const savedJob = await SavedJob.findOne({
      userId: req.user._id,
      jobId: req.params.jobId
    });

    res.status(200).json({
      success: true,
      isSaved: !!savedJob
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
