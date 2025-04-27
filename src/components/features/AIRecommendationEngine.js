import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  Avatar, 
  Button, 
  Chip,
  CircularProgress,
  Divider,
  IconButton,
  Tooltip,
  useTheme,
  Collapse,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  alpha
} from '@mui/material';
import { 
  Psychology as PsychologyIcon,
  Lightbulb as LightbulbIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  CheckCircle as CheckCircleIcon,
  Info as InfoIcon,
  FitnessCenter as FitnessCenterIcon,
  Restaurant as RestaurantIcon,
  Bedtime as BedtimeIcon,
  WaterDrop as WaterDropIcon,
  DirectionsRun as DirectionsRunIcon
} from '@mui/icons-material';
import { useUserData } from '../../context/UserDataContext';

// This component simulates an AI recommendation engine that analyzes user data
// and provides personalized recommendations for nutrition, fitness, and lifestyle

const AIRecommendationEngine = () => {
  const theme = useTheme();
  const { userProfile, nutritionData, fitnessData, dailyNutritionGoals, fitnessGoals } = useUserData();
  
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState([]);
  const [insightScore, setInsightScore] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Simulate AI analysis and recommendation generation
  useEffect(() => {
    const generateRecommendations = () => {
      setLoading(true);
      
      // Simulate API delay
      setTimeout(() => {
        // Generate personalized recommendations based on user data
        const newRecommendations = [
          {
            id: 1,
            category: 'nutrition',
            title: 'Increase protein intake',
            description: 'Based on your activity level and muscle-building goals, we recommend increasing your daily protein intake by 20g.',
            impact: 'high',
            reasoning: 'Your current protein intake is below optimal levels for muscle recovery and growth given your workout intensity.',
            actionable: true,
            action: 'Add a protein-rich snack like Greek yogurt with nuts or a protein shake after workouts.'
          },
          {
            id: 2,
            category: 'fitness',
            title: 'Add HIIT training',
            description: 'Incorporate 2 High-Intensity Interval Training sessions per week to boost metabolism and cardiovascular health.',
            impact: 'medium',
            reasoning: 'Your current cardio routine is steady-state, which is good for endurance but adding HIIT can improve fat burning and VO2 max.',
            actionable: true,
            action: 'Try 20-minute sessions with 30 seconds of maximum effort followed by 90 seconds of recovery.'
          },
          {
            id: 3,
            category: 'sleep',
            title: 'Optimize sleep schedule',
            description: 'Your sleep pattern shows inconsistency. Aim for 7-8 hours of sleep at consistent times.',
            impact: 'high',
            reasoning: 'Sleep quality directly impacts recovery, hormone balance, and cognitive function. Your current pattern shows variability.',
            actionable: true,
            action: 'Set a consistent bedtime between 10-11 PM and wake time between 6-7 AM.'
          },
          {
            id: 4,
            category: 'hydration',
            title: 'Increase water intake',
            description: "You're consistently below optimal hydration levels, especially on workout days.",
            impact: 'medium',
            reasoning: 'Proper hydration improves performance, recovery, and metabolic function. Your current intake is approximately 30% below recommended.',
            actionable: true,
            action: 'Add 750ml of water, particularly around workout times.'
          },
          {
            id: 5,
            category: 'nutrition',
            title: 'Balance macronutrients',
            description: 'Your carbohydrate intake is disproportionately high compared to fats and proteins.',
            impact: 'medium',
            reasoning: 'While carbs provide energy, your current ratio may not support your body composition goals optimally.',
            actionable: true,
            action: 'Replace some processed carbs with healthy fats like avocados, nuts, and olive oil.'
          },
          {
            id: 6,
            category: 'recovery',
            title: 'Implement active recovery',
            description: 'Your training pattern shows consecutive high-intensity days without adequate recovery.',
            impact: 'high',
            reasoning: 'Without proper recovery, performance decreases and injury risk increases. Your data shows potential overtraining patterns.',
            actionable: true,
            action: 'Add dedicated active recovery days with light activities like walking, swimming, or yoga.'
          },
          {
            id: 7,
            category: 'fitness',
            title: 'Incorporate mobility work',
            description: 'Your workout data suggests limited focus on mobility and flexibility.',
            impact: 'medium',
            reasoning: 'Improved mobility enhances performance, reduces injury risk, and improves overall movement quality.',
            actionable: true,
            action: 'Add 10-15 minutes of dynamic mobility work before workouts and static stretching afterward.'
          }
        ];
        
        // Calculate an insight score based on the quality and quantity of recommendations
        const score = Math.floor(75 + Math.random() * 15);
        
        setRecommendations(newRecommendations);
        setInsightScore(score);
        setLoading(false);
      }, 1500);
    };
    
    generateRecommendations();
  }, [userProfile, nutritionData, fitnessData]);
  
  const handleExpandClick = () => {
    setExpanded(!expanded);
  };
  
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };
  
  const filteredRecommendations = selectedCategory === 'all' 
    ? recommendations 
    : recommendations.filter(rec => rec.category === selectedCategory);
  
  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high':
        return theme.palette.success.main;
      case 'medium':
        return theme.palette.info.main;
      case 'low':
        return theme.palette.warning.main;
      default:
        return theme.palette.text.secondary;
    }
  };
  
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'nutrition':
        return <RestaurantIcon />;
      case 'fitness':
        return <FitnessCenterIcon />;
      case 'sleep':
        return <BedtimeIcon />;
      case 'hydration':
        return <WaterDropIcon />;
      case 'recovery':
        return <DirectionsRunIcon />;
      default:
        return <InfoIcon />;
    }
  };

  return (
    <Card 
      sx={{ 
        position: 'relative',
        overflow: 'visible',
        mb: 4,
        borderRadius: 2,
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.paper} 60%, ${alpha(theme.palette.primary.light, 0.15)} 100%)`,
      }}
    >
      {/* AI Insight Badge */}
      <Box 
        sx={{ 
          position: 'absolute', 
          top: -15, 
          right: 20, 
          bgcolor: theme.palette.background.paper,
          borderRadius: '20px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          px: 2,
          py: 0.5,
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}
      >
        <PsychologyIcon sx={{ color: theme.palette.primary.main }} />
        <Typography variant="subtitle2" fontWeight={600}>
          AI Insight Score: {insightScore}
        </Typography>
      </Box>
      
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar 
            sx={{ 
              bgcolor: `${theme.palette.primary.main}20`, 
              color: theme.palette.primary.main,
              width: 48,
              height: 48,
              mr: 2
            }}
          >
            <LightbulbIcon fontSize="large" />
          </Avatar>
          <Box>
            <Typography variant="h5" fontWeight={600}>
              Personalized Recommendations
            </Typography>
            <Typography variant="body2" color="text.secondary">
              AI-powered insights based on your unique health data
            </Typography>
          </Box>
        </Box>
        
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            {/* Category filters */}
            <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
              <Chip 
                label="All Insights" 
                onClick={() => handleCategorySelect('all')}
                color={selectedCategory === 'all' ? 'primary' : 'default'}
                variant={selectedCategory === 'all' ? 'filled' : 'outlined'}
              />
              <Chip 
                label="Nutrition" 
                icon={<RestaurantIcon />}
                onClick={() => handleCategorySelect('nutrition')}
                color={selectedCategory === 'nutrition' ? 'primary' : 'default'}
                variant={selectedCategory === 'nutrition' ? 'filled' : 'outlined'}
              />
              <Chip 
                label="Fitness" 
                icon={<FitnessCenterIcon />}
                onClick={() => handleCategorySelect('fitness')}
                color={selectedCategory === 'fitness' ? 'primary' : 'default'}
                variant={selectedCategory === 'fitness' ? 'filled' : 'outlined'}
              />
              <Chip 
                label="Sleep" 
                icon={<BedtimeIcon />}
                onClick={() => handleCategorySelect('sleep')}
                color={selectedCategory === 'sleep' ? 'primary' : 'default'}
                variant={selectedCategory === 'sleep' ? 'filled' : 'outlined'}
              />
              <Chip 
                label="Hydration" 
                icon={<WaterDropIcon />}
                onClick={() => handleCategorySelect('hydration')}
                color={selectedCategory === 'hydration' ? 'primary' : 'default'}
                variant={selectedCategory === 'hydration' ? 'filled' : 'outlined'}
              />
              <Chip 
                label="Recovery" 
                icon={<DirectionsRunIcon />}
                onClick={() => handleCategorySelect('recovery')}
                color={selectedCategory === 'recovery' ? 'primary' : 'default'}
                variant={selectedCategory === 'recovery' ? 'filled' : 'outlined'}
              />
            </Box>
            
            {/* Top 3 recommendations preview */}
            <List sx={{ mb: 2 }}>
              {filteredRecommendations.slice(0, expanded ? filteredRecommendations.length : 3).map((recommendation) => (
                <React.Fragment key={recommendation.id}>
                  <ListItem 
                    alignItems="flex-start"
                    sx={{ 
                      px: 2, 
                      py: 1.5,
                      borderRadius: 2,
                      mb: 1,
                      bgcolor: `${theme.palette.background.paper}`,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                      '&:hover': {
                        bgcolor: `${theme.palette.primary.light}10`,
                      }
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 42 }}>
                      {getCategoryIcon(recommendation.category)}
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="subtitle1" fontWeight={600}>
                            {recommendation.title}
                          </Typography>
                          <Chip 
                            label={recommendation.impact.toUpperCase()} 
                            size="small"
                            sx={{ 
                              height: 20, 
                              fontSize: '0.7rem',
                              color: getImpactColor(recommendation.impact),
                              bgcolor: `${getImpactColor(recommendation.impact)}15`,
                            }}
                          />
                        </Box>
                      }
                      secondary={
                        <Box sx={{ mt: 1 }}>
                          <Typography variant="body2" color="text.primary" paragraph>
                            {recommendation.description}
                          </Typography>
                          
                          <Typography variant="body2" color="text.secondary" sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <InfoIcon fontSize="small" />
                            <span>Why this matters:</span> {recommendation.reasoning}
                          </Typography>
                          
                          {recommendation.actionable && (
                            <Typography variant="body2" color="primary" sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              <CheckCircleIcon fontSize="small" />
                              <span>Action step:</span> {recommendation.action}
                            </Typography>
                          )}
                        </Box>
                      }
                    />
                  </ListItem>
                </React.Fragment>
              ))}
            </List>
            
            {/* Expand/collapse button */}
            {filteredRecommendations.length > 3 && (
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Button
                  onClick={handleExpandClick}
                  endIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                  sx={{ textTransform: 'none' }}
                >
                  {expanded ? 'Show Less' : `Show ${filteredRecommendations.length - 3} More Recommendations`}
                </Button>
              </Box>
            )}
            
            {/* Refresh button */}
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <Button 
                variant="outlined" 
                color="primary"
                onClick={() => {
                  setLoading(true);
                  setTimeout(() => setLoading(false), 1500);
                }}
                sx={{ borderRadius: 4, px: 3 }}
              >
                Refresh Recommendations
              </Button>
            </Box>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default AIRecommendationEngine;