import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import SocialAccountability from '../components/features/SocialAccountability';

const WorkoutPlanner = () => {
  return (
    <Container maxWidth="xl">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Workout Planner
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Plan your workouts and track your progress
        </Typography>
      </Box>
      
      {/* Social Accountability */}
      <SocialAccountability />
      
      {/* Placeholder for future workout planning features */}
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h5" gutterBottom>
          More workout planning features coming soon!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          We're working on customized workout routines, exercise libraries, and progress tracking.
        </Typography>
      </Box>
    </Container>
  );
};

export default WorkoutPlanner;