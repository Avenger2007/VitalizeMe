import React from 'react';
import { 
  Box, 
  Grid, 
  Paper, 
  Typography, 
  Card, 
  CardContent, 
  CardHeader,
  Avatar,
  IconButton,
  Button,
  Divider,
  useTheme,
  LinearProgress
} from '@mui/material';
import { 
  MoreVert as MoreVertIcon,
  TrendingUp as TrendingUpIcon,
  LocalDining as LocalDiningIcon,
  DirectionsRun as DirectionsRunIcon,
  WaterDrop as WaterDropIcon,
  MonitorWeight as MonitorWeightIcon,
  FitnessCenter as FitnessCenterIcon,
  Restaurant as RestaurantIcon
} from '@mui/icons-material';
import { useUserData } from '../context/UserDataContext';
import { useAuth } from '../context/AuthContext';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Helper function to format dates
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

// Helper function to group nutrition data by date
const groupNutritionByDate = (data) => {
  const grouped = data.reduce((acc, item) => {
    const date = item.date.split('T')[0];
    if (!acc[date]) {
      acc[date] = {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        fiber: 0,
      };
    }
    
    acc[date].calories += item.calories;
    acc[date].protein += item.protein;
    acc[date].carbs += item.carbs;
    acc[date].fat += item.fat;
    acc[date].fiber += (item.fiber || 0);
    
    return acc;
  }, {});
  
  return grouped;
};

// Helper function to group fitness data by date
const groupFitnessByDate = (data) => {
  const grouped = data.reduce((acc, item) => {
    const date = item.date.split('T')[0];
    if (!acc[date]) {
      acc[date] = {
        caloriesBurned: 0,
        duration: 0,
        steps: 0,
      };
    }
    
    acc[date].caloriesBurned += item.caloriesBurned;
    acc[date].duration += item.duration;
    acc[date].steps += (item.steps || 0);
    
    return acc;
  }, {});
  
  return grouped;
};

