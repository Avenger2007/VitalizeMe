import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { 
  Box, 
  useMediaQuery, 
  useTheme, 
  Typography, 
  alpha, 
  Button, 
  Fab, 
  Zoom,
  Tooltip,
  Container
} from '@mui/material';
import { 
  KeyboardArrowUp as KeyboardArrowUpIcon,
  Add as AddIcon
} from '@mui/icons-material';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Layout = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [quickActionVisible, setQuickActionVisible] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Handle scroll to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Hide quick action button after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setQuickActionVisible(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        minHeight: '100vh',
        backgroundColor: theme.palette.background.default,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background gradient elements for visual interest */}
      <Box 
        sx={{ 
          position: 'fixed',
          top: '10%',
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(theme.palette.primary.light, 0.1)} 0%, ${alpha(theme.palette.primary.light, 0)} 70%)`,
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
      
      <Box 
        sx={{ 
          position: 'fixed',
          bottom: '-5%',
          left: '-5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${alpha(theme.palette.secondary.light, 0.1)} 0%, ${alpha(theme.palette.secondary.light, 0)} 70%)`,
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
      
      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          width: { xs: '100%', md: sidebarOpen ? 'calc(100% - 240px)' : '100%' },
          ml: { xs: 0, md: sidebarOpen ? '240px' : 0 },
          transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.easeInOut,
            duration: theme.transitions.duration.standard,
          }),
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Navbar */}
        <Navbar toggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} />
        
        {/* Page content */}
        <Box 
          sx={{ 
            p: { xs: 2, sm: 3 }, 
            flexGrow: 1,
            maxWidth: '100%',
            overflowX: 'hidden'
          }}
        >
          <Container 
            maxWidth="xl" 
            sx={{ 
              px: { xs: 1, sm: 2, md: 3 },
              py: 0
            }}
          >
            <Outlet />
          </Container>
        </Box>
        
        {/* Footer */}
        <Box
          component="footer"
          sx={{
            py: 2,
            px: 3,
            mt: 'auto',
            backgroundColor: alpha(theme.palette.background.paper, 0.8),
            backdropFilter: 'blur(8px)',
            borderTop: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
            textAlign: 'center',
          }}
        >
          <Box sx={{ 
            color: theme.palette.text.secondary,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'center',
            alignItems: 'center',
            gap: { xs: 1, sm: 2 }
          }}>
            <Typography variant="body2">
              © {new Date().getFullYear()} VitalizeMe - Personalized Nutrition & Fitness Dashboard
            </Typography>
            
            {!isSmall && (
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button size="small" color="inherit" sx={{ fontSize: '0.75rem' }}>Privacy Policy</Button>
                <Button size="small" color="inherit" sx={{ fontSize: '0.75rem' }}>Terms of Service</Button>
                <Button size="small" color="inherit" sx={{ fontSize: '0.75rem' }}>Contact Us</Button>
              </Box>
            )}
          </Box>
        </Box>
      </Box>
      
      {/* Scroll to top button */}
      <Zoom in={showScrollTop}>
        <Fab 
          color="primary" 
          size="small" 
          aria-label="scroll back to top"
          onClick={scrollToTop}
          sx={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            boxShadow: `0 4px 14px ${alpha(theme.palette.primary.main, 0.4)}`
          }}
        >
          <KeyboardArrowUpIcon />
        </Fab>
      </Zoom>
      
      {/* Quick action button */}
      <Zoom in={quickActionVisible}>
        <Tooltip title="Quick Actions" placement="left">
          <Fab 
            color="secondary" 
            aria-label="quick actions"
            sx={{
              position: 'fixed',
              bottom: 80,
              right: 20,
              boxShadow: `0 4px 14px ${alpha(theme.palette.secondary.main, 0.4)}`,
              animation: quickActionVisible ? 'pulse 2s infinite' : 'none',
              '@keyframes pulse': {
                '0%': {
                  boxShadow: `0 0 0 0 ${alpha(theme.palette.secondary.main, 0.7)}`
                },
                '70%': {
                  boxShadow: `0 0 0 10px ${alpha(theme.palette.secondary.main, 0)}`
                },
                '100%': {
                  boxShadow: `0 0 0 0 ${alpha(theme.palette.secondary.main, 0)}`
                }
              }
            }}
          >
            <AddIcon />
          </Fab>
        </Tooltip>
      </Zoom>
    </Box>
  );
};

export default Layout;