import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import BiometricAnalysis from '../components/features/BiometricAnalysis';

const FitnessTracker = () => {
  return (
    <Container maxWidth="xl">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Fitness Tracker
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Track your workouts and monitor your physical activity
        </Typography>
      </Box>
      
      {/* Biometric Analysis */}
      <BiometricAnalysis />
      
      {/* Placeholder for future fitness tracking features */}
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5" gutterBottom>
          More fitness tracking features coming soon!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          We're working on workout logging, exercise libraries, and progress tracking.
        </Typography>
      </Box>
    </Container>
  );
};

export default FitnessTracker;