const Dashboard = () => {
  const theme = useTheme();
  const { currentUser } = useAuth();
  const { 
    userProfile, 
    nutritionData, 
    fitnessData, 
    dailyNutritionGoals, 
    fitnessGoals 
  } = useUserData();
  
  // Group data by date
  const groupedNutrition = groupNutritionByDate(nutritionData);
  const groupedFitness = groupFitnessByDate(fitnessData);
  
  // Get last 7 days of data for charts
  const last7Days = [...Array(7)].map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toISOString().split('T')[0];
  });
  
  // Prepare data for nutrition chart
  const nutritionChartData = {
    labels: last7Days.map(date => formatDate(date)),
    datasets: [
      {
        label: 'Calories',
        data: last7Days.map(date => groupedNutrition[date]?.calories || 0),
        borderColor: theme.palette.primary.main,
        backgroundColor: `${theme.palette.primary.main}20`,
        fill: true,
        tension: 0.4,
      },
    ],
  };
  
  // Prepare data for fitness chart
  const fitnessChartData = {
    labels: last7Days.map(date => formatDate(date)),
    datasets: [
      {
        label: 'Calories Burned',
        data: last7Days.map(date => groupedFitness[date]?.caloriesBurned || 0),
        borderColor: theme.palette.secondary.main,
        backgroundColor: `${theme.palette.secondary.main}20`,
        fill: true,
        tension: 0.4,
      },
    ],
  };
  
  // Prepare data for macronutrient chart
  const today = new Date().toISOString().split('T')[0];
  const todayNutrition = groupedNutrition[today] || { protein: 0, carbs: 0, fat: 0 };
  
  const macroChartData = {
    labels: ['Protein', 'Carbs', 'Fat'],
    datasets: [
      {
        data: [todayNutrition.protein, todayNutrition.carbs, todayNutrition.fat],
        backgroundColor: [
          theme.palette.success.main,
          theme.palette.info.main,
          theme.palette.warning.main,
        ],
        borderWidth: 0,
      },
    ],
  };
  
  // Prepare data for weekly activity chart
  const activityChartData = {
    labels: last7Days.map(date => formatDate(date)),
    datasets: [
      {
        label: 'Steps',
        data: last7Days.map(date => groupedFitness[date]?.steps || 0),
        backgroundColor: theme.palette.secondary.main,
        borderRadius: 4,
      },
    ],
  };
  
  // Calculate today's nutrition progress
  const todayCalories = todayNutrition.calories || 0;
  const calorieProgress = Math.min(100, (todayCalories / dailyNutritionGoals.calories) * 100);
  
  const todayProtein = todayNutrition.protein || 0;
  const proteinProgress = Math.min(100, (todayProtein / dailyNutritionGoals.protein) * 100);
  
  const todayCarbs = todayNutrition.carbs || 0;
  const carbsProgress = Math.min(100, (todayCarbs / dailyNutritionGoals.carbs) * 100);
  
  const todayFat = todayNutrition.fat || 0;
  const fatProgress = Math.min(100, (todayFat / dailyNutritionGoals.fat) * 100);
  
  // Calculate today's fitness progress
  const todayFitness = groupedFitness[today] || { steps: 0, caloriesBurned: 0 };
  const stepsProgress = Math.min(100, (todayFitness.steps / fitnessGoals.dailySteps) * 100);
  
  return (
    <Box>
      {/* Welcome Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Welcome back, {currentUser?.name || 'User'}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here's your health and fitness overview for today.
        </Typography>
      </Box>
      
      {/* Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            sx={{ 
              height: '100%',
              transition: 'transform 0.3s, box-shadow 0.3s',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
              },
            }}
          >
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: `${theme.palette.primary.main}20`, color: theme.palette.primary.main }}>
                  <LocalDiningIcon />
                </Avatar>
                <Typography variant="subtitle1" sx={{ ml: 1, fontWeight: 600 }}>
                  Calories
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {todayCalories} <Typography component="span" variant="body2" color="text.secondary">/ {dailyNutritionGoals.calories}</Typography>
              </Typography>
              <LinearProgress 
                variant="determinate" 
                value={calorieProgress} 
                sx={{ 
                  height: 8, 
                  borderRadius: 4,
                  bgcolor: `${theme.palette.primary.main}20`,
                  '& .MuiLinearProgress-bar': {
                    bgcolor: theme.palette.primary.main,
                  }
                }} 
              />
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            sx={{ 
              height: '100%',
              transition: 'transform 0.3s, box-shadow 0.3s',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
              },
            }}
          >
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: `${theme.palette.secondary.main}20`, color: theme.palette.secondary.main }}>
                  <DirectionsRunIcon />
                </Avatar>
                <Typography variant="subtitle1" sx={{ ml: 1, fontWeight: 600 }}>
                  Steps
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {todayFitness.steps} <Typography component="span" variant="body2" color="text.secondary">/ {fitnessGoals.dailySteps}</Typography>
              </Typography>
              <LinearProgress 
                variant="determinate" 
                value={stepsProgress} 
                sx={{ 
                  height: 8, 
                  borderRadius: 4,
                  bgcolor: `${theme.palette.secondary.main}20`,
                  '& .MuiLinearProgress-bar': {
                    bgcolor: theme.palette.secondary.main,
                  }
                }} 
              />
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            sx={{ 
              height: '100%',
              transition: 'transform 0.3s, box-shadow 0.3s',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
              },
            }}
          >
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: `${theme.palette.success.main}20`, color: theme.palette.success.main }}>
                  <WaterDropIcon />
                </Avatar>
                <Typography variant="subtitle1" sx={{ ml: 1, fontWeight: 600 }}>
                  Water
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                1.2L <Typography component="span" variant="body2" color="text.secondary">/ 2.5L</Typography>
              </Typography>
              <LinearProgress 
                variant="determinate" 
                value={48} 
                sx={{ 
                  height: 8, 
                  borderRadius: 4,
                  bgcolor: `${theme.palette.success.main}20`,
                  '& .MuiLinearProgress-bar': {
                    bgcolor: theme.palette.success.main,
                  }
                }} 
              />
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            sx={{ 
              height: '100%',
              transition: 'transform 0.3s, box-shadow 0.3s',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 8px 16px rgba(0,0,0,0.1)',
              },
            }}
          >
            <CardContent sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ bgcolor: `${theme.palette.warning.main}20`, color: theme.palette.warning.main }}>
                  <MonitorWeightIcon />
                </Avatar>
                <Typography variant="subtitle1" sx={{ ml: 1, fontWeight: 600 }}>
                  Weight
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                75 <Typography component="span" variant="body2" color="text.secondary">kg</Typography>
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TrendingUpIcon sx={{ color: theme.palette.success.main, fontSize: 20, mr: 0.5 }} />
                <Typography variant="body2" color="success.main">
                  -0.5 kg this week
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      {/* Charts Section */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Nutrition Chart */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              title="Calorie Intake"
              subheader="Last 7 days"
              action={
                <IconButton aria-label="settings">
                  <MoreVertIcon />
                </IconButton>
              }
            />
            <Divider />
            <CardContent>
              <Box sx={{ height: 300, p: 1 }}>
                <Line 
                  data={nutritionChartData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        display: false,
                      },
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                        grid: {
                          color: theme.palette.divider,
                        },
                      },
                      x: {
                        grid: {
                          display: false,
                        },
                      },
                    },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Fitness Chart */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              title="Calories Burned"
              subheader="Last 7 days"
              action={
                <IconButton aria-label="settings">
                  <MoreVertIcon />
                </IconButton>
              }
            />
            <Divider />
            <CardContent>
              <Box sx={{ height: 300, p: 1 }}>
                <Line 
                  data={fitnessChartData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        display: false,
                      },
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                        grid: {
                          color: theme.palette.divider,
                        },
                      },
                      x: {
                        grid: {
                          display: false,
                        },
                      },
                    },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      {/* Nutrition and Activity Section */}
      <Grid container spacing={3}>
        {/* Macronutrients */}
        <Grid item xs={12} md={6} lg={4}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              title="Today's Macronutrients"
              action={
                <IconButton aria-label="settings">
                  <MoreVertIcon />
                </IconButton>
              }
            />
            <Divider />
            <CardContent>
              <Box sx={{ height: 220, display: 'flex', justifyContent: 'center', mb: 2 }}>
                <Doughnut 
                  data={macroChartData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '70%',
                    plugins: {
                      legend: {
                        position: 'bottom',
                      },
                    },
                  }}
                />
              </Box>
              
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">Protein</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: theme.palette.success.main }}>
                      {todayProtein}g
                    </Typography>
                    <LinearProgress 
                      variant="determinate" 
                      value={proteinProgress} 
                      sx={{ 
                        height: 4, 
                        borderRadius: 2,
                        bgcolor: `${theme.palette.success.main}20`,
                        '& .MuiLinearProgress-bar': {
                          bgcolor: theme.palette.success.main,
                        }
                      }} 
                    />
                  </Box>
                </Grid>
                
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">Carbs</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: theme.palette.info.main }}>
                      {todayCarbs}g
                    </Typography>
                    <LinearProgress 
                      variant="determinate" 
                      value={carbsProgress} 
                      sx={{ 
                        height: 4, 
                        borderRadius: 2,
                        bgcolor: `${theme.palette.info.main}20`,
                        '& .MuiLinearProgress-bar': {
                          bgcolor: theme.palette.info.main,
                        }
                      }} 
                    />
                  </Box>
                </Grid>
                
                <Grid item xs={4}>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">Fat</Typography>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: theme.palette.warning.main }}>
                      {todayFat}g
                    </Typography>
                    <LinearProgress 
                      variant="determinate" 
                      value={fatProgress} 
                      sx={{ 
                        height: 4, 
                        borderRadius: 2,
                        bgcolor: `${theme.palette.warning.main}20`,
                        '& .MuiLinearProgress-bar': {
                          bgcolor: theme.palette.warning.main,
                        }
                      }} 
                    />
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Weekly Activity */}
        <Grid item xs={12} md={6} lg={4}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              title="Weekly Activity"
              subheader="Steps per day"
              action={
                <IconButton aria-label="settings">
                  <MoreVertIcon />
                </IconButton>
              }
            />
            <Divider />
            <CardContent>
              <Box sx={{ height: 300, p: 1 }}>
                <Bar 
                  data={activityChartData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        display: false,
                      },
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                        grid: {
                          color: theme.palette.divider,
                        },
                      },
                      x: {
                        grid: {
                          display: false,
                        },
                      },
                    },
                  }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Quick Actions */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: '100%' }}>
            <CardHeader
              title="Quick Actions"
              subheader="Track your progress"
            />
            <Divider />
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Button
                    variant="outlined"
                    color="primary"
                    fullWidth
                    startIcon={<RestaurantIcon />}
                    sx={{ 
                      py: 1.5,
                      borderWidth: 2,
                      '&:hover': {
                        borderWidth: 2,
                      }
                    }}
                  >
                    Log Meal
                  </Button>
                </Grid>
                
                <Grid item xs={6}>
                  <Button
                    variant="outlined"
                    color="secondary"
                    fullWidth
                    startIcon={<DirectionsRunIcon />}
                    sx={{ 
                      py: 1.5,
                      borderWidth: 2,
                      '&:hover': {
                        borderWidth: 2,
                      }
                    }}
                  >
                    Log Activity
                  </Button>
                </Grid>
                
                <Grid item xs={6}>
                  <Button
                    variant="outlined"
                    color="success"
                    fullWidth
                    startIcon={<WaterDropIcon />}
                    sx={{ 
                      py: 1.5,
                      borderWidth: 2,
                      '&:hover': {
                        borderWidth: 2,
                      }
                    }}
                  >
                    Log Water
                  </Button>
                </Grid>
                
                <Grid item xs={6}>
                  <Button
                    variant="outlined"
                    color="warning"
                    fullWidth
                    startIcon={<MonitorWeightIcon />}
                    sx={{ 
                      py: 1.5,
                      borderWidth: 2,
                      '&:hover': {
                        borderWidth: 2,
                      }
                    }}
                  >
                    Log Weight
                  </Button>
                </Grid>
              </Grid>
              
              <Box sx={{ mt: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                  Recommended for You
                </Typography>
                
                <Card variant="outlined" sx={{ mb: 2, bgcolor: `${theme.palette.primary.main}10` }}>
                  <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar sx={{ bgcolor: theme.palette.primary.main, mr: 2 }}>
                        <RestaurantIcon />
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2">
                          High-Protein Meal Plan
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Customized for your fitness goals
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
                
                <Card variant="outlined" sx={{ bgcolor: `${theme.palette.secondary.main}10` }}>
                  <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar sx={{ bgcolor: theme.palette.secondary.main, mr: 2 }}>
                        <FitnessCenterIcon />
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2">
                          30-Day Strength Challenge
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Build muscle and improve fitness
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;