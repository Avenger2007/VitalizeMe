import React from 'react';
import { Box, Typography, Container, Grid, Button } from '@mui/material';
import Dashboard from './Dashboard'; // Import the original Dashboard
import AIRecommendationEngine from '../components/features/AIRecommendationEngine';
import BiometricAnalysis from '../components/features/BiometricAnalysis';
import SocialAccountability from '../components/features/SocialAccountability';
import PersonalizedMealGenerator from '../components/features/PersonalizedMealGenerator';

// This enhanced dashboard integrates all the unique features we've created

const EnhancedDashboard = () => {
  return (
    <Container maxWidth="xl">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Your Health & Fitness Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Personalized insights and recommendations to help you reach your goals
        </Typography>
      </Box>
      
      {/* Original Dashboard Components */}
      <Dashboard />
      
      {/* AI Recommendation Engine */}
      <AIRecommendationEngine />
      
      {/* Biometric Analysis */}
      <BiometricAnalysis />
      
      {/* Social Accountability */}
      <SocialAccountability />
      
      {/* Personalized Meal Generator */}
      <PersonalizedMealGenerator />
    </Container>
  );
};

export default EnhancedDashboard;