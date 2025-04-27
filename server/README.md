# VitalizeMe Backend API

This is the backend API for the VitalizeMe fitness and nutrition tracking application.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=5000
   NODE_ENV=development
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   JWT_EXPIRE=30d
   ```

3. Start the server:
   ```
   npm run dev
   ```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### User Management

- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/change-password` - Change user password

### Nutrition Tracking

- `GET /api/nutrition` - Get all nutrition entries
- `GET /api/nutrition/:id` - Get a single nutrition entry
- `POST /api/nutrition` - Create a new nutrition entry
- `PUT /api/nutrition/:id` - Update a nutrition entry
- `DELETE /api/nutrition/:id` - Delete a nutrition entry
- `GET /api/nutrition/summary` - Get nutrition summary

### Fitness Tracking

- `GET /api/fitness` - Get all workout entries
- `GET /api/fitness/:id` - Get a single workout entry
- `POST /api/fitness` - Create a new workout entry
- `PUT /api/fitness/:id` - Update a workout entry
- `DELETE /api/fitness/:id` - Delete a workout entry
- `GET /api/fitness/summary` - Get workout summary

## Models

### User

- name
- email
- password
- age
- gender
- height
- weight
- fitnessGoal
- activityLevel
- dietaryPreferences

### NutritionEntry

- user
- date
- mealType
- foodItems
- totalCalories
- totalProtein
- totalCarbs
- totalFat
- notes

### WorkoutEntry

- user
- date
- workoutType
- duration
- caloriesBurned
- exercises
- intensity
- notes
- feelingRating