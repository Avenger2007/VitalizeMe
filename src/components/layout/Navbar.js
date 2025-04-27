import React, { useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  IconButton, 
  Box, 
  Menu, 
  MenuItem, 
  Avatar, 
  Badge, 
  Tooltip,
  useTheme,
  alpha,
  Button,
  Divider,
  Chip,
  useMediaQuery,
  Paper
} from '@mui/material';
import {
  Menu as MenuIcon,
  Notifications as NotificationsIcon,
  AccountCircle,
  Logout,
  Settings,
  FitnessCenter,
  Search as SearchIcon,
  Bolt as BoltIcon,
  CheckCircle as CheckCircleIcon,
  Info as InfoIcon,
  Spa as SpaIcon,
  Favorite as FavoriteIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = ({ toggleSidebar, sidebarOpen }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [anchorEl, setAnchorEl] = useState(null);
  const [notificationAnchorEl, setNotificationAnchorEl] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  
  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };
  
  const handleNotificationMenuOpen = (event) => {
    setNotificationAnchorEl(event.currentTarget);
  };
  
  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  
  const handleNotificationMenuClose = () => {
    setNotificationAnchorEl(null);
  };
  
  const handleLogout = () => {
    handleMenuClose();
    logout();
    navigate('/login');
  };
  
  const handleProfileClick = () => {
    handleMenuClose();
    navigate('/profile');
  };
  
  const handleSettingsClick = () => {
    handleMenuClose();
    navigate('/profile');
  };

  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
  };

  return (
    <AppBar 
      position="sticky" 
      elevation={0}
      sx={{ 
        zIndex: theme.zIndex.drawer + 1,
        backgroundColor: alpha(theme.palette.background.paper, 0.9),
        backdropFilter: 'blur(10px)',
        color: theme.palette.text.primary,
        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`
      }}
    >
      <Toolbar sx={{ px: { xs: 2, sm: 3 }, py: 1 }}>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={toggleSidebar}
          sx={{ 
            mr: 2,
            backgroundColor: alpha(theme.palette.primary.main, 0.1),
            '&:hover': {
              backgroundColor: alpha(theme.palette.primary.main, 0.2),
            }
          }}
        >
          <MenuIcon />
        </IconButton>
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar
            sx={{
              width: 36,
              height: 36,
              mr: 1.5,
              background: theme.palette.gradients.primary,
              boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`
            }}
          >
            <SpaIcon fontSize="small" />
          </Avatar>
          <Typography
            variant="h5"
            noWrap
            component="div"
            sx={{ 
              display: { xs: 'none', sm: 'block' },
              fontWeight: 800,
              background: theme.palette.gradients.primary,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.02em'
            }}
          >
            VitalizeMe
          </Typography>
        </Box>
        
        {/* Health Status Chip - Only visible on larger screens */}
        {!isMobile && (
          <Chip
            icon={<FavoriteIcon fontSize="small" sx={{ color: theme.palette.error.main }} />}
            label="Health Score: 92"
            sx={{
              ml: 2,
              fontWeight: 600,
              backgroundColor: alpha(theme.palette.error.main, 0.1),
              color: theme.palette.error.dark,
              border: `1px solid ${alpha(theme.palette.error.main, 0.2)}`,
              '& .MuiChip-icon': {
                mr: 0.5
              }
            }}
            size="small"
          />
        )}
        
        <Box sx={{ flexGrow: 1 }} />
        
        {/* Quick Actions - Only visible on larger screens */}
        {!isMobile && (
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
            <Tooltip title="Quick Log Workout">
              <Button 
                size="small" 
                startIcon={<FitnessCenter />}
                sx={{ 
                  mr: 1,
                  borderRadius: '10px',
                  backgroundColor: alpha(theme.palette.secondary.main, 0.1),
                  color: theme.palette.secondary.main,
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.secondary.main, 0.2),
                  }
                }}
              >
                Log Workout
              </Button>
            </Tooltip>
            
            <Tooltip title="Quick Log Meal">
              <Button 
                size="small" 
                startIcon={<BoltIcon />}
                sx={{ 
                  borderRadius: '10px',
                  backgroundColor: alpha(theme.palette.primary.main, 0.1),
                  color: theme.palette.primary.main,
                  '&:hover': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.2),
                  }
                }}
              >
                Log Meal
              </Button>
            </Tooltip>
          </Box>
        )}
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip title="Search">
            <IconButton 
              color="inherit" 
              onClick={toggleSearch}
              sx={{ 
                mr: 1,
                backgroundColor: searchOpen ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
                '&:hover': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.1),
                }
              }}
            >
              <SearchIcon />
            </IconButton>
          </Tooltip>
          
          <Tooltip title="Notifications">
            <IconButton 
              color="inherit" 
              onClick={handleNotificationMenuOpen}
              sx={{ 
                mr: 1,
                backgroundColor: Boolean(notificationAnchorEl) ? alpha(theme.palette.error.main, 0.1) : 'transparent',
                '&:hover': {
                  backgroundColor: alpha(theme.palette.error.main, 0.1),
                }
              }}
            >
              <Badge 
                badgeContent={3} 
                color="error"
                sx={{
                  '& .MuiBadge-badge': {
                    boxShadow: '0 0 0 2px #fff'
                  }
                }}
              >
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>
          
          <Tooltip title="Account">
            <IconButton
              edge="end"
              aria-label="account of current user"
              aria-haspopup="true"
              onClick={handleProfileMenuOpen}
              color="inherit"
              sx={{
                p: 0.5,
                border: Boolean(anchorEl) ? `2px solid ${theme.palette.primary.main}` : `2px solid transparent`,
                transition: 'all 0.2s ease'
              }}
            >
              <Avatar 
                alt={currentUser?.name || 'User'} 
                src={currentUser?.profilePicture}
                sx={{ 
                  width: 36, 
                  height: 36,
                  boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.2)}`
                }}
              />
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
      
      {/* Search Panel - Conditionally rendered */}
      {searchOpen && (
        <Paper 
          elevation={3}
          sx={{ 
            position: 'absolute', 
            top: '100%', 
            left: 0, 
            right: 0, 
            p: 2,
            borderRadius: 0,
            borderBottomLeftRadius: theme.shape.borderRadius,
            borderBottomRightRadius: theme.shape.borderRadius,
            zIndex: theme.zIndex.drawer - 1,
            boxShadow: `0 10px 20px ${alpha(theme.palette.common.black, 0.1)}`
          }}
        >
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
            Quick Search
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            <Chip label="Protein Recipes" size="small" onClick={() => navigate('/nutrition')} />
            <Chip label="HIIT Workouts" size="small" onClick={() => navigate('/fitness')} />
            <Chip label="Meal Plans" size="small" onClick={() => navigate('/meal-planner')} />
            <Chip label="Progress Charts" size="small" onClick={() => navigate('/')} />
          </Box>
        </Paper>
      )}
      
      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        keepMounted
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          elevation: 3,
          sx: {
            mt: 1.5,
            overflow: 'visible',
            borderRadius: 2,
            width: 250,
            boxShadow: `0 10px 40px ${alpha(theme.palette.common.black, 0.1)}`,
            '&:before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
      >
        <Box sx={{ px: 2, py: 2, position: 'relative' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Avatar 
              alt={currentUser?.name || 'User'} 
              src={currentUser?.profilePicture}
              sx={{ width: 48, height: 48, mr: 2 }}
            />
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                {currentUser?.name || 'User'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {currentUser?.email || 'user@example.com'}
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ mt: 2, mb: 1, display: 'flex', justifyContent: 'space-between' }}>
            <Chip 
              size="small" 
              label="Pro Member" 
              sx={{ 
                backgroundColor: alpha(theme.palette.secondary.main, 0.1),
                color: theme.palette.secondary.main,
                fontWeight: 600
              }}
            />
            <Chip 
              size="small" 
              icon={<CheckCircleIcon fontSize="small" />}
              label="Verified" 
              sx={{ 
                backgroundColor: alpha(theme.palette.success.main, 0.1),
                color: theme.palette.success.main,
                fontWeight: 600,
                '& .MuiChip-icon': {
                  color: theme.palette.success.main
                }
              }}
            />
          </Box>
        </Box>
        
        <Divider />
        
        <MenuItem onClick={handleProfileClick} sx={{ py: 1.5 }}>
          <AccountCircle sx={{ mr: 2, color: theme.palette.primary.main }} />
          <Typography variant="body2">Profile</Typography>
        </MenuItem>
        
        <MenuItem onClick={handleSettingsClick} sx={{ py: 1.5 }}>
          <Settings sx={{ mr: 2, color: theme.palette.secondary.main }} />
          <Typography variant="body2">Settings</Typography>
        </MenuItem>
        
        <MenuItem sx={{ py: 1.5 }}>
          <DarkModeIcon sx={{ mr: 2, color: theme.palette.text.secondary }} />
          <Typography variant="body2">Dark Mode</Typography>
        </MenuItem>
        
        <Divider />
        
        <MenuItem onClick={handleLogout} sx={{ py: 1.5 }}>
          <Logout sx={{ mr: 2, color: theme.palette.error.main }} />
          <Typography variant="body2" color="error">Logout</Typography>
        </MenuItem>
      </Menu>
      
      {/* Notifications Menu */}
      <Menu
        anchorEl={notificationAnchorEl}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        keepMounted
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        open={Boolean(notificationAnchorEl)}
        onClose={handleNotificationMenuClose}
        PaperProps={{
          elevation: 3,
          sx: {
            mt: 1.5,
            overflow: 'visible',
            borderRadius: 2,
            width: 320,
            boxShadow: `0 10px 40px ${alpha(theme.palette.common.black, 0.1)}`,
            '&:before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
      >
        <Box sx={{ p: 2, borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}>
          <Typography variant="subtitle1" fontWeight={600}>Notifications</Typography>
          <Typography variant="body2" color="text.secondary">You have 3 unread notifications</Typography>
        </Box>
        
        <MenuItem 
          onClick={handleNotificationMenuClose}
          sx={{ 
            p: 2,
            borderLeft: `4px solid ${theme.palette.warning.main}`,
            '&:hover': {
              backgroundColor: alpha(theme.palette.warning.main, 0.05)
            }
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
            <Avatar 
              sx={{ 
                mr: 2, 
                bgcolor: alpha(theme.palette.warning.main, 0.1),
                color: theme.palette.warning.main
              }}
            >
              <FitnessCenter fontSize="small" />
            </Avatar>
            <Box>
              <Typography variant="subtitle2" fontWeight={600}>Workout Reminder</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Don't forget your scheduled workout today!
              </Typography>
              <Typography variant="caption" color="text.disabled" sx={{ mt: 1, display: 'block' }}>
                2 hours ago
              </Typography>
            </Box>
          </Box>
        </MenuItem>
        
        <MenuItem 
          onClick={handleNotificationMenuClose}
          sx={{ 
            p: 2,
            borderLeft: `4px solid ${theme.palette.success.main}`,
            '&:hover': {
              backgroundColor: alpha(theme.palette.success.main, 0.05)
            }
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
            <Avatar 
              sx={{ 
                mr: 2, 
                bgcolor: alpha(theme.palette.success.main, 0.1),
                color: theme.palette.success.main
              }}
            >
              <CheckCircleIcon fontSize="small" />
            </Avatar>
            <Box>
              <Typography variant="subtitle2" fontWeight={600}>Goal Achievement</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Congratulations! You've reached your protein intake goal.
              </Typography>
              <Typography variant="caption" color="text.disabled" sx={{ mt: 1, display: 'block' }}>
                Yesterday
              </Typography>
            </Box>
          </Box>
        </MenuItem>
        
        <MenuItem 
          onClick={handleNotificationMenuClose}
          sx={{ 
            p: 2,
            borderLeft: `4px solid ${theme.palette.info.main}`,
            '&:hover': {
              backgroundColor: alpha(theme.palette.info.main, 0.05)
            }
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
            <Avatar 
              sx={{ 
                mr: 2, 
                bgcolor: alpha(theme.palette.info.main, 0.1),
                color: theme.palette.info.main
              }}
            >
              <InfoIcon fontSize="small" />
            </Avatar>
            <Box>
              <Typography variant="subtitle2" fontWeight={600}>New Feature Available</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Check out our new meal planning tool!
              </Typography>
              <Typography variant="caption" color="text.disabled" sx={{ mt: 1, display: 'block' }}>
                3 days ago
              </Typography>
            </Box>
          </Box>
        </MenuItem>
        
        <Box sx={{ p: 2, textAlign: 'center', borderTop: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}>
          <Button 
            size="small" 
            sx={{ 
              borderRadius: '10px',
              fontWeight: 600
            }}
          >
            View All Notifications
          </Button>
        </Box>
      </Menu>
    </AppBar>
  );
};

export default Navbar;