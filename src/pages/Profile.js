import React from 'react';
import { 
  Box, 
  Typography, 
  Container, 
  Paper, 
  Grid, 
  Avatar, 
  Button, 
  TextField, 
  Divider,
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
  Person as PersonIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Settings as SettingsIcon
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useUserData } from '../context/UserDataContext';

const Profile = () => {
  const theme = useTheme();
  const { currentUser, logout } = useAuth();
  const { userProfile, updateUserProfile } = useUserData();
  
  const [editing, setEditing] = React.useState(false);
  
  const handleLogout = () => {
    logout();
  };
  
  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Your Profile
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your personal information and preferences
        </Typography>
      </Box>
      
      <Grid container spacing={4}>
        {/* Profile Information */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
              <Avatar 
                src={currentUser?.profilePicture} 
                sx={{ 
                  width: 120, 
                  height: 120,
                  mb: 2,
                  border: `4px solid ${theme.palette.primary.main}`
                }}
              />
              <Typography variant="h5" fontWeight={600}>
                {currentUser?.name || 'User Name'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {currentUser?.email || 'user@example.com'}
              </Typography>
              
              <Button 
                variant="outlined" 
                color="primary" 
                startIcon={<EditIcon />}
                sx={{ mt: 2 }}
              >
                Change Photo
              </Button>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Box>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Account Information
              </Typography>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">Member Since</Typography>
                <Typography variant="body2">January 1, 2023</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">Last Login</Typography>
                <Typography variant="body2">Today</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">Subscription</Typography>
                <Typography variant="body2">Premium</Typography>
              </Box>
            </Box>
            
            <Button 
              variant="outlined" 
              color="error" 
              fullWidth 
              sx={{ mt: 3 }}
              onClick={handleLogout}
            >
              Log Out
            </Button>
          </Paper>
        </Grid>
        
        {/* Personal Details */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, borderRadius: 2, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" fontWeight={600}>
                Personal Details
              </Typography>
              
              <Button 
                variant={editing ? "contained" : "outlined"} 
                color="primary" 
                startIcon={editing ? <SaveIcon /> : <EditIcon />}
                onClick={() => setEditing(!editing)}
              >
                {editing ? 'Save Changes' : 'Edit Profile'}
              </Button>
            </Box>
            
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  defaultValue={userProfile?.name || currentUser?.name || ''}
                  disabled={!editing}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email"
                  defaultValue={userProfile?.email || currentUser?.email || ''}
                  disabled={!editing}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Age"
                  type="number"
                  defaultValue={userProfile?.age || ''}
                  disabled={!editing}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth disabled={!editing}>
                  <InputLabel>Gender</InputLabel>
                  <Select
                    value={userProfile?.gender || ''}
                    label="Gender"
                  >
                    <MenuItem value="male">Male</MenuItem>
                    <MenuItem value="female">Female</MenuItem>
                    <MenuItem value="other">Other</MenuItem>
                    <MenuItem value="prefer-not-to-say">Prefer not to say</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Height (cm)"
                  type="number"
                  defaultValue={userProfile?.height || ''}
                  disabled={!editing}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Weight (kg)"
                  type="number"
                  defaultValue={userProfile?.weight || ''}
                  disabled={!editing}
                />
              </Grid>
              
              <Grid item xs={12}>
                <FormControl fullWidth disabled={!editing}>
                  <InputLabel>Activity Level</InputLabel>
                  <Select
                    value={userProfile?.activityLevel || ''}
                    label="Activity Level"
                  >
                    <MenuItem value="sedentary">Sedentary (little or no exercise)</MenuItem>
                    <MenuItem value="light">Lightly active (light exercise 1-3 days/week)</MenuItem>
                    <MenuItem value="moderate">Moderately active (moderate exercise 3-5 days/week)</MenuItem>
                    <MenuItem value="active">Active (hard exercise 6-7 days/week)</MenuItem>
                    <MenuItem value="very-active">Very active (very hard exercise & physical job)</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Paper>
          
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" fontWeight={600}>
                Goals & Preferences
              </Typography>
            </Box>
            
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" gutterBottom>
                  Health Goals
                </Typography>
                <FormGroup>
                  <FormControlLabel 
                    control={<Checkbox checked={userProfile?.goals?.includes('Weight Loss')} disabled={!editing} />} 
                    label="Weight Loss" 
                  />
                  <FormControlLabel 
                    control={<Checkbox checked={userProfile?.goals?.includes('Muscle Gain')} disabled={!editing} />} 
                    label="Muscle Gain" 
                  />
                  <FormControlLabel 
                    control={<Checkbox checked={userProfile?.goals?.includes('Improve Fitness')} disabled={!editing} />} 
                    label="Improve Fitness" 
                  />
                  <FormControlLabel 
                    control={<Checkbox checked={userProfile?.goals?.includes('Maintain Weight')} disabled={!editing} />} 
                    label="Maintain Weight" 
                  />
                </FormGroup>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" gutterBottom>
                  Dietary Preferences
                </Typography>
                <FormGroup>
                  <FormControlLabel 
                    control={<Checkbox checked={userProfile?.dietaryPreferences?.includes('Vegetarian')} disabled={!editing} />} 
                    label="Vegetarian" 
                  />
                  <FormControlLabel 
                    control={<Checkbox checked={userProfile?.dietaryPreferences?.includes('Vegan')} disabled={!editing} />} 
                    label="Vegan" 
                  />
                  <FormControlLabel 
                    control={<Checkbox checked={userProfile?.dietaryPreferences?.includes('Gluten-Free')} disabled={!editing} />} 
                    label="Gluten-Free" 
                  />
                  <FormControlLabel 
                    control={<Checkbox checked={userProfile?.dietaryPreferences?.includes('Dairy-Free')} disabled={!editing} />} 
                    label="Dairy-Free" 
                  />
                </FormGroup>
              </Grid>
              
              <Grid item xs={12}>
                <Typography variant="subtitle2" gutterBottom>
                  Allergies or Food Intolerances
                </Typography>
                <TextField
                  fullWidth
                  placeholder="Enter allergies or food intolerances (comma separated)"
                  defaultValue={userProfile?.allergies?.join(', ') || ''}
                  disabled={!editing}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Profile;