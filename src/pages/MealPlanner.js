import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import PersonalizedMealGenerator from '../components/features/PersonalizedMealGenerator';

const MealPlanner = () => {
  return (
    <Container maxWidth="xl">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Meal Planner
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Plan your meals and create shopping lists
        </Typography>
      </Box>
      
      {/* Personalized Meal Generator */}
      <PersonalizedMealGenerator />
    </Container>
  );
};

export default MealPlanner;