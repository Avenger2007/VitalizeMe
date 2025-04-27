import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import PersonalizedMealGenerator from '../components/features/PersonalizedMealGenerator';

const NutritionTracker = () => {
  return (
    <Container maxWidth="xl">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Nutrition Tracker
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Track your meals and monitor your nutritional intake
        </Typography>
      </Box>
      
      {/* Personalized Meal Generator */}
      <PersonalizedMealGenerator />
      
      {/* Placeholder for future nutrition tracking features */}
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5" gutterBottom>
          More nutrition tracking features coming soon!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          We're working on comprehensive meal logging, nutrition analysis, and more.
        </Typography>
      </Box>
    </Container>
  );
};

export default NutritionTracker;