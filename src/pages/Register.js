import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Paper, 
  Typography, 
  TextField, 
  Button, 
  Link, 
  Grid,
  InputAdornment,
  IconButton,
  Alert,
  Stepper,
  Step,
  StepLabel,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormGroup,
  FormControlLabel,
  Checkbox,
  useTheme
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  FitnessCenter,
  ArrowBack,
  ArrowForward
} from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const steps = ['Account Information', 'Personal Details', 'Health Goals'];

const Register = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { register } = useAuth();
  
  const [activeStep, setActiveStep] = useState(0);
  
  // Account Information
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Personal Details
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [activityLevel, setActivityLevel] = useState('');
  
  // Health Goals
  const [goals, setGoals] = useState({
    weightLoss: false,
    muscleGain: false,
    stayHealthy: false,
    improveEndurance: false,
    reduceStress: false
  });
  
  const [dietaryPreferences, setDietaryPreferences] = useState({
    vegetarian: false,
    vegan: false,
    glutenFree: false,
    dairyFree: false,
    keto: false,
    paleo: false
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  
  const handleGoalChange = (event) => {
    setGoals({
      ...goals,
      [event.target.name]: event.target.checked,
    });
  };
  
  const handleDietaryPreferenceChange = (event) => {
    setDietaryPreferences({
      ...dietaryPreferences,
      [event.target.name]: event.target.checked,
    });
  };
  
  const handleNext = () => {
    if (activeStep === 0) {
      // Validate account information
      if (!name || !email || !password || !confirmPassword) {
        setError('Please fill in all fields');
        return;
      }
      
      if (password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      
      if (password.length < 6) {
        setError('Password must be at least 6 characters long');
        return;
      }
    } else if (activeStep === 1) {
      // Validate personal details
      if (!age || !gender || !height || !weight || !activityLevel) {
        setError('Please fill in all fields');
        return;
      }
    }
    
    setError('');
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };
  
  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Check if at least one goal is selected
    const hasGoal = Object.values(goals).some(value => value);
    if (!hasGoal) {
      setError('Please select at least one health goal');
      return;
    }
    
    try {
      setError('');
      setLoading(true);
      
      // In a real app, you would send all the collected information
      // For this demo, we'll just use the basic registration
      const result = await register(name, email, password);
      
      if (result.success) {
        navigate('/');
      } else {
        setError(result.error || 'Failed to create an account');
      }
    } catch (error) {
      setError('Failed to create an account. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.palette.background.default,
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={3}
          sx={{
            p: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            borderRadius: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <FitnessCenter 
              sx={{ 
                fontSize: 40, 
                mr: 1,
                color: theme.palette.primary.main
              }} 
            />
            <Typography
              variant="h4"
              component="div"
              sx={{ 
                fontWeight: 700,
                background: 'linear-gradient(90deg, #4CAF50, #2196F3)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              VitalizeMe
            </Typography>
          </Box>
          
          <Typography variant="h5" component="h1" gutterBottom sx={{ fontWeight: 600 }}>
            Create Your Account
          </Typography>
          
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Join VitalizeMe to start your personalized health journey
          </Typography>
          
          <Stepper activeStep={activeStep} alternativeLabel sx={{ width: '100%', mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
          
          {error && (
            <Alert severity="error" sx={{ width: '100%', mb: 3 }}>
              {error}
            </Alert>
          )}
          
          <Box component="form" sx={{ width: '100%' }}>
            {activeStep === 0 && (
              // Account Information
              <>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="name"
                  label="Full Name"
                  name="name"
                  autoComplete="name"
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="email"
                  label="Email Address"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="password"
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock color="action" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleTogglePasswordVisibility}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
                
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="confirmPassword"
                  label="Confirm Password"
                  type={showPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
              </>
            )}
            
            {activeStep === 1 && (
              // Personal Details
              <>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      id="age"
                      label="Age"
                      name="age"
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                    />
                  </Grid>
                  
                  <Grid item xs={6}>
                    <FormControl fullWidth margin="normal" required>
                      <InputLabel id="gender-label">Gender</InputLabel>
                      <Select
                        labelId="gender-label"
                        id="gender"
                        value={gender}
                        label="Gender"
                        onChange={(e) => setGender(e.target.value)}
                      >
                        <MenuItem value="male">Male</MenuItem>
                        <MenuItem value="female">Female</MenuItem>
                        <MenuItem value="other">Other</MenuItem>
                        <MenuItem value="prefer-not-to-say">Prefer not to say</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
                
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      id="height"
                      label="Height (cm)"
                      name="height"
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                    />
                  </Grid>
                  
                  <Grid item xs={6}>
                    <TextField
                      margin="normal"
                      required
                      fullWidth
                      id="weight"
                      label="Weight (kg)"
                      name="weight"
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                    />
                  </Grid>
                </Grid>
                
                <FormControl fullWidth margin="normal" required>
                  <InputLabel id="activity-level-label">Activity Level</InputLabel>
                  <Select
                    labelId="activity-level-label"
                    id="activity-level"
                    value={activityLevel}
                    label="Activity Level"
                    onChange={(e) => setActivityLevel(e.target.value)}
                  >
                    <MenuItem value="sedentary">Sedentary (little or no exercise)</MenuItem>
                    <MenuItem value="light">Lightly active (light exercise 1-3 days/week)</MenuItem>
                    <MenuItem value="moderate">Moderately active (moderate exercise 3-5 days/week)</MenuItem>
                    <MenuItem value="active">Active (hard exercise 6-7 days/week)</MenuItem>
                    <MenuItem value="very-active">Very active (very hard exercise & physical job)</MenuItem>
                  </Select>
                </FormControl>
              </>
            )}
            
            {activeStep === 2 && (
              // Health Goals
              <>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 2, mb: 1 }}>
                  What are your health goals?
                </Typography>
                
                <FormGroup>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={goals.weightLoss}
                            onChange={handleGoalChange}
                            name="weightLoss"
                            color="primary"
                          />
                        }
                        label="Weight Loss"
                      />
                    </Grid>
                    
                    <Grid item xs={6}>
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={goals.muscleGain}
                            onChange={handleGoalChange}
                            name="muscleGain"
                            color="primary"
                          />
                        }
                        label="Muscle Gain"
                      />
                    </Grid>
                    
                    <Grid item xs={6}>
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={goals.stayHealthy}
                            onChange={handleGoalChange}
                            name="stayHealthy"
                            color="primary"
                          />
                        }
                        label="Stay Healthy"
                      />
                    </Grid>
                    
                    <Grid item xs={6}>
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={goals.improveEndurance}
                            onChange={handleGoalChange}
                            name="improveEndurance"
                            color="primary"
                          />
                        }
                        label="Improve Endurance"
                      />
                    </Grid>
                    
                    <Grid item xs={6}>
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={goals.reduceStress}
                            onChange={handleGoalChange}
                            name="reduceStress"
                            color="primary"
                          />
                        }
                        label="Reduce Stress"
                      />
                    </Grid>
                  </Grid>
                </FormGroup>
                
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 3, mb: 1 }}>
                  Any dietary preferences?
                </Typography>
                
                <FormGroup>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={dietaryPreferences.vegetarian}
                            onChange={handleDietaryPreferenceChange}
                            name="vegetarian"
                            color="primary"
                          />
                        }
                        label="Vegetarian"
                      />
                    </Grid>
                    
                    <Grid item xs={6}>
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={dietaryPreferences.vegan}
                            onChange={handleDietaryPreferenceChange}
                            name="vegan"
                            color="primary"
                          />
                        }
                        label="Vegan"
                      />
                    </Grid>
                    
                    <Grid item xs={6}>
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={dietaryPreferences.glutenFree}
                            onChange={handleDietaryPreferenceChange}
                            name="glutenFree"
                            color="primary"
                          />
                        }
                        label="Gluten Free"
                      />
                    </Grid>
                    
                    <Grid item xs={6}>
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={dietaryPreferences.dairyFree}
                            onChange={handleDietaryPreferenceChange}
                            name="dairyFree"
                            color="primary"
                          />
                        }
                        label="Dairy Free"
                      />
                    </Grid>
                    
                    <Grid item xs={6}>
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={dietaryPreferences.keto}
                            onChange={handleDietaryPreferenceChange}
                            name="keto"
                            color="primary"
                          />
                        }
                        label="Keto"
                      />
                    </Grid>
                    
                    <Grid item xs={6}>
                      <FormControlLabel
                        control={
                          <Checkbox 
                            checked={dietaryPreferences.paleo}
                            onChange={handleDietaryPreferenceChange}
                            name="paleo"
                            color="primary"
                          />
                        }
                        label="Paleo"
                      />
                    </Grid>
                  </Grid>
                </FormGroup>
              </>
            )}
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                startIcon={<ArrowBack />}
                sx={{ visibility: activeStep === 0 ? 'hidden' : 'visible' }}
              >
                Back
              </Button>
              
              {activeStep === steps.length - 1 ? (
                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={loading}
                  sx={{ 
                    py: 1,
                    px: 3,
                    background: 'linear-gradient(45deg, #4CAF50 30%, #2196F3 90%)',
                    boxShadow: '0 3px 5px 2px rgba(76, 175, 80, .3)',
                  }}
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleNext}
                  endIcon={<ArrowForward />}
                  sx={{ 
                    py: 1,
                    px: 3,
                  }}
                >
                  Next
                </Button>
              )}
            </Box>
          </Box>
        </Paper>
        
        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2">
            Already have an account?{' '}
            <Link component={RouterLink} to="/login" variant="body2" sx={{ fontWeight: 600 }}>
              Sign In
            </Link>
          </Typography>
          
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            © {new Date().getFullYear()} VitalizeMe. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Register;