import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

// Sample data for demonstration
import { 
  sampleNutritionData, 
  sampleFitnessData, 
  sampleUserProfile 
} from '../utils/sampleData';

const UserDataContext = createContext();

export const useUserData = () => useContext(UserDataContext);

export const UserDataProvider = ({ children }) => {
  const { currentUser, isAuthenticated } = useAuth();
  
  // User profile state
  const [userProfile, setUserProfile] = useState(null);
  
  // Nutrition tracking state
  const [nutritionData, setNutritionData] = useState([]);
  const [dailyNutritionGoals, setDailyNutritionGoals] = useState({
    calories: 2000,
    protein: 150,
    carbs: 200,
    fat: 65,
    fiber: 30,
    water: 2500, // ml
  });
  
  // Fitness tracking state
  const [fitnessData, setFitnessData] = useState([]);
  const [fitnessGoals, setFitnessGoals] = useState({
    dailySteps: 10000,
    weeklyWorkouts: 5,
    weeklyActiveMinutes: 150,
  });
  
  // Meal plans state
  const [mealPlans, setMealPlans] = useState([]);
  
  // Workout plans state
  const [workoutPlans, setWorkoutPlans] = useState([]);

  // Load user data when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      // In a real app, these would be API calls
      // For demo purposes, we'll use sample data
      
      // Load user profile
      setUserProfile(sampleUserProfile);
      
      // Load nutrition data
      setNutritionData(sampleNutritionData);
      
      // Load fitness data
      setFitnessData(sampleFitnessData);
      
      // Load meal plans (empty for now)
      setMealPlans([]);
      
      // Load workout plans (empty for now)
      setWorkoutPlans([]);
    }
  }, [isAuthenticated]);

  // Add a food entry to nutrition tracking
  const addFoodEntry = (entry) => {
    const newEntry = {
      ...entry,
      id: Date.now().toString(),
      date: entry.date || new Date().toISOString(),
    };
    setNutritionData(prev => [...prev, newEntry]);
  };

  // Add a fitness activity
  const addFitnessActivity = (activity) => {
    const newActivity = {
      ...activity,
      id: Date.now().toString(),
      date: activity.date || new Date().toISOString(),
    };
    setFitnessData(prev => [...prev, newActivity]);
  };

  // Update user profile
  const updateUserProfile = (updatedProfile) => {
    setUserProfile(prev => ({
      ...prev,
      ...updatedProfile,
    }));
  };

  // Update nutrition goals
  const updateNutritionGoals = (goals) => {
    setDailyNutritionGoals(prev => ({
      ...prev,
      ...goals,
    }));
  };

  // Update fitness goals
  const updateFitnessGoals = (goals) => {
    setFitnessGoals(prev => ({
      ...prev,
      ...goals,
    }));
  };

  // Add a meal plan
  const addMealPlan = (plan) => {
    const newPlan = {
      ...plan,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setMealPlans(prev => [...prev, newPlan]);
  };

  // Add a workout plan
  const addWorkoutPlan = (plan) => {
    const newPlan = {
      ...plan,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setWorkoutPlans(prev => [...prev, newPlan]);
  };

  const value = {
    userProfile,
    nutritionData,
    dailyNutritionGoals,
    fitnessData,
    fitnessGoals,
    mealPlans,
    workoutPlans,
    addFoodEntry,
    addFitnessActivity,
    updateUserProfile,
    updateNutritionGoals,
    updateFitnessGoals,
    addMealPlan,
    addWorkoutPlan,
  };

  return (
    <UserDataContext.Provider value={value}>
      {children}
    </UserDataContext.Provider>
  );
};