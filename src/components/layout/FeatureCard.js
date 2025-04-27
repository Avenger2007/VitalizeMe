import React from 'react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  Typography, 
  Box, 
  IconButton, 
  Avatar, 
  useTheme, 
  alpha,
  Divider,
  Tooltip
} from '@mui/material';
import { MoreVert as MoreVertIcon } from '@mui/icons-material';

/**
 * A reusable enhanced card component for feature sections
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.icon - Icon to display in the avatar
 * @param {string} props.title - Card title
 * @param {string} props.subtitle - Optional subtitle
 * @param {React.ReactNode} props.action - Optional action component to display in header
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.gradientColor - Primary color for gradient (primary, secondary, success, etc.)
 * @param {boolean} props.elevation - Whether to show elevation effect on hover
 * @param {Object} props.sx - Additional styles
 */
const FeatureCard = ({ 
  icon, 
  title, 
  subtitle, 
  action, 
  children, 
  gradientColor = 'primary',
  elevation = true,
  sx = {},
  ...rest
}) => {
  const theme = useTheme();
  
  // Get the color from theme based on gradientColor prop
  const getColor = () => {
    switch (gradientColor) {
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
  
  const color = getColor();
  
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'visible',
        borderRadius: 3,
        transition: 'all 0.3s ease',
        boxShadow: elevation ? `0 6px 20px ${alpha(color.main, 0.08)}` : 'none',
        border: `1px solid ${alpha(color.main, 0.1)}`,
        '&:hover': elevation ? {
          transform: 'translateY(-5px)',
          boxShadow: `0 12px 30px ${alpha(color.main, 0.12)}`,
        } : {},
        ...sx
      }}
      {...rest}
    >
      {/* Decorative gradient element */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          background: theme.palette.gradients[gradientColor] || theme.palette.gradients.primary,
          borderTopLeftRadius: 'inherit',
          borderTopRightRadius: 'inherit',
        }}
      />
      
      <CardHeader
        avatar={
          icon ? (
            <Avatar
              sx={{
                bgcolor: alpha(color.main, 0.1),
                color: color.main,
                boxShadow: `0 4px 12px ${alpha(color.main, 0.2)}`,
              }}
            >
              {icon}
            </Avatar>
          ) : null
        }
        title={
          <Typography variant="h6" fontWeight={600} sx={{ lineHeight: 1.4 }}>
            {title}
          </Typography>
        }
        subheader={
          subtitle ? (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {subtitle}
            </Typography>
          ) : null
        }
        action={
          action || (
            <Tooltip title="More options">
              <IconButton size="small">
                <MoreVertIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )
        }
        sx={{
          pt: 3,
          pb: subtitle ? 1.5 : 1,
          '& .MuiCardHeader-action': {
            margin: 0,
            alignSelf: 'center',
          },
        }}
      />
      
      {subtitle && <Divider sx={{ opacity: 0.6, mx: 3 }} />}
      
      <CardContent sx={{ pt: subtitle ? 2 : 0, pb: 3, px: 3, flexGrow: 1 }}>
        {children}
      </CardContent>
    </Card>
  );
};

export default FeatureCard;