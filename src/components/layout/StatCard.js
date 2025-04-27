import React from 'react';
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  useTheme, 
  alpha,
  Tooltip,
  IconButton
} from '@mui/material';
import { 
  TrendingUp as TrendingUpIcon, 
  TrendingDown as TrendingDownIcon,
  TrendingFlat as TrendingFlatIcon,
  Info as InfoIcon
} from '@mui/icons-material';

/**
 * A visually appealing stat card component for displaying metrics
 * 
 * @param {Object} props
 * @param {string} props.title - Card title
 * @param {string|number} props.value - Main value to display
 * @param {string} props.unit - Optional unit (kg, kcal, etc.)
 * @param {React.ReactNode} props.icon - Icon to display
 * @param {string} props.color - Color theme (primary, secondary, etc.)
 * @param {number} props.change - Percentage change (positive or negative)
 * @param {string} props.changeLabel - Label for the change (e.g., "vs last week")
 * @param {string} props.tooltip - Optional tooltip text
 * @param {Object} props.sx - Additional styles
 */
const StatCard = ({
  title,
  value,
  unit,
  icon,
  color = 'primary',
  change,
  changeLabel,
  tooltip,
  sx = {},
  ...rest
}) => {
  const theme = useTheme();
  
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
  
  // Determine trend icon and color based on change value
  const getTrendInfo = () => {
    if (!change && change !== 0) return null;
    
    if (change > 0) {
      return {
        icon: <TrendingUpIcon fontSize="small" />,
        color: theme.palette.success.main,
        text: `+${change}%`
      };
    } else if (change < 0) {
      return {
        icon: <TrendingDownIcon fontSize="small" />,
        color: theme.palette.error.main,
        text: `${change}%`
      };
    } else {
      return {
        icon: <TrendingFlatIcon fontSize="small" />,
        color: theme.palette.info.main,
        text: `${change}%`
      };
    }
  };
  
  const trend = getTrendInfo();
  
  return (
    <Card
      sx={{
        height: '100%',
        borderRadius: 3,
        position: 'relative',
        overflow: 'visible',
        transition: 'all 0.3s ease',
        background: `linear-gradient(135deg, ${alpha(themeColor.main, 0.03)} 0%, ${alpha(themeColor.main, 0.08)} 100%)`,
        border: `1px solid ${alpha(themeColor.main, 0.1)}`,
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: `0 12px 24px ${alpha(themeColor.main, 0.1)}`,
        },
        ...sx
      }}
      {...rest}
    >
      <CardContent sx={{ p: 3, position: 'relative' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography variant="subtitle2" color="text.secondary" fontWeight={500}>
            {title}
          </Typography>
          
          {tooltip && (
            <Tooltip title={tooltip} arrow placement="top">
              <IconButton size="small" sx={{ p: 0.5, ml: 1 }}>
                <InfoIcon fontSize="small" color="action" />
              </IconButton>
            </Tooltip>
          )}
          
          {icon && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
                borderRadius: '50%',
                backgroundColor: alpha(themeColor.main, 0.1),
                color: themeColor.main,
                boxShadow: `0 4px 12px ${alpha(themeColor.main, 0.2)}`,
              }}
            >
              {icon}
            </Box>
          )}
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'baseline' }}>
          <Typography 
            variant="h4" 
            component="div" 
            fontWeight={700}
            sx={{ 
              color: themeColor.main,
              textShadow: `0 2px 4px ${alpha(themeColor.main, 0.2)}`,
            }}
          >
            {value}
          </Typography>
          
          {unit && (
            <Typography 
              variant="subtitle1" 
              component="span" 
              color="text.secondary"
              sx={{ ml: 0.5 }}
            >
              {unit}
            </Typography>
          )}
        </Box>
        
        {trend && (
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              mt: 1.5,
              color: trend.color,
            }}
          >
            {trend.icon}
            <Typography 
              variant="body2" 
              component="span" 
              fontWeight={600}
              sx={{ ml: 0.5, color: trend.color }}
            >
              {trend.text}
            </Typography>
            
            {changeLabel && (
              <Typography 
                variant="caption" 
                component="span" 
                color="text.secondary"
                sx={{ ml: 0.5 }}
              >
                {changeLabel}
              </Typography>
            )}
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;