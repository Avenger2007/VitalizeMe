// Sample user profile data
export const sampleUserProfile = {
  id: '1',
  name: 'Demo User',
  email: 'demo@example.com',
  age: 30,
  gender: 'Male',
  height: 175, // cm
  weight: 75, // kg
  activityLevel: 'Moderate', // Sedentary, Light, Moderate, Active, Very Active
  goals: ['Weight Loss', 'Muscle Gain'],
  dietaryPreferences: ['High Protein', 'Low Carb'],
  allergies: ['Peanuts'],
  medicalConditions: [],
  createdAt: '2023-01-01T00:00:00.000Z',
};

// Sample nutrition data (last 7 days)
export const sampleNutritionData = [
  // Day 1
  {
    id: '1',
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Breakfast',
    name: 'Oatmeal with Berries',
    calories: 350,
    protein: 12,
    carbs: 60,
    fat: 8,
    fiber: 8,
  },
  {
    id: '2',
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Lunch',
    name: 'Chicken Salad',
    calories: 450,
    protein: 35,
    carbs: 25,
    fat: 20,
    fiber: 6,
  },
  {
    id: '3',
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Dinner',
    name: 'Salmon with Vegetables',
    calories: 550,
    protein: 40,
    carbs: 30,
    fat: 25,
    fiber: 8,
  },
  
  // Day 2
  {
    id: '4',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Breakfast',
    name: 'Protein Smoothie',
    calories: 300,
    protein: 25,
    carbs: 30,
    fat: 10,
    fiber: 5,
  },
  {
    id: '5',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Lunch',
    name: 'Turkey Wrap',
    calories: 400,
    protein: 30,
    carbs: 35,
    fat: 15,
    fiber: 7,
  },
  {
    id: '6',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Dinner',
    name: 'Beef Stir Fry',
    calories: 600,
    protein: 45,
    carbs: 40,
    fat: 25,
    fiber: 10,
  },
  
  // Day 3
  {
    id: '7',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Breakfast',
    name: 'Greek Yogurt with Granola',
    calories: 320,
    protein: 20,
    carbs: 40,
    fat: 10,
    fiber: 6,
  },
  {
    id: '8',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Lunch',
    name: 'Tuna Sandwich',
    calories: 420,
    protein: 30,
    carbs: 45,
    fat: 12,
    fiber: 5,
  },
  {
    id: '9',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Dinner',
    name: 'Vegetable Pasta',
    calories: 500,
    protein: 15,
    carbs: 80,
    fat: 15,
    fiber: 12,
  },
  
  // Day 4
  {
    id: '10',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Breakfast',
    name: 'Eggs and Toast',
    calories: 380,
    protein: 22,
    carbs: 30,
    fat: 18,
    fiber: 4,
  },
  {
    id: '11',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Lunch',
    name: 'Quinoa Bowl',
    calories: 450,
    protein: 18,
    carbs: 65,
    fat: 14,
    fiber: 10,
  },
  {
    id: '12',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Dinner',
    name: 'Grilled Chicken with Sweet Potato',
    calories: 520,
    protein: 40,
    carbs: 50,
    fat: 15,
    fiber: 8,
  },
  
  // Day 5
  {
    id: '13',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Breakfast',
    name: 'Protein Pancakes',
    calories: 400,
    protein: 25,
    carbs: 45,
    fat: 12,
    fiber: 6,
  },
  {
    id: '14',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Lunch',
    name: 'Chicken Caesar Salad',
    calories: 480,
    protein: 35,
    carbs: 20,
    fat: 28,
    fiber: 5,
  },
  {
    id: '15',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Dinner',
    name: 'Fish Tacos',
    calories: 550,
    protein: 30,
    carbs: 60,
    fat: 22,
    fiber: 8,
  },
  
  // Day 6
  {
    id: '16',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Breakfast',
    name: 'Avocado Toast with Eggs',
    calories: 420,
    protein: 20,
    carbs: 35,
    fat: 25,
    fiber: 8,
  },
  {
    id: '17',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Lunch',
    name: 'Turkey and Avocado Wrap',
    calories: 480,
    protein: 30,
    carbs: 40,
    fat: 22,
    fiber: 7,
  },
  {
    id: '18',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    meal: 'Dinner',
    name: 'Shrimp Stir Fry',
    calories: 520,
    protein: 35,
    carbs: 50,
    fat: 18,
    fiber: 10,
  },
  
  // Today
  {
    id: '19',
    date: new Date().toISOString(),
    meal: 'Breakfast',
    name: 'Protein Smoothie Bowl',
    calories: 380,
    protein: 28,
    carbs: 40,
    fat: 12,
    fiber: 7,
  },
  {
    id: '20',
    date: new Date().toISOString(),
    meal: 'Lunch',
    name: 'Grilled Chicken Salad',
    calories: 450,
    protein: 40,
    carbs: 25,
    fat: 20,
    fiber: 8,
  },
];

