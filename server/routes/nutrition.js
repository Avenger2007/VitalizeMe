const express = require('express');
const router = express.Router();
const NutritionEntry = require('../models/NutritionEntry');
const { protect } = require('../middleware/auth');
const mongoose = require('mongoose');

// @desc    Get all nutrition entries for a user
// @route   GET /api/nutrition
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    // Parse query parameters for filtering
    const { startDate, endDate, mealType } = req.query;
    
    // Build query
    const query = { user: req.user.id };
    
    // Add date range filter if provided
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }
    
    // Add meal type filter if provided
    if (mealType) query.mealType = mealType;
    
    const entries = await NutritionEntry.find(query).sort({ date: -1 });
    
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

// @desc    Get a single nutrition entry
// @route   GET /api/nutrition/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const entry = await NutritionEntry.findById(req.params.id);
    
    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Nutrition entry not found'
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

// @desc    Create a new nutrition entry
// @route   POST /api/nutrition
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    // Add user to request body
    req.body.user = req.user.id;
    
    const entry = await NutritionEntry.create(req.body);
    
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

// @desc    Update a nutrition entry
// @route   PUT /api/nutrition/:id
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    let entry = await NutritionEntry.findById(req.params.id);
    
    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Nutrition entry not found'
      });
    }
    
    // Make sure user owns the entry
    if (entry.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this entry'
      });
    }
    
    entry = await NutritionEntry.findByIdAndUpdate(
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

// @desc    Delete a nutrition entry
// @route   DELETE /api/nutrition/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const entry = await NutritionEntry.findById(req.params.id);
    
    if (!entry) {
      return res.status(404).json({
        success: false,
        message: 'Nutrition entry not found'
      });
    }
    
    // Make sure user owns the entry
    if (entry.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this entry'
      });
    }
    
    await NutritionEntry.findByIdAndDelete(req.params.id);
    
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

// @desc    Get nutrition summary (daily, weekly, monthly)
// @route   GET /api/nutrition/summary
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
          totalCalories: { $sum: '$totalCalories' },
          totalProtein: { $sum: '$totalProtein' },
          totalCarbs: { $sum: '$totalCarbs' },
          totalFat: { $sum: '$totalFat' },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ];
    
    const summary = await NutritionEntry.aggregate(pipeline);
    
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