const mongoose = require('mongoose');

const WorkoutEntrySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  workoutType: {
    type: String,
    enum: ['cardio', 'strength', 'flexibility', 'sports', 'other'],
    required: true
  },
  duration: {
    type: Number, // in minutes
    required: true,
    min: 1
  },
  caloriesBurned: {
    type: Number,
    min: 0
  },
  exercises: [
    {
      name: {
        type: String,
        required: true,
        trim: true
      },
      sets: {
        type: Number,
        min: 0
      },
      reps: {
        type: Number,
        min: 0
      },
      weight: {
        type: Number,
        min: 0
      },
      duration: {
        type: Number, // in minutes
        min: 0
      },
      distance: {
        type: Number, // in kilometers/miles
        min: 0
      },
      notes: {
        type: String,
        trim: true
      }
    }
  ],
  intensity: {
    type: String,
    enum: ['low', 'moderate', 'high', 'very high']
  },
  notes: {
    type: String,
    trim: true
  },
  feelingRating: {
    type: Number,
    min: 1,
    max: 10
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('WorkoutEntry', WorkoutEntrySchema);