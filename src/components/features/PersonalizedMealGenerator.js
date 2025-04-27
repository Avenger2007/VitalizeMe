import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  Grid,
  Paper,
  Chip,
  Avatar,
  IconButton,
  Divider,
  TextField,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  FormGroup,
  CircularProgress,
  Tooltip,
  useTheme,
  alpha,
  List
} from '@mui/material';
import { 
  Restaurant as RestaurantIcon,
  LocalDining as LocalDiningIcon,
  Refresh as RefreshIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  ShoppingCart as ShoppingCartIcon,
  Print as PrintIcon,
  Share as ShareIcon,
  Info as InfoIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Tune as TuneIcon,
  Bolt as BoltIcon,
  EggAlt as EggIcon,
  Grass as GrassIcon,
  NoFood as NoFoodIcon,
  Spa as SpaIcon
} from '@mui/icons-material';
import { useUserData } from '../../context/UserDataContext';

// This component generates personalized meal plans based on user preferences, goals, and nutritional needs
// It includes AI-powered meal suggestions and a shopping list generator

const PersonalizedMealGenerator = () => {
  const theme = useTheme();
  const { userProfile, dailyNutritionGoals } = useUserData();
  
  const [loading, setLoading] = useState(false);
  const [generatingMeal, setGeneratingMeal] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [mealType, setMealType] = useState('all');
  const [currentMeal, setCurrentMeal] = useState(null);
  const [savedMeals, setSavedMeals] = useState([]);
  const [shoppingList, setShoppingList] = useState([]);
  
  // Meal preferences
  const [preferences, setPreferences] = useState({
    calories: [400, 800],
    protein: [30, 50],
    carbs: [30, 100],
    fat: [10, 30],
    preparationTime: 30,
    mealTypes: {
      breakfast: true,
      lunch: true,
      dinner: true,
      snack: true
    },
    dietaryRestrictions: {
      vegetarian: false,
      vegan: false,
      glutenFree: false,
      dairyFree: false,
      nutFree: false,
      lowCarb: false
    },
    excludedIngredients: []
  });
  
  // Sample meal data
  const mealOptions = [
    {
      id: 1,
      name: 'Protein-Packed Greek Yogurt Bowl',
      type: 'breakfast',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777',
      prepTime: 10,
      calories: 420,
      protein: 32,
      carbs: 45,
      fat: 12,
      fiber: 8,
      ingredients: [
        { name: 'Greek yogurt', amount: '1 cup', calories: 150, protein: 25 },
        { name: 'Mixed berries', amount: '1/2 cup', calories: 40, protein: 0.5 },
        { name: 'Granola', amount: '1/4 cup', calories: 120, protein: 3 },
        { name: 'Honey', amount: '1 tbsp', calories: 60, protein: 0 },
        { name: 'Chia seeds', amount: '1 tbsp', calories: 50, protein: 3.5 }
      ],
      instructions: [
        'Add Greek yogurt to a bowl',
        'Top with mixed berries, granola, and chia seeds',
        'Drizzle with honey',
        'Mix and enjoy'
      ],
      tags: ['high-protein', 'quick', 'vegetarian'],
      nutritionScore: 92
    },
    {
      id: 2,
      name: 'Grilled Chicken & Quinoa Bowl',
      type: 'lunch',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
      prepTime: 25,
      calories: 550,
      protein: 45,
      carbs: 50,
      fat: 15,
      fiber: 10,
      ingredients: [
        { name: 'Chicken breast', amount: '6 oz', calories: 180, protein: 36 },
        { name: 'Quinoa', amount: '3/4 cup cooked', calories: 160, protein: 6 },
        { name: 'Mixed vegetables', amount: '1 cup', calories: 80, protein: 2 },
        { name: 'Olive oil', amount: '1 tbsp', calories: 120, protein: 0 },
        { name: 'Lemon juice', amount: '1 tbsp', calories: 5, protein: 0 },
        { name: 'Herbs and spices', amount: 'to taste', calories: 5, protein: 0 }
      ],
      instructions: [
        'Season chicken breast with herbs and spices',
        'Grill chicken until fully cooked (165°F internal temperature)',
        'Cook quinoa according to package instructions',
        'Sauté mixed vegetables in olive oil',
        'Combine all ingredients in a bowl',
        'Drizzle with lemon juice and additional olive oil if desired'
      ],
      tags: ['high-protein', 'meal-prep-friendly', 'gluten-free'],
      nutritionScore: 95
    },
    {
      id: 3,
      name: 'Salmon with Roasted Vegetables',
      type: 'dinner',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288',
      prepTime: 35,
      calories: 620,
      protein: 42,
      carbs: 35,
      fat: 28,
      fiber: 12,
      ingredients: [
        { name: 'Salmon fillet', amount: '6 oz', calories: 240, protein: 36 },
        { name: 'Sweet potato', amount: '1 medium', calories: 120, protein: 2 },
        { name: 'Broccoli', amount: '1 cup', calories: 55, protein: 3.7 },
        { name: 'Bell pepper', amount: '1/2', calories: 25, protein: 1 },
        { name: 'Olive oil', amount: '2 tbsp', calories: 240, protein: 0 },
        { name: 'Garlic', amount: '2 cloves', calories: 10, protein: 0.5 },
        { name: 'Lemon', amount: '1/2', calories: 10, protein: 0.5 },
        { name: 'Herbs and spices', amount: 'to taste', calories: 5, protein: 0 }
      ],
      instructions: [
        'Preheat oven to 400°F (200°C)',
        'Cut vegetables into bite-sized pieces',
        'Toss vegetables with 1 tbsp olive oil, garlic, and spices',
        'Spread on baking sheet and roast for 20 minutes',
        'Season salmon with salt, pepper, and herbs',
        'Heat remaining olive oil in a pan over medium-high heat',
        'Cook salmon skin-side down for 4-5 minutes',
        'Flip and cook for another 3-4 minutes until done',
        'Serve salmon over roasted vegetables with lemon wedges'
      ],
      tags: ['high-protein', 'omega-3', 'gluten-free'],
      nutritionScore: 98
    },
    {
      id: 4,
      name: 'Protein Energy Balls',
      type: 'snack',
      image: 'https://images.unsplash.com/photo-1604497181015-76590d828b75',
      prepTime: 15,
      calories: 220,
      protein: 12,
      carbs: 22,
      fat: 10,
      fiber: 5,
      ingredients: [
        { name: 'Rolled oats', amount: '1 cup', calories: 300, protein: 10 },
        { name: 'Protein powder', amount: '1/4 cup', calories: 100, protein: 20 },
        { name: 'Peanut butter', amount: '1/2 cup', calories: 380, protein: 16 },
        { name: 'Honey', amount: '1/4 cup', calories: 240, protein: 0 },
        { name: 'Dark chocolate chips', amount: '1/4 cup', calories: 200, protein: 2 },
        { name: 'Chia seeds', amount: '2 tbsp', calories: 100, protein: 7 },
        { name: 'Vanilla extract', amount: '1 tsp', calories: 10, protein: 0 }
      ],
      instructions: [
        'Mix all ingredients in a large bowl',
        'Refrigerate for 30 minutes',
        'Roll into 1-inch balls',
        'Store in an airtight container in the refrigerator for up to a week'
      ],
      tags: ['high-protein', 'no-bake', 'meal-prep-friendly'],
      nutritionScore: 88
    }
  ];
  
  // Generate a meal based on preferences
  const generateMeal = () => {
    setGeneratingMeal(true);
    
    // Simulate API delay
    setTimeout(() => {
      // Filter meals based on type if specified
      let eligibleMeals = mealOptions;
      if (mealType !== 'all') {
        eligibleMeals = mealOptions.filter(meal => meal.type === mealType);
      }
      
      // Filter based on dietary restrictions
      if (preferences.dietaryRestrictions.vegetarian) {
        eligibleMeals = eligibleMeals.filter(meal => 
          !meal.ingredients.some(ing => 
            ing.name.toLowerCase().includes('chicken') || 
            ing.name.toLowerCase().includes('beef') || 
            ing.name.toLowerCase().includes('pork') || 
            ing.name.toLowerCase().includes('fish') || 
            ing.name.toLowerCase().includes('salmon')
          )
        );
      }
      
      // Select a random meal from eligible options
      const randomIndex = Math.floor(Math.random() * eligibleMeals.length);
      const selectedMeal = eligibleMeals[randomIndex];
      
      setCurrentMeal(selectedMeal);
      setGeneratingMeal(false);
    }, 1500);
  };
  
  // Save current meal
  const saveMeal = () => {
    if (currentMeal) {
      setSavedMeals([...savedMeals, currentMeal]);
      
      // Add ingredients to shopping list
      const newIngredients = currentMeal.ingredients.map(ing => ({
        ...ing,
        checked: false
      }));
      
      setShoppingList([...shoppingList, ...newIngredients]);
    }
  };
  
  // Handle preference changes
  const handlePreferenceChange = (category, value) => {
    setPreferences({
      ...preferences,
      [category]: value
    });
  };
  
  // Handle dietary restriction changes
  const handleDietaryRestrictionChange = (event) => {
    setPreferences({
      ...preferences,
      dietaryRestrictions: {
        ...preferences.dietaryRestrictions,
        [event.target.name]: event.target.checked
      }
    });
  };
  
  // Handle meal type changes
  const handleMealTypeChange = (event) => {
    setMealType(event.target.value);
  };
  
  // Handle shopping list item toggle
  const handleShoppingItemToggle = (index) => {
    const updatedList = [...shoppingList];
    updatedList[index].checked = !updatedList[index].checked;
    setShoppingList(updatedList);
  };
  
  // Get dietary restriction icon
  const getDietaryIcon = (restriction) => {
    switch (restriction) {
      case 'vegetarian':
        return <SpaIcon />;
      case 'vegan':
        return <GrassIcon />;
      case 'glutenFree':
        return <NoFoodIcon />;
      case 'dairyFree':
        return <NoFoodIcon />;
      case 'nutFree':
        return <NoFoodIcon />;
      case 'lowCarb':
        return <BoltIcon />;
      default:
        return <InfoIcon />;
    }
  };
  
  // Generate meal on component mount
  useEffect(() => {
    generateMeal();
  }, []);

  return (
    <Card 
      sx={{ 
        mb: 4,
        borderRadius: 2,
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      }}
    >
      <Box 
        sx={{ 
          p: 3, 
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.success.main} 100%)`,
          color: 'white',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: 'space-between',
          gap: 2
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar 
            sx={{ 
              bgcolor: 'white', 
              color: theme.palette.primary.main,
              width: 48,
              height: 48,
              mr: 2
            }}
          >
            <RestaurantIcon fontSize="large" />
          </Avatar>
          <Box>
            <Typography variant="h5" fontWeight={700}>
              Personalized Meal Generator
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5, opacity: 0.9 }}>
              AI-powered meal suggestions tailored to your nutrition goals
            </Typography>
          </Box>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl 
            variant="outlined" 
            size="small"
            sx={{ 
              minWidth: 120,
              '& .MuiOutlinedInput-root': {
                color: 'white',
                '& fieldset': {
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                },
                '&:hover fieldset': {
                  borderColor: 'white',
                },
                '&.Mui-focused fieldset': {
                  borderColor: 'white',
                },
              },
              '& .MuiInputLabel-root': {
                color: 'rgba(255, 255, 255, 0.7)',
              },
              '& .MuiSelect-icon': {
                color: 'white',
              }
            }}
          >
            <InputLabel id="meal-type-label">Meal Type</InputLabel>
            <Select
              labelId="meal-type-label"
              id="meal-type"
              value={mealType}
              label="Meal Type"
              onChange={handleMealTypeChange}
            >
              <MenuItem value="all">All Meals</MenuItem>
              <MenuItem value="breakfast">Breakfast</MenuItem>
              <MenuItem value="lunch">Lunch</MenuItem>
              <MenuItem value="dinner">Dinner</MenuItem>
              <MenuItem value="snack">Snack</MenuItem>
            </Select>
          </FormControl>
          
          <Button 
            variant="contained" 
            color="secondary"
            onClick={() => setShowPreferences(!showPreferences)}
            startIcon={<TuneIcon />}
            sx={{ 
              bgcolor: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              '&:hover': {
                bgcolor: 'rgba(255, 255, 255, 0.3)',
              }
            }}
          >
            Preferences
          </Button>
        </Box>
      </Box>
      
      {/* Preferences Panel */}
      {showPreferences && (
        <Box sx={{ p: 3, borderBottom: `1px solid ${theme.palette.divider}` }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Meal Preferences
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" gutterBottom>
                Calorie Range: {preferences.calories[0]} - {preferences.calories[1]} kcal
              </Typography>
              <Slider
                value={preferences.calories}
                onChange={(e, newValue) => handlePreferenceChange('calories', newValue)}
                valueLabelDisplay="auto"
                min={200}
                max={1200}
                step={50}
              />
              
              <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                Protein Range: {preferences.protein[0]} - {preferences.protein[1]}g
              </Typography>
              <Slider
                value={preferences.protein}
                onChange={(e, newValue) => handlePreferenceChange('protein', newValue)}
                valueLabelDisplay="auto"
                min={10}
                max={100}
                step={5}
              />
              
              <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                Max Preparation Time: {preferences.preparationTime} minutes
              </Typography>
              <Slider
                value={preferences.preparationTime}
                onChange={(e, newValue) => handlePreferenceChange('preparationTime', newValue)}
                valueLabelDisplay="auto"
                min={5}
                max={60}
                step={5}
              />
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" gutterBottom>
                Dietary Restrictions
              </Typography>
              <FormGroup>
                <Grid container spacing={1}>
                  {Object.keys(preferences.dietaryRestrictions).map((restriction) => (
                    <Grid item xs={6} key={restriction}>
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={preferences.dietaryRestrictions[restriction]}
                            onChange={handleDietaryRestrictionChange}
                            name={restriction}
                            size="small"
                          />
                        }
                        label={
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            {getDietaryIcon(restriction)}
                            <Typography variant="body2" sx={{ ml: 0.5 }}>
                              {restriction.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                            </Typography>
                          </Box>
                        }
                      />
                    </Grid>
                  ))}
                </Grid>
              </FormGroup>
              
              <Typography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
                Excluded Ingredients
              </Typography>
              <TextField
                fullWidth
                size="small"
                placeholder="Add ingredients to exclude (comma separated)"
                variant="outlined"
                value={preferences.excludedIngredients.join(', ')}
                onChange={(e) => handlePreferenceChange('excludedIngredients', e.target.value.split(',').map(item => item.trim()))}
              />
            </Grid>
          </Grid>
          
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button 
              variant="outlined" 
              onClick={() => setShowPreferences(false)}
              sx={{ mr: 1 }}
            >
              Cancel
            </Button>
            <Button 
              variant="contained" 
              color="primary"
              onClick={() => {
                setShowPreferences(false);
                generateMeal();
              }}
            >
              Apply & Generate
            </Button>
          </Box>
        </Box>
      )}
      
      <CardContent sx={{ p: 0 }}>
        <Grid container>
          {/* Meal Display */}
          <Grid item xs={12} md={8} sx={{ p: 3 }}>
            {generatingMeal ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 8 }}>
                <CircularProgress sx={{ mb: 2 }} />
                <Typography variant="h6">
                  Generating your personalized meal...
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Analyzing your preferences and nutritional needs
                </Typography>
              </Box>
            ) : currentMeal ? (
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box>
                    <Typography variant="h5" fontWeight={700}>
                      {currentMeal.name}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                      <Chip 
                        label={currentMeal.type.charAt(0).toUpperCase() + currentMeal.type.slice(1)} 
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                      <Chip 
                        icon={<LocalDiningIcon />} 
                        label={`${currentMeal.prepTime} min`} 
                        size="small"
                        variant="outlined"
                      />
                      <Chip 
                        icon={<BoltIcon />} 
                        label={`${currentMeal.calories} kcal`} 
                        size="small"
                        variant="outlined"
                      />
                    </Box>
                  </Box>
                  
                  <Box>
                    <Tooltip title="Nutrition Score based on how well this meal matches your goals">
                      <Box 
                        sx={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          border: `3px solid ${theme.palette.success.main}`,
                          bgcolor: alpha(theme.palette.success.main, 0.1),
                          color: theme.palette.success.main,
                          fontWeight: 700,
                          fontSize: '1.2rem'
                        }}
                      >
                        {currentMeal.nutritionScore}
                      </Box>
                    </Tooltip>
                  </Box>
                </Box>
                
                <Box 
                  sx={{ 
                    height: 250, 
                    borderRadius: 2, 
                    overflow: 'hidden',
                    mb: 3,
                    bgcolor: '#eee',
                    backgroundImage: `url(${currentMeal.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }} 
                />
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      Ingredients
                    </Typography>
                    <List sx={{ p: 0 }}>
                      {currentMeal.ingredients.map((ingredient, index) => (
                        <Box 
                          key={index} 
                          sx={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            py: 1,
                            borderBottom: index < currentMeal.ingredients.length - 1 ? `1px solid ${theme.palette.divider}` : 'none'
                          }}
                        >
                          <Typography variant="body2">
                            {ingredient.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {ingredient.amount}
                          </Typography>
                        </Box>
                      ))}
                    </List>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      Nutrition Information
                    </Typography>
                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2">Calories</Typography>
                        <Typography variant="body2" fontWeight={600}>{currentMeal.calories} kcal</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2">Protein</Typography>
                        <Typography variant="body2" fontWeight={600}>{currentMeal.protein}g</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2">Carbohydrates</Typography>
                        <Typography variant="body2" fontWeight={600}>{currentMeal.carbs}g</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2">Fat</Typography>
                        <Typography variant="body2" fontWeight={600}>{currentMeal.fat}g</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">Fiber</Typography>
                        <Typography variant="body2" fontWeight={600}>{currentMeal.fiber}g</Typography>
                      </Box>
                    </Box>
                    
                    <Typography variant="h6" fontWeight={600} gutterBottom sx={{ mt: 3 }}>
                      Instructions
                    </Typography>
                    <ol style={{ paddingLeft: '1.2rem', margin: 0 }}>
                      {currentMeal.instructions.map((instruction, index) => (
                        <li key={index}>
                          <Typography variant="body2" paragraph={index < currentMeal.instructions.length - 1}>
                            {instruction}
                          </Typography>
                        </li>
                      ))}
                    </ol>
                  </Grid>
                </Grid>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
                  <Button 
                    variant="outlined" 
                    color="primary"
                    startIcon={<RefreshIcon />}
                    onClick={generateMeal}
                  >
                    Generate Another
                  </Button>
                  
                  <Box>
                    <Button 
                      variant="outlined" 
                      color="primary"
                      startIcon={<PrintIcon />}
                      sx={{ mr: 1 }}
                    >
                      Print
                    </Button>
                    <Button 
                      variant="outlined" 
                      color="primary"
                      startIcon={<ShareIcon />}
                      sx={{ mr: 1 }}
                    >
                      Share
                    </Button>
                    <Button 
                      variant="contained" 
                      color="primary"
                      startIcon={<FavoriteIcon />}
                      onClick={saveMeal}
                    >
                      Save Meal
                    </Button>
                  </Box>
                </Box>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 8 }}>
                <Typography variant="h6">
                  No meal generated yet
                </Typography>
                <Button 
                  variant="contained" 
                  color="primary"
                  startIcon={<RefreshIcon />}
                  onClick={generateMeal}
                  sx={{ mt: 2 }}
                >
                  Generate Meal
                </Button>
              </Box>
            )}
          </Grid>
          
          {/* Saved Meals & Shopping List */}
          <Grid item xs={12} md={4} sx={{ borderLeft: { xs: 'none', md: `1px solid ${theme.palette.divider}` } }}>
            <Box sx={{ p: 3, borderBottom: `1px solid ${theme.palette.divider}` }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Saved Meals
              </Typography>
              
              {savedMeals.length > 0 ? (
                <List sx={{ p: 0 }}>
                  {savedMeals.map((meal, index) => (
                    <Paper 
                      key={index} 
                      elevation={0} 
                      sx={{ 
                        p: 2, 
                        mb: 2, 
                        borderRadius: 2,
                        border: `1px solid ${theme.palette.divider}`,
                      }}
                    >
                      <Box sx={{ display: 'flex', gap: 2 }}>
                        <Box 
                          sx={{ 
                            width: 60, 
                            height: 60, 
                            borderRadius: 1, 
                            overflow: 'hidden',
                            bgcolor: '#eee',
                            backgroundImage: `url(${meal.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            flexShrink: 0
                          }} 
                        />
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {meal.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" display="block">
                            {meal.type.charAt(0).toUpperCase() + meal.type.slice(1)} • {meal.calories} kcal
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                            <Chip 
                              label={`${meal.protein}g protein`} 
                              size="small" 
                              sx={{ 
                                height: 20, 
                                fontSize: '0.7rem',
                                bgcolor: alpha(theme.palette.success.main, 0.1),
                                color: theme.palette.success.main,
                              }} 
                            />
                            <Chip 
                              label={`${meal.prepTime} min`} 
                              size="small" 
                              sx={{ 
                                height: 20, 
                                fontSize: '0.7rem',
                                bgcolor: alpha(theme.palette.info.main, 0.1),
                                color: theme.palette.info.main,
                              }} 
                            />
                          </Box>
                        </Box>
                      </Box>
                    </Paper>
                  ))}
                </List>
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="body2" color="text.secondary" paragraph>
                    No saved meals yet. Generate and save meals to see them here.
                  </Typography>
                  <Button 
                    variant="outlined" 
                    color="primary"
                    startIcon={<RefreshIcon />}
                    onClick={generateMeal}
                    size="small"
                  >
                    Generate Meal
                  </Button>
                </Box>
              )}
            </Box>
            
            <Box sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" fontWeight={600}>
                  Shopping List
                </Typography>
                <Button 
                  variant="outlined" 
                  color="primary"
                  size="small"
                  startIcon={<ShoppingCartIcon />}
                  disabled={shoppingList.length === 0}
                >
                  Export
                </Button>
              </Box>
              
              {shoppingList.length > 0 ? (
                <List sx={{ p: 0 }}>
                  {shoppingList.map((item, index) => (
                    <Box 
                      key={index} 
                      sx={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        py: 1,
                        borderBottom: index < shoppingList.length - 1 ? `1px solid ${theme.palette.divider}` : 'none',
                        opacity: item.checked ? 0.5 : 1,
                        textDecoration: item.checked ? 'line-through' : 'none',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Checkbox 
                          checked={item.checked} 
                          onChange={() => handleShoppingItemToggle(index)}
                          size="small"
                        />
                        <Typography variant="body2">
                          {item.name}
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary">
                        {item.amount}
                      </Typography>
                    </Box>
                  ))}
                </List>
              ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="body2" color="text.secondary">
                    Your shopping list is empty. Save meals to add ingredients.
                  </Typography>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default PersonalizedMealGenerator;