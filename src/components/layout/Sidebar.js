import React, { useState } from 'react';
import { 
  Drawer, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
  ListItemButton,
  Divider, 
  Box, 
  useTheme,
  useMediaQuery,
  Typography,
  Avatar,
  Collapse,
  Badge,
  Chip,
  alpha,
  Button,
  IconButton,
  Tooltip
} from '@mui/material';
import { 
  Dashboard as DashboardIcon,
  Restaurant as RestaurantIcon,
  FitnessCenter as FitnessCenterIcon,
  MenuBook as MenuBookIcon,
  DirectionsRun as DirectionsRunIcon,
  Person as PersonIcon,
  BarChart as BarChartIcon,
  Settings as SettingsIcon,
  Help as HelpIcon,
  ExpandLess,
  ExpandMore,
  Spa as SpaIcon,
  Favorite as FavoriteIcon,
  LocalFireDepartment as FireIcon,
  MonitorWeight as WeightIcon,
  WaterDrop as WaterIcon,
  Bolt as BoltIcon,
  Notifications as NotificationsIcon,
  Lightbulb as LightbulbIcon,
  ChevronLeft as ChevronLeftIcon
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 260;

const menuItems = [
  { 
    title: 'Dashboard', 
    icon: <DashboardIcon />, 
    path: '/',
    section: 'main',
    badge: null
  },
  { 
    title: 'Nutrition Tracker', 
    icon: <RestaurantIcon />, 
    path: '/nutrition',
    section: 'main',
    badge: null,
    subItems: [
      { title: 'Daily Log', path: '/nutrition' },
      { title: 'Meal History', path: '/nutrition/history' },
      { title: 'Nutrition Goals', path: '/nutrition/goals' }
    ]
  },
  { 
    title: 'Fitness Tracker', 
    icon: <FitnessCenterIcon />, 
    path: '/fitness',
    section: 'main',
    badge: { content: 'New', color: 'error' }
  },
  { 
    title: 'Meal Planner', 
    icon: <MenuBookIcon />, 
    path: '/meal-planner',
    section: 'main',
    badge: null
  },
  { 
    title: 'Workout Planner', 
    icon: <DirectionsRunIcon />, 
    path: '/workout-planner',
    section: 'main',
    badge: null
  },
  { 
    title: 'Analytics', 
    icon: <BarChartIcon />, 
    path: '/analytics',
    section: 'secondary',
    badge: null
  },
  { 
    title: 'Profile', 
    icon: <PersonIcon />, 
    path: '/profile',
    section: 'secondary',
    badge: null
  },
  { 
    title: 'Settings', 
    icon: <SettingsIcon />, 
    path: '/profile',
    section: 'secondary',
    badge: null
  },
  { 
    title: 'Help & Support', 
    icon: <HelpIcon />, 
    path: '/help',
    section: 'secondary',
    badge: null
  }
];

const Sidebar = ({ open, onClose }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [expandedItem, setExpandedItem] = useState(null);
  
  const handleNavigation = (path) => {
    navigate(path);
    if (isMobile) {
      onClose();
    }
  };
  
  const handleExpandClick = (title) => {
    setExpandedItem(expandedItem === title ? null : title);
  };
  
  const mainMenuItems = menuItems.filter(item => item.section === 'main');
  const secondaryMenuItems = menuItems.filter(item => item.section === 'secondary');

  const drawer = (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        height: '100%',
        background: `linear-gradient(180deg, ${alpha(theme.palette.background.paper, 0.95)} 0%, ${alpha(theme.palette.background.paper, 1)} 100%)`,
      }}
    >
      {/* Header with logo */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          p: 2,
          height: 64,
          borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`
        }}
      >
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
            variant="h6"
            component="div"
            sx={{ 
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
        
        {isMobile && (
          <IconButton onClick={onClose} size="small">
            <ChevronLeftIcon />
          </IconButton>
        )}
      </Box>
      
      {/* User stats summary */}
      <Box 
        sx={{ 
          p: 2, 
          mb: 1,
          background: `linear-gradient(135deg, ${alpha(theme.palette.primary.light, 0.1)} 0%, ${alpha(theme.palette.secondary.light, 0.1)} 100%)`,
          borderRadius: 2,
          mx: 2,
          mt: 2,
          boxShadow: `inset 0 1px 3px ${alpha(theme.palette.common.black, 0.05)}`
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <FavoriteIcon fontSize="small" sx={{ color: theme.palette.error.main, mr: 0.5 }} />
            <Typography variant="body2" fontWeight={600}>Today's Stats</Typography>
          </Box>
          <Chip 
            label="75%" 
            size="small" 
            sx={{ 
              height: 20, 
              fontSize: '0.7rem',
              fontWeight: 600,
              backgroundColor: alpha(theme.palette.success.main, 0.1),
              color: theme.palette.success.main,
              border: `1px solid ${alpha(theme.palette.success.main, 0.2)}`
            }} 
          />
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <FireIcon fontSize="small" sx={{ color: theme.palette.warning.main, mr: 0.5 }} />
            <Typography variant="caption" color="text.secondary">Calories</Typography>
          </Box>
          <Typography variant="caption" fontWeight={600}>1,450 / 2,000</Typography>
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <WaterIcon fontSize="small" sx={{ color: theme.palette.info.main, mr: 0.5 }} />
            <Typography variant="caption" color="text.secondary">Water</Typography>
          </Box>
          <Typography variant="caption" fontWeight={600}>4 / 8 glasses</Typography>
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <BoltIcon fontSize="small" sx={{ color: theme.palette.secondary.main, mr: 0.5 }} />
            <Typography variant="caption" color="text.secondary">Steps</Typography>
          </Box>
          <Typography variant="caption" fontWeight={600}>6,540 / 10,000</Typography>
        </Box>
      </Box>
      
      {/* Main menu items */}
      <List component="nav" sx={{ flexGrow: 1, px: 1.5, py: 1 }}>
        {mainMenuItems.map((item) => (
          <React.Fragment key={item.title}>
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                selected={location.pathname === item.path}
                onClick={() => item.subItems ? handleExpandClick(item.title) : handleNavigation(item.path)}
                sx={{
                  borderRadius: 2,
                  py: 1.2,
                  px: 2,
                  '&.Mui-selected': {
                    background: `linear-gradient(90deg, ${alpha(theme.palette.primary.main, 0.12)} 0%, ${alpha(theme.palette.primary.main, 0.05)} 100%)`,
                    '&:hover': {
                      background: `linear-gradient(90deg, ${alpha(theme.palette.primary.main, 0.15)} 0%, ${alpha(theme.palette.primary.main, 0.08)} 100%)`,
                    },
                    '& .MuiListItemIcon-root': {
                      color: theme.palette.primary.main,
                    },
                    '& .MuiListItemText-primary': {
                      color: theme.palette.primary.main,
                      fontWeight: 600,
                    },
                  },
                  '&:hover': {
                    background: alpha(theme.palette.primary.main, 0.04),
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  {item.badge ? (
                    <Badge 
                      badgeContent={item.badge.content} 
                      color={item.badge.color}
                      sx={{
                        '& .MuiBadge-badge': {
                          fontSize: '0.6rem',
                          height: 16,
                          minWidth: 16,
                          padding: '0 4px'
                        }
                      }}
                    >
                      {item.icon}
                    </Badge>
                  ) : (
                    item.icon
                  )}
                </ListItemIcon>
                <ListItemText 
                  primary={item.title} 
                  primaryTypographyProps={{ 
                    fontSize: '0.9rem',
                    fontWeight: location.pathname === item.path ? 600 : 500
                  }} 
                />
                {item.subItems && (
                  expandedItem === item.title ? <ExpandLess /> : <ExpandMore />
                )}
              </ListItemButton>
            </ListItem>
            
            {/* Sub-items if any */}
            {item.subItems && (
              <Collapse in={expandedItem === item.title} timeout="auto" unmountOnExit>
                <List component="div" disablePadding sx={{ ml: 2 }}>
                  {item.subItems.map((subItem) => (
                    <ListItemButton
                      key={subItem.title}
                      selected={location.pathname === subItem.path}
                      onClick={() => handleNavigation(subItem.path)}
                      sx={{
                        pl: 4,
                        py: 0.8,
                        borderRadius: 2,
                        mb: 0.5,
                        '&.Mui-selected': {
                          backgroundColor: alpha(theme.palette.primary.light, 0.1),
                          '& .MuiListItemText-primary': {
                            color: theme.palette.primary.main,
                            fontWeight: 600,
                          },
                        },
                      }}
                    >
                      <ListItemText 
                        primary={subItem.title} 
                        primaryTypographyProps={{ 
                          fontSize: '0.85rem',
                          fontWeight: location.pathname === subItem.path ? 600 : 400
                        }} 
                      />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            )}
          </React.Fragment>
        ))}
      </List>
      
      {/* Tip card */}
      <Box 
        sx={{ 
          mx: 2, 
          mb: 2, 
          p: 2, 
          borderRadius: 2,
          background: theme.palette.gradients.info,
          color: 'white',
          boxShadow: `0 4px 12px ${alpha(theme.palette.info.main, 0.3)}`
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <LightbulbIcon fontSize="small" sx={{ mr: 1 }} />
          <Typography variant="subtitle2" fontWeight={600}>Daily Tip</Typography>
        </Box>
        <Typography variant="caption">
          Try to drink a glass of water before each meal to help with portion control and hydration.
        </Typography>
      </Box>
      
      <Divider sx={{ mx: 2, opacity: 0.6 }} />
      
      {/* Secondary menu items */}
      <List component="nav" sx={{ px: 1.5, py: 1 }}>
        {secondaryMenuItems.map((item) => (
          <ListItem key={item.title} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => handleNavigation(item.path)}
              sx={{
                borderRadius: 2,
                py: 1,
                px: 2,
                '&.Mui-selected': {
                  background: `linear-gradient(90deg, ${alpha(theme.palette.secondary.main, 0.12)} 0%, ${alpha(theme.palette.secondary.main, 0.05)} 100%)`,
                  '&:hover': {
                    background: `linear-gradient(90deg, ${alpha(theme.palette.secondary.main, 0.15)} 0%, ${alpha(theme.palette.secondary.main, 0.08)} 100%)`,
                  },
                  '& .MuiListItemIcon-root': {
                    color: theme.palette.secondary.main,
                  },
                  '& .MuiListItemText-primary': {
                    color: theme.palette.secondary.main,
                    fontWeight: 600,
                  },
                },
                '&:hover': {
                  background: alpha(theme.palette.secondary.main, 0.04),
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.title} 
                primaryTypographyProps={{ 
                  fontSize: '0.85rem',
                  fontWeight: location.pathname === item.path ? 600 : 500
                }} 
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      
      {/* Upgrade button */}
      <Box sx={{ p: 2, mt: 'auto' }}>
        <Button
          variant="contained"
          fullWidth
          sx={{
            py: 1,
            background: theme.palette.gradients.secondary,
            boxShadow: `0 4px 12px ${alpha(theme.palette.secondary.main, 0.3)}`,
            '&:hover': {
              boxShadow: `0 6px 16px ${alpha(theme.palette.secondary.main, 0.4)}`,
            }
          }}
        >
          Upgrade to Pro
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { md: open ? drawerWidth : 0 }, flexShrink: { md: 0 } }}
    >
      {/* Mobile drawer */}
      {isMobile && (
        <Drawer
          variant="temporary"
          open={open}
          onClose={onClose}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth,
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              borderRight: 'none'
            },
          }}
        >
          {drawer}
        </Drawer>
      )}
      
      {/* Desktop drawer */}
      <Drawer
        variant="persistent"
        open={open}
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': { 
            boxSizing: 'border-box', 
            width: drawerWidth,
            borderRight: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
            boxShadow: 'none'
          },
        }}
      >
        {drawer}
      </Drawer>
    </Box>
  );
};

export default Sidebar;