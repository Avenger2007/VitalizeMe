import React, { useState, useEffect } from 'react';
import { Box, Typography, useTheme, alpha, CircularProgress, LinearProgress } from '@mui/material';

/**
 * Animated progress component with various styles
 * 
 * @param {Object} props
 * @param {number} props.value - Current value (0-100)
 * @param {number} props.max - Maximum value
 * @param {string} props.type - 'circular' or 'linear'
 * @param {string} props.color - Color from theme (primary, secondary, etc.)
 * @param {string} props.size - Size of the component (small, medium, large)
 * @param {string} props.label - Optional label to display
 * @param {string} props.sublabel - Optional sublabel to display
 * @param {boolean} props.showPercentage - Whether to show percentage in the center (circular only)
 * @param {Object} props.sx - Additional styles
 */
const AnimatedProgress = ({
  value = 0,
  max = 100,
  type = 'circular',
  color = 'primary',
  size = 'medium',
  label,
  sublabel,
  showPercentage = true,
  sx = {},
  ...rest
}) => {
  const theme = useTheme();
  const [animatedValue, setAnimatedValue] = useState(0);
  
  // Calculate the percentage
  const percentage = Math.min(Math.round((value / max) * 100), 100);
  
  // Get color from theme
  const getColorFromTheme = () => {
    switch (color) {
      case 'secondary':
        return theme.palette.secondary;
      case 'success':
        return theme.palette.success;
      case 'info':
        return theme.palette.info;
      case 'warning':
        return theme.palette.warning;
      case 'error':
        return theme.palette.error;
      default:
        return theme.palette.primary;
    }
  };
  
  const themeColor = getColorFromTheme();
  
  // Get size values
  const getSize = () => {
    switch (size) {
      case 'small':
        return type === 'circular' ? 60 : 4;
      case 'large':
        return type === 'circular' ? 120 : 8;
      default: // medium
        return type === 'circular' ? 80 : 6;
    }
  };
  
  const componentSize = getSize();
  
  // Animate the value on mount and when value changes
  useEffect(() => {
    const animationDuration = 1000; // ms
    const steps = 60;
    const increment = percentage / steps;
    let currentValue = 0;
    let step = 0;
    
    const interval = setInterval(() => {
      step++;
      currentValue = Math.min(Math.round(increment * step), percentage);
      setAnimatedValue(currentValue);
      
      if (step >= steps) {
        clearInterval(interval);
      }
    }, animationDuration / steps);
    
    return () => clearInterval(interval);
  }, [percentage]);
  
  // Circular progress component
  if (type === 'circular') {
    return (
      <Box 
        sx={{ 
          position: 'relative', 
          display: 'inline-flex',
          flexDirection: 'column',
          alignItems: 'center',
          ...sx 
        }}
        {...rest}
      >
        <Box sx={{ position: 'relative', display: 'inline-flex' }}>
          <CircularProgress
            variant="determinate"
            value={100}
            size={componentSize}
            thickness={4}
            sx={{
              color: alpha(themeColor.main, 0.1),
              position: 'absolute',
            }}
          />
          <CircularProgress
            variant="determinate"
            value={animatedValue}
            size={componentSize}
            thickness={4}
            sx={{
              color: themeColor.main,
              boxShadow: `0 0 10px ${alpha(themeColor.main, 0.3)}`,
              borderRadius: '50%',
            }}
          />
          {showPercentage && (
            <Box
              sx={{
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                position: 'absolute',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography
                variant="caption"
                component="div"
                fontWeight="bold"
                fontSize={componentSize / 4}
                color="text.primary"
              >
                {animatedValue}%
              </Typography>
            </Box>
          )}
        </Box>
        
        {label && (
          <Typography 
            variant="body2" 
            color="text.primary" 
            fontWeight={600} 
            sx={{ mt: 1, textAlign: 'center' }}
          >
            {label}
          </Typography>
        )}
        
        {sublabel && (
          <Typography 
            variant="caption" 
            color="text.secondary"
            sx={{ textAlign: 'center' }}
          >
            {sublabel}
          </Typography>
        )}
      </Box>
    );
  }
  
  // Linear progress component
  return (
    <Box sx={{ width: '100%', ...sx }} {...rest}>
      {label && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
          <Typography variant="body2" fontWeight={600} color="text.primary">
            {label}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {value}/{max}
          </Typography>
        </Box>
      )}
      
      <Box sx={{ position: 'relative' }}>
        <LinearProgress
          variant="determinate"
          value={100}
          sx={{
            height: componentSize,
            borderRadius: componentSize,
            backgroundColor: alpha(themeColor.main, 0.1),
            '& .MuiLinearProgress-bar': {
              borderRadius: componentSize,
            },
          }}
        />
        <LinearProgress
          variant="determinate"
          value={animatedValue}
          sx={{
            height: componentSize,
            borderRadius: componentSize,
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            backgroundColor: 'transparent',
            '& .MuiLinearProgress-bar': {
              borderRadius: componentSize,
              background: theme.palette.gradients[color] || `linear-gradient(90deg, ${themeColor.main} 0%, ${themeColor.light} 100%)`,
              boxShadow: `0 2px 8px ${alpha(themeColor.main, 0.3)}`,
            },
          }}
        />
        
        {showPercentage && (
          <Typography
            variant="caption"
            fontWeight="bold"
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              color: 'white',
              textShadow: '0 1px 2px rgba(0,0,0,0.2)',
              fontSize: componentSize * 0.6,
            }}
          >
            {animatedValue}%
          </Typography>
        )}
      </Box>
      
      {sublabel && (
        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
          {sublabel}
        </Typography>
      )}
    </Box>
  );
};

export default AnimatedProgress;