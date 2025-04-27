const express = require('express');
const router = express.Router();
const WorkoutEntry = require('../models/WorkoutEntry');
const { protect } = require('../middleware/auth');
const mongoose = require('mongoose');

// @desc    Get all workout entries for a user
// @route   GET /api/fitness
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    // Parse query parameters for filtering
    const { startDate, endDate, workoutType } = req.query;
    
    // Build query
    const query = { user: req.user.id };
    
    // Add date range filter if provided
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }
    
    // Add workout type filter if provided
    if (workoutType) query.workoutType = workoutType;
    
    const entries = await WorkoutEntry.find(query).sort({ date: -1 });
    
    res.status(200).json({
      success: true,
      count: entries.length,
      data: entries
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

// @desc    Get a single workout entry
// @route   GET /api/fitness/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const entry = await WorkoutEntry.findById(req.params.id);
    
    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Workout entry not found'
      });
    }
    
    // Make sure user owns the entry
    if (entry.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this entry'
      });
    }
    
    res.status(200).json({
      success: true,
      data: entry
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

// @desc    Create a new workout entry
// @route   POST /api/fitness
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    // Add user to request body
    req.body.user = req.user.id;
    
    const entry = await WorkoutEntry.create(req.body);
    
    res.status(201).json({
      success: true,
      data: entry
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

// @desc    Update a workout entry
// @route   PUT /api/fitness/:id
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    let entry = await WorkoutEntry.findById(req.params.id);
    
    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Workout entry not found'
      });
    }
    
    // Make sure user owns the entry
    if (entry.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this entry'
      });
    }
    
    entry = await WorkoutEntry.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    res.status(200).json({
      success: true,
      data: entry
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

// @desc    Delete a workout entry
// @route   DELETE /api/fitness/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const entry = await WorkoutEntry.findById(req.params.id);
    
    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Workout entry not found'
      });
    }
    
    // Make sure user owns the entry
    if (entry.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this entry'
      });
    }
    
    await WorkoutEntry.findByIdAndDelete(req.params.id);
    
    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

// @desc    Get workout summary (daily, weekly, monthly)
// @route   GET /api/fitness/summary
// @access  Private
router.get('/summary', protect, async (req, res) => {
  try {
    const { period, startDate, endDate } = req.query;
    
    // Default to last 7 days if no dates provided
    const end = endDate ? new Date(endDate) : new Date();
    const start = startDate ? new Date(startDate) : new Date(end - 7 * 24 * 60 * 60 * 1000);
    
    // Build aggregation pipeline
    const pipeline = [
      {
        $match: {
          user: mongoose.Types.ObjectId(req.user.id),
          date: { $gte: start, $lte: end }
        }
      },
      {
        $group: {
          _id: period === 'monthly' ? { $month: '$date' } : 
               period === 'weekly' ? { $week: '$date' } : 
               { $dateToString: { format: '%Y-%m-%d', date: '$date' } },
          totalDuration: { $sum: '$duration' },
          totalCaloriesBurned: { $sum: '$caloriesBurned' },
          workoutCount: { $sum: 1 },
          avgIntensity: { 
            $avg: {
              $switch: {
                branches: [
                  { case: { $eq: ['$intensity', 'low'] }, then: 1 },
                  { case: { $eq: ['$intensity', 'moderate'] }, then: 2 },
                  { case: { $eq: ['$intensity', 'high'] }, then: 3 },
                  { case: { $eq: ['$intensity', 'very high'] }, then: 4 }
                ],
                default: 0
              }
            }
          }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ];
    
    const summary = await WorkoutEntry.aggregate(pipeline);
    
    res.status(200).json({
      success: true,
      data: summary
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

module.exports = router;