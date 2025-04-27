const mongoose = require('mongoose');

const NutritionEntrySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  mealType: {
    type: String,
    enum: ['breakfast', 'lunch', 'dinner', 'snack'],
    required: true
  },
  foodItems: [
    {
      name: {
        type: String,
        required: true,
        trim: true
      },
      calories: {
        type: Number,
        required: true,
        min: 0
      },
      protein: {
        type: Number,
        min: 0
      },
      carbs: {
        type: Number,
        min: 0
      },
      fat: {
        type: Number,
        min: 0
      },
      servingSize: {
        type: String
      },
      quantity: {
        type: Number,
        default: 1,
        min: 0
      }
    }
  ],
  totalCalories: {
    type: Number,
    min: 0
  },
  totalProtein: {
    type: Number,
    min: 0
  },
  totalCarbs: {
    type: Number,
    min: 0
  },
  totalFat: {
    type: Number,
    min: 0
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Calculate totals before saving
NutritionEntrySchema.pre('save', function(next) {
  this.totalCalories = this.foodItems.reduce((sum, item) => sum + (item.calories * item.quantity), 0);
  this.totalProtein = this.foodItems.reduce((sum, item) => sum + ((item.protein || 0) * item.quantity), 0);
  this.totalCarbs = this.foodItems.reduce((sum, item) => sum + ((item.carbs || 0) * item.quantity), 0);
  this.totalFat = this.foodItems.reduce((sum, item) => sum + ((item.fat || 0) * item.quantity), 0);
  
  next();
});

module.exports = mongoose.model('NutritionEntry', NutritionEntrySchema);