// Sample fitness data (last 7 days)
export const sampleFitnessData = [
  // Day 1
  {
    id: '1',
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    activityType: 'Running',
    duration: 30, // minutes
    caloriesBurned: 350,
    distance: 5, // km
    steps: 6500,
  },
  
  // Day 2
  {
    id: '2',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    activityType: 'Weight Training',
    duration: 45, // minutes
    caloriesBurned: 280,
    steps: 3000,
  },
  
  // Day 3
  {
    id: '3',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    activityType: 'Rest Day',
    duration: 0, // minutes
    caloriesBurned: 0,
    steps: 4500,
  },
  
  // Day 4
  {
    id: '4',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    activityType: 'Cycling',
    duration: 40, // minutes
    caloriesBurned: 400,
    distance: 15, // km
    steps: 2000,
  },
  
  // Day 5
  {
    id: '5',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    activityType: 'HIIT Workout',
    duration: 25, // minutes
    caloriesBurned: 320,
    steps: 3500,
  },
  
  // Day 6
  {
    id: '6',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    activityType: 'Yoga',
    duration: 60, // minutes
    caloriesBurned: 200,
    steps: 2500,
  },
  
  // Today
  {
    id: '7',
    date: new Date().toISOString(),
    activityType: 'Walking',
    duration: 45, // minutes
    caloriesBurned: 180,
    distance: 3.5, // km
    steps: 5000,
  },
];

