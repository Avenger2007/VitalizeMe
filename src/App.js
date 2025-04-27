import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { useAuth } from './context/AuthContext';

// Layout Components
import Layout from './components/layout/Layout';

// Pages
import Dashboard from './pages/Dashboard';
import EnhancedDashboard from './pages/EnhancedDashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import NutritionTracker from './pages/NutritionTracker';
import FitnessTracker from './pages/FitnessTracker';
import MealPlanner from './pages/MealPlanner';
import WorkoutPlanner from './pages/WorkoutPlanner';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  return children;
};

function App() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<EnhancedDashboard />} />
          <Route path="dashboard/basic" element={<Dashboard />} />
          <Route path="nutrition" element={<NutritionTracker />} />
          <Route path="fitness" element={<FitnessTracker />} />
          <Route path="meal-planner" element={<MealPlanner />} />
          <Route path="workout-planner" element={<WorkoutPlanner />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Box>
  );
}

export default App;