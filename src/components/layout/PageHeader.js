import React from 'react';
import { 
  Box, 
  Typography, 
  Breadcrumbs, 
  Link, 
  Button, 
  useTheme, 
  alpha,
  useMediaQuery,
  Chip,
  Divider
} from '@mui/material';
import { 
  NavigateNext as NavigateNextIcon,
  ArrowBack as ArrowBackIcon
} from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';

/**
 * A modern page header component with breadcrumbs and actions
 * 
 * @param {Object} props
 * @param {string} props.title - Page title
 * @param {string} props.subtitle - Optional subtitle
 * @param {Array} props.breadcrumbs - Array of breadcrumb objects { label, path }
 * @param {React.ReactNode} props.icon - Optional icon to display next to title
 * @param {React.ReactNode} props.actions - Optional action buttons
 * @param {boolean} props.backButton - Whether to show a back button
 * @param {string} props.backPath - Path to navigate to when back button is clicked
 * @param {string} props.status - Optional status chip (success, warning, error, etc.)
 * @param {string} props.statusText - Text for the status chip
 * @param {Object} props.sx - Additional styles
 */
const PageHeader = ({
  title,
  subtitle,
  breadcrumbs = [],
  icon,
  actions,
  backButton = false,
  backPath,
  status,
  statusText,
  sx = {},
  ...rest
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  
  // Get color for status chip
  const getStatusColor = () => {
    switch (status) {
      case 'success':
        return {
          bg: alpha(theme.palette.success.main, 0.1),
          color: theme.palette.success.main,
          border: alpha(theme.palette.success.main, 0.2)
        };
      case 'warning':
        return {
          bg: alpha(theme.palette.warning.main, 0.1),
          color: theme.palette.warning.main,
          border: alpha(theme.palette.warning.main, 0.2)
        };
      case 'error':
        return {
          bg: alpha(theme.palette.error.main, 0.1),
          color: theme.palette.error.main,
          border: alpha(theme.palette.error.main, 0.2)
        };
      case 'info':
        return {
          bg: alpha(theme.palette.info.main, 0.1),
          color: theme.palette.info.main,
          border: alpha(theme.palette.info.main, 0.2)
        };
      default:
        return {
          bg: alpha(theme.palette.primary.main, 0.1),
          color: theme.palette.primary.main,
          border: alpha(theme.palette.primary.main, 0.2)
        };
    }
  };
  
  const statusColor = status ? getStatusColor() : null;
  
  const handleBack = () => {
    if (backPath) {
      navigate(backPath);
    } else {
      navigate(-1);
    }
  };
  
  return (
    <Box 
      sx={{ 
        mb: 4,
        ...sx 
      }}
      {...rest}
    >
      {/* Breadcrumbs */}
      {breadcrumbs.length > 0 && (
        <Breadcrumbs 
          separator={<NavigateNextIcon fontSize="small" />} 
          aria-label="breadcrumb"
          sx={{ mb: 2 }}
        >
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            
            return isLast ? (
              <Typography 
                key={crumb.label} 
                color="text.primary" 
                variant="body2"
                fontWeight={500}
              >
                {crumb.label}
              </Typography>
            ) : (
              <Link
                key={crumb.label}
                component={RouterLink}
                to={crumb.path}
                color="text.secondary"
                variant="body2"
                sx={{ 
                  textDecoration: 'none',
                  '&:hover': {
                    textDecoration: 'underline',
                  }
                }}
              >
                {crumb.label}
              </Link>
            );
          })}
        </Breadcrumbs>
      )}
      
      {/* Header content */}
      <Box 
        sx={{ 
          display: 'flex', 
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'space-between',
          alignItems: isMobile ? 'flex-start' : 'center',
          gap: 2
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {backButton && (
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={handleBack}
              sx={{ 
                mr: 2,
                color: theme.palette.text.secondary,
                '&:hover': {
                  backgroundColor: alpha(theme.palette.primary.main, 0.05),
                }
              }}
            >
              Back
            </Button>
          )}
          
          {icon && (
            <Box 
              sx={{ 
                mr: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 48,
                height: 48,
                borderRadius: '12px',
                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                color: theme.palette.primary.main
              }}
            >
              {icon}
            </Box>
          )}
          
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
              <Typography 
                variant="h4" 
                component="h1" 
                fontWeight={700}
                sx={{ 
                  color: theme.palette.text.primary,
                  lineHeight: 1.2
                }}
              >
                {title}
              </Typography>
              
              {status && statusText && (
                <Chip 
                  label={statusText}
                  size="small"
                  sx={{
                    backgroundColor: statusColor.bg,
                    color: statusColor.color,
                    fontWeight: 600,
                    border: `1px solid ${statusColor.border}`,
                    height: 24,
                    ml: 1
                  }}
                />
              )}
            </Box>
            
            {subtitle && (
              <Typography 
                variant="body1" 
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                {subtitle}
              </Typography>
            )}
          </Box>
        </Box>
        
        {actions && (
          <Box 
            sx={{ 
              display: 'flex', 
              gap: 1,
              mt: isMobile ? 1 : 0,
              alignSelf: isMobile ? 'flex-end' : 'center'
            }}
          >
            {actions}
          </Box>
        )}
      </Box>
      
      <Divider sx={{ mt: 3, opacity: 0.6 }} />
    </Box>
  );
};

export default PageHeader;