// Sample meal plans
export const sampleMealPlans = [
  {
    id: '1',
    name: 'Weight Loss Meal Plan',
    description: 'A balanced meal plan designed for weight loss with a calorie deficit.',
    targetCalories: 1800,
    meals: [
      {
        name: 'Breakfast',
        foods: [
          { name: 'Greek Yogurt', quantity: '1 cup', calories: 150, protein: 20, carbs: 8, fat: 4 },
          { name: 'Berries', quantity: '1/2 cup', calories: 40, protein: 0.5, carbs: 10, fat: 0 },
          { name: 'Granola', quantity: '1/4 cup', calories: 120, protein: 3, carbs: 20, fat: 4 },
        ],
      },
      {
        name: 'Lunch',
        foods: [
          { name: 'Grilled Chicken Breast', quantity: '4 oz', calories: 180, protein: 35, carbs: 0, fat: 4 },
          { name: 'Mixed Greens', quantity: '2 cups', calories: 15, protein: 1, carbs: 3, fat: 0 },
          { name: 'Olive Oil Dressing', quantity: '1 tbsp', calories: 120, protein: 0, carbs: 0, fat: 14 },
          { name: 'Quinoa', quantity: '1/2 cup', calories: 110, protein: 4, carbs: 20, fat: 2 },
        ],
      },
      {
        name: 'Dinner',
        foods: [
          { name: 'Salmon', quantity: '4 oz', calories: 200, protein: 22, carbs: 0, fat: 12 },
          { name: 'Roasted Vegetables', quantity: '1 cup', calories: 80, protein: 2, carbs: 15, fat: 2 },
          { name: 'Brown Rice', quantity: '1/2 cup', calories: 110, protein: 2.5, carbs: 23, fat: 1 },
        ],
      },
      {
        name: 'Snacks',
        foods: [
          { name: 'Apple', quantity: '1 medium', calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
          { name: 'Almonds', quantity: '1 oz', calories: 160, protein: 6, carbs: 6, fat: 14 },
        ],
      },
    ],
  },
  {
    id: '2',
    name: 'Muscle Building Meal Plan',
    description: 'High protein meal plan designed for muscle growth and recovery.',
    targetCalories: 2800,
    meals: [
      {
        name: 'Breakfast',
        foods: [
          { name: 'Eggs', quantity: '3 whole', calories: 210, protein: 18, carbs: 0, fat: 15 },
          { name: 'Oatmeal', quantity: '1 cup', calories: 150, protein: 5, carbs: 27, fat: 2.5 },
          { name: 'Banana', quantity: '1 medium', calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
          { name: 'Peanut Butter', quantity: '1 tbsp', calories: 95, protein: 4, carbs: 3, fat: 8 },
        ],
      },
      {
        name: 'Lunch',
        foods: [
          { name: 'Chicken Breast', quantity: '6 oz', calories: 270, protein: 50, carbs: 0, fat: 6 },
          { name: 'Sweet Potato', quantity: '1 medium', calories: 115, protein: 2, carbs: 27, fat: 0.1 },
          { name: 'Broccoli', quantity: '1 cup', calories: 55, protein: 3.7, carbs: 11, fat: 0.6 },
          { name: 'Olive Oil', quantity: '1 tbsp', calories: 120, protein: 0, carbs: 0, fat: 14 },
        ],
      },
      {
        name: 'Dinner',
        foods: [
          { name: 'Lean Beef', quantity: '6 oz', calories: 330, protein: 54, carbs: 0, fat: 12 },
          { name: 'Brown Rice', quantity: '1 cup', calories: 220, protein: 5, carbs: 46, fat: 2 },
          { name: 'Mixed Vegetables', quantity: '1 cup', calories: 70, protein: 2, carbs: 15, fat: 0 },
        ],
      },
      {
        name: 'Snacks',
        foods: [
          { name: 'Protein Shake', quantity: '1 serving', calories: 150, protein: 25, carbs: 3, fat: 2 },
          { name: 'Greek Yogurt', quantity: '1 cup', calories: 150, protein: 20, carbs: 8, fat: 4 },
          { name: 'Mixed Nuts', quantity: '1 oz', calories: 170, protein: 5, carbs: 7, fat: 15 },
        ],
      },
    ],
  },
];

// Sample workout plans
export const sampleWorkoutPlans = [
  {
    id: '1',
    name: 'Beginner Weight Loss Program',
    description: 'A 4-week program designed for beginners focusing on fat loss and building basic fitness.',
    duration: '4 weeks',
    goal: 'Weight Loss',
    level: 'Beginner',
    schedule: [
      {
        day: 'Monday',
        workout: {
          name: 'Cardio + Light Strength',
          exercises: [
            { name: 'Walking/Jogging', sets: 1, reps: '20 minutes', rest: '0' },
            { name: 'Bodyweight Squats', sets: 3, reps: '10', rest: '60 sec' },
            { name: 'Push-ups (Modified if needed)', sets: 3, reps: '8', rest: '60 sec' },
            { name: 'Plank', sets: 3, reps: '20 seconds', rest: '60 sec' },
          ],
        },
      },
      {
        day: 'Tuesday',
        workout: {
          name: 'Rest or Light Activity',
          exercises: [
            { name: 'Walking', sets: 1, reps: '30 minutes', rest: '0' },
            { name: 'Stretching', sets: 1, reps: '10 minutes', rest: '0' },
          ],
        },
      },
      {
        day: 'Wednesday',
        workout: {
          name: 'Full Body Circuit',
          exercises: [
            { name: 'Jumping Jacks', sets: 3, reps: '30 seconds', rest: '30 sec' },
            { name: 'Lunges', sets: 3, reps: '10 each leg', rest: '60 sec' },
            { name: 'Modified Pull-ups or Rows', sets: 3, reps: '8', rest: '60 sec' },
            { name: 'Glute Bridges', sets: 3, reps: '12', rest: '60 sec' },
          ],
        },
      },
      {
        day: 'Thursday',
        workout: {
          name: 'Rest or Light Activity',
          exercises: [
            { name: 'Walking', sets: 1, reps: '30 minutes', rest: '0' },
            { name: 'Stretching', sets: 1, reps: '10 minutes', rest: '0' },
          ],
        },
      },
      {
        day: 'Friday',
        workout: {
          name: 'Cardio + Core',
          exercises: [
            { name: 'Brisk Walking/Jogging', sets: 1, reps: '25 minutes', rest: '0' },
            { name: 'Bicycle Crunches', sets: 3, reps: '12 each side', rest: '45 sec' },
            { name: 'Russian Twists', sets: 3, reps: '10 each side', rest: '45 sec' },
            { name: 'Leg Raises', sets: 3, reps: '10', rest: '45 sec' },
          ],
        },
      },
      {
        day: 'Saturday',
        workout: {
          name: 'Active Recovery',
          exercises: [
            { name: 'Light Hiking or Swimming', sets: 1, reps: '45-60 minutes', rest: '0' },
          ],
        },
      },
      {
        day: 'Sunday',
        workout: {
          name: 'Rest Day',
          exercises: [
            { name: 'Complete Rest or Gentle Stretching', sets: 1, reps: 'As needed', rest: '0' },
          ],
        },
      },
    ],
  },
  {
    id: '2',
    name: 'Intermediate Strength Building',
    description: 'A 6-week program designed to build strength and muscle for those with some fitness experience.',
    duration: '6 weeks',
    goal: 'Strength & Muscle Gain',
    level: 'Intermediate',
    schedule: [
      {
        day: 'Monday',
        workout: {
          name: 'Upper Body Push',
          exercises: [
            { name: 'Bench Press or Push-ups', sets: 4, reps: '8-10', rest: '90 sec' },
            { name: 'Overhead Press', sets: 3, reps: '8-10', rest: '90 sec' },
            { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', rest: '60 sec' },
            { name: 'Tricep Dips', sets: 3, reps: '10-12', rest: '60 sec' },
            { name: 'Lateral Raises', sets: 3, reps: '12-15', rest: '60 sec' },
          ],
        },
      },
      {
        day: 'Tuesday',
        workout: {
          name: 'Lower Body',
          exercises: [
            { name: 'Squats', sets: 4, reps: '8-10', rest: '120 sec' },
            { name: 'Romanian Deadlifts', sets: 3, reps: '8-10', rest: '90 sec' },
            { name: 'Walking Lunges', sets: 3, reps: '10 each leg', rest: '90 sec' },
            { name: 'Leg Press', sets: 3, reps: '10-12', rest: '90 sec' },
            { name: 'Calf Raises', sets: 4, reps: '15-20', rest: '60 sec' },
          ],
        },
      },
      {
        day: 'Wednesday',
        workout: {
          name: 'Rest or Active Recovery',
          exercises: [
            { name: 'Light Cardio', sets: 1, reps: '20-30 minutes', rest: '0' },
            { name: 'Mobility Work', sets: 1, reps: '15 minutes', rest: '0' },
          ],
        },
      },
      {
        day: 'Thursday',
        workout: {
          name: 'Upper Body Pull',
          exercises: [
            { name: 'Pull-ups or Lat Pulldowns', sets: 4, reps: '8-10', rest: '90 sec' },
            { name: 'Bent Over Rows', sets: 3, reps: '8-10', rest: '90 sec' },
            { name: 'Face Pulls', sets: 3, reps: '12-15', rest: '60 sec' },
            { name: 'Bicep Curls', sets: 3, reps: '10-12', rest: '60 sec' },
            { name: 'Hammer Curls', sets: 3, reps: '10-12', rest: '60 sec' },
          ],
        },
      },
      {
        day: 'Friday',
        workout: {
          name: 'Lower Body & Core',
          exercises: [
            { name: 'Deadlifts', sets: 4, reps: '6-8', rest: '120 sec' },
            { name: 'Bulgarian Split Squats', sets: 3, reps: '8 each leg', rest: '90 sec' },
            { name: 'Leg Curls', sets: 3, reps: '10-12', rest: '60 sec' },
            { name: 'Hanging Leg Raises', sets: 3, reps: '10-12', rest: '60 sec' },
            { name: 'Plank Variations', sets: 3, reps: '30-45 seconds', rest: '60 sec' },
          ],
        },
      },
      {
        day: 'Saturday',
        workout: {
          name: 'Cardio & Mobility',
          exercises: [
            { name: 'HIIT Session', sets: 1, reps: '20 minutes', rest: '0' },
            { name: 'Stretching', sets: 1, reps: '15 minutes', rest: '0' },
          ],
        },
      },
      {
        day: 'Sunday',
        workout: {
          name: 'Rest Day',
          exercises: [
            { name: 'Complete Rest', sets: 0, reps: '0', rest: '0' },
          ],
        },
      },
    ],
  },
];