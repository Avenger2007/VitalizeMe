import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  Grid, 
  Slider,
  Button,
  IconButton,
  Tooltip,
  useTheme,
  CircularProgress,
  Divider,
  Paper,
  ToggleButtonGroup,
  ToggleButton,
  alpha
} from '@mui/material';
import { 
  MonitorHeart as HeartIcon,
  Speed as SpeedIcon,
  Opacity as OpacityIcon,
  Bolt as BoltIcon,
  Favorite as FavoriteIcon,
  Refresh as RefreshIcon,
  Info as InfoIcon,
  BarChart as BarChartIcon,
  Timeline as TimelineIcon,
  DonutLarge as DonutLargeIcon
} from '@mui/icons-material';
import { useUserData } from '../../context/UserDataContext';
import { Radar, Doughnut, Line } from 'react-chartjs-2';
// Import our Chart.js configuration
import '../../../src/utils/chartConfig';

// This component provides a comprehensive biometric analysis with interactive visualizations
// It includes a unique "Vitality Score" that aggregates multiple health metrics

const BiometricAnalysis = () => {
  const theme = useTheme();
  const { userProfile } = useUserData();
  
  const [loading, setLoading] = useState(true);
  const [vitalityScore, setVitalityScore] = useState(0);
  const [biometricData, setBiometricData] = useState(null);
  const [chartType, setChartType] = useState('radar');
  const [timeRange, setTimeRange] = useState('week');
  
  // Simulate fetching biometric data
  useEffect(() => {
    const fetchBiometricData = () => {
      setLoading(true);
      
      // Simulate API delay
      setTimeout(() => {
        // Generate simulated biometric data
        const data = {
          vitalityScore: 78,
          metrics: {
            cardioFitness: 82,
            metabolicHealth: 75,
            sleepQuality: 68,
            stressLevel: 62,
            immuneFunction: 79,
            hydrationStatus: 71,
            muscularHealth: 80,
            energyBalance: 76
          },
          trends: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            cardioFitness: [80, 81, 79, 82, 83, 81, 82],
            metabolicHealth: [73, 74, 76, 75, 74, 76, 75],
            sleepQuality: [65, 70, 72, 68, 65, 70, 68],
            stressLevel: [65, 60, 58, 62, 65, 60, 62],
            immuneFunction: [78, 79, 80, 79, 78, 80, 79],
            hydrationStatus: [68, 70, 72, 73, 70, 72, 71],
            muscularHealth: [79, 80, 81, 80, 79, 81, 80],
            energyBalance: [75, 76, 77, 76, 75, 77, 76]
          },
          insights: [
            {
              metric: 'sleepQuality',
              insight: 'Your sleep quality is below optimal levels. Consider establishing a more consistent sleep schedule.',
              recommendation: 'Aim for 7-8 hours of sleep at consistent times. Reduce screen time 1 hour before bed.'
            },
            {
              metric: 'stressLevel',
              insight: 'Your stress levels are elevated compared to your baseline.',
              recommendation: 'Incorporate 10-15 minutes of mindfulness or meditation daily.'
            },
            {
              metric: 'hydrationStatus',
              insight: 'Your hydration status could be improved for optimal performance.',
              recommendation: 'Increase water intake by 500ml, especially in the morning and before workouts.'
            }
          ]
        };
        
        setBiometricData(data);
        setVitalityScore(data.vitalityScore);
        setLoading(false);
      }, 1500);
    };
    
    fetchBiometricData();
  }, [userProfile, timeRange]);
  
  const handleChartTypeChange = (event, newType) => {
    if (newType !== null) {
      setChartType(newType);
    }
  };
  
  const handleTimeRangeChange = (event, newRange) => {
    if (newRange !== null) {
      setTimeRange(newRange);
      setLoading(true);
      // Simulate fetching new data for the selected time range
      setTimeout(() => setLoading(false), 1000);
    }
  };
  
  const refreshData = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };
  
  // Prepare radar chart data
  const radarData = biometricData ? {
    labels: [
      'Cardio Fitness',
      'Metabolic Health',
      'Sleep Quality',
      'Stress Management',
      'Immune Function',
      'Hydration Status',
      'Muscular Health',
      'Energy Balance'
    ],
    datasets: [
      {
        label: 'Your Metrics',
        data: [
          biometricData.metrics.cardioFitness,
          biometricData.metrics.metabolicHealth,
          biometricData.metrics.sleepQuality,
          100 - biometricData.metrics.stressLevel, // Invert stress level (lower is better)
          biometricData.metrics.immuneFunction,
          biometricData.metrics.hydrationStatus,
          biometricData.metrics.muscularHealth,
          biometricData.metrics.energyBalance
        ],
        backgroundColor: alpha(theme.palette.primary.main, 0.2),
        borderColor: theme.palette.primary.main,
        borderWidth: 2,
        pointBackgroundColor: theme.palette.primary.main,
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: theme.palette.primary.main
      },
      {
        label: 'Optimal Range',
        data: [85, 85, 85, 85, 85, 85, 85, 85],
        backgroundColor: alpha(theme.palette.secondary.main, 0.1),
        borderColor: alpha(theme.palette.secondary.main, 0.5),
        borderWidth: 1,
        pointBackgroundColor: alpha(theme.palette.secondary.main, 0.7),
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: theme.palette.secondary.main
      }
    ]
  } : null;
  
  // Prepare doughnut chart data
  const doughnutData = biometricData ? {
    labels: [
      'Cardio Fitness',
      'Metabolic Health',
      'Sleep Quality',
      'Stress Management',
      'Immune Function',
      'Hydration Status',
      'Muscular Health',
      'Energy Balance'
    ],
    datasets: [
      {
        data: [
          biometricData.metrics.cardioFitness,
          biometricData.metrics.metabolicHealth,
          biometricData.metrics.sleepQuality,
          100 - biometricData.metrics.stressLevel,
          biometricData.metrics.immuneFunction,
          biometricData.metrics.hydrationStatus,
          biometricData.metrics.muscularHealth,
          biometricData.metrics.energyBalance
        ],
        backgroundColor: [
          theme.palette.primary.main,
          theme.palette.secondary.main,
          theme.palette.success.main,
          theme.palette.info.main,
          theme.palette.warning.main,
          theme.palette.error.main,
          '#9c27b0', // purple
          '#009688' // teal
        ],
        borderWidth: 1,
        borderColor: theme.palette.background.paper
      }
    ]
  } : null;
  
  // Prepare line chart data for trends
  const lineData = biometricData ? {
    labels: biometricData.trends.labels,
    datasets: [
      {
        label: 'Cardio Fitness',
        data: biometricData.trends.cardioFitness,
        borderColor: theme.palette.primary.main,
        backgroundColor: alpha(theme.palette.primary.main, 0.1),
        tension: 0.4,
        fill: false
      },
      {
        label: 'Sleep Quality',
        data: biometricData.trends.sleepQuality,
        borderColor: theme.palette.success.main,
        backgroundColor: alpha(theme.palette.success.main, 0.1),
        tension: 0.4,
        fill: false
      },
      {
        label: 'Stress Level',
        data: biometricData.trends.stressLevel.map(value => 100 - value), // Invert stress level
        borderColor: theme.palette.info.main,
        backgroundColor: alpha(theme.palette.info.main, 0.1),
        tension: 0.4,
        fill: false
      },
      {
        label: 'Hydration Status',
        data: biometricData.trends.hydrationStatus,
        borderColor: theme.palette.error.main,
        backgroundColor: alpha(theme.palette.error.main, 0.1),
        tension: 0.4,
        fill: false
      }
    ]
  } : null;
  
  // Function to get color based on score
  const getScoreColor = (score) => {
    if (score >= 80) return theme.palette.success.main;
    if (score >= 70) return theme.palette.primary.main;
    if (score >= 60) return theme.palette.warning.main;
    return theme.palette.error.main;
  };
  
  // Function to get label based on score
  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 60) return 'Fair';
    return 'Needs Improvement';
  };

  return (
    <Card 
      sx={{ 
        mb: 4,
        borderRadius: 2,
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        overflow: 'hidden',
      }}
    >
      <Box 
        sx={{ 
          p: 3, 
          background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
          color: 'white',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: 'space-between',
          gap: 2
        }}
      >
        <Box>
          <Typography variant="h5" fontWeight={700} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <HeartIcon /> Biometric Analysis
          </Typography>
          <Typography variant="body2" sx={{ mt: 0.5, opacity: 0.9 }}>
            Comprehensive analysis of your health metrics and vitality indicators
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <ToggleButtonGroup
            value={timeRange}
            exclusive
            onChange={handleTimeRangeChange}
            aria-label="time range"
            size="small"
            sx={{ 
              bgcolor: alpha(theme.palette.background.paper, 0.1),
              '& .MuiToggleButton-root': {
                color: 'white',
                borderColor: alpha(theme.palette.background.paper, 0.2),
                '&.Mui-selected': {
                  bgcolor: alpha(theme.palette.background.paper, 0.2),
                  color: 'white',
                  '&:hover': {
                    bgcolor: alpha(theme.palette.background.paper, 0.3),
                  }
                },
                '&:hover': {
                  bgcolor: alpha(theme.palette.background.paper, 0.1),
                }
              }
            }}
          >
            <ToggleButton value="week" aria-label="week">
              Week
            </ToggleButton>
            <ToggleButton value="month" aria-label="month">
              Month
            </ToggleButton>
            <ToggleButton value="year" aria-label="year">
              Year
            </ToggleButton>
          </ToggleButtonGroup>
          
          <Tooltip title="Refresh data">
            <IconButton 
              onClick={refreshData}
              sx={{ 
                color: 'white',
                bgcolor: alpha(theme.palette.background.paper, 0.1),
                '&:hover': {
                  bgcolor: alpha(theme.palette.background.paper, 0.2),
                }
              }}
            >
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
      
      <CardContent sx={{ p: 3 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {/* Vitality Score */}
            <Grid item xs={12} md={3}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 3, 
                  height: '100%',
                  borderRadius: 2,
                  border: `1px solid ${theme.palette.divider}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  position: 'relative'
                }}
              >
                <Tooltip title="The Vitality Score is a proprietary metric that combines all your health indicators into a single value">
                  <IconButton 
                    size="small" 
                    sx={{ position: 'absolute', top: 8, right: 8 }}
                  >
                    <InfoIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Vitality Score
                </Typography>
                
                <Box 
                  sx={{ 
                    position: 'relative', 
                    width: 150, 
                    height: 150, 
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    my: 2
                  }}
                >
                  <CircularProgress 
                    variant="determinate" 
                    value={100} 
                    size={150} 
                    thickness={4}
                    sx={{ 
                      color: alpha(theme.palette.divider, 0.3),
                      position: 'absolute',
                    }}
                  />
                  <CircularProgress 
                    variant="determinate" 
                    value={vitalityScore} 
                    size={150} 
                    thickness={4}
                    sx={{ 
                      color: getScoreColor(vitalityScore),
                      position: 'absolute',
                    }}
                  />
                  <Box sx={{ position: 'absolute', textAlign: 'center' }}>
                    <Typography variant="h3" fontWeight={700} sx={{ color: getScoreColor(vitalityScore) }}>
                      {vitalityScore}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      out of 100
                    </Typography>
                  </Box>
                </Box>
                
                <Typography 
                  variant="subtitle1" 
                  sx={{ 
                    color: getScoreColor(vitalityScore),
                    fontWeight: 600,
                    px: 2,
                    py: 0.5,
                    borderRadius: 5,
                    bgcolor: alpha(getScoreColor(vitalityScore), 0.1),
                    display: 'inline-block'
                  }}
                >
                  {getScoreLabel(vitalityScore)}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                  Your score is {vitalityScore > 70 ? 'above' : 'below'} average for your demographic
                </Typography>
              </Paper>
            </Grid>
            
            {/* Biometric Visualization */}
            <Grid item xs={12} md={6}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 3, 
                  height: '100%',
                  borderRadius: 2,
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h6" fontWeight={600}>
                    Biometric Profile
                  </Typography>
                  
                  <ToggleButtonGroup
                    value={chartType}
                    exclusive
                    onChange={handleChartTypeChange}
                    aria-label="chart type"
                    size="small"
                  >
                    <ToggleButton value="radar" aria-label="radar chart">
                      <DonutLargeIcon fontSize="small" />
                    </ToggleButton>
                    <ToggleButton value="doughnut" aria-label="doughnut chart">
                      <BarChartIcon fontSize="small" />
                    </ToggleButton>
                    <ToggleButton value="line" aria-label="line chart">
                      <TimelineIcon fontSize="small" />
                    </ToggleButton>
                  </ToggleButtonGroup>
                </Box>
                
                <Box sx={{ height: 350, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {chartType === 'radar' && radarData && (
                    <Radar 
                      data={radarData} 
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                          r: {
                            angleLines: {
                              color: theme.palette.divider,
                            },
                            grid: {
                              color: theme.palette.divider,
                            },
                            pointLabels: {
                              font: {
                                size: 11,
                              },
                            },
                            suggestedMin: 0,
                            suggestedMax: 100,
                          },
                        },
                        plugins: {
                          legend: {
                            position: 'bottom',
                          },
                          tooltip: {
                            callbacks: {
                              label: function(context) {
                                return `${context.dataset.label}: ${context.raw}/100`;
                              }
                            }
                          }
                        },
                      }}
                    />
                  )}
                  
                  {chartType === 'doughnut' && doughnutData && (
                    <Doughnut 
                      data={doughnutData} 
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: '70%',
                        plugins: {
                          legend: {
                            position: 'right',
                            labels: {
                              boxWidth: 15,
                              padding: 15,
                              font: {
                                size: 11,
                              },
                            },
                          },
                          tooltip: {
                            callbacks: {
                              label: function(context) {
                                return `${context.label}: ${context.raw}/100`;
                              }
                            }
                          }
                        },
                      }}
                    />
                  )}
                  
                  {chartType === 'line' && lineData && (
                    <Line 
                      data={lineData} 
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                          y: {
                            beginAtZero: false,
                            min: 50,
                            max: 100,
                            grid: {
                              color: theme.palette.divider,
                            },
                          },
                          x: {
                            grid: {
                              display: false,
                            },
                          },
                        },
                        plugins: {
                          legend: {
                            position: 'bottom',
                            labels: {
                              boxWidth: 15,
                              padding: 15,
                              font: {
                                size: 11,
                              },
                            },
                          },
                        },
                      }}
                    />
                  )}
                </Box>
              </Paper>
            </Grid>
            
            {/* Key Insights */}
            <Grid item xs={12} md={3}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 3, 
                  height: '100%',
                  borderRadius: 2,
                  border: `1px solid ${theme.palette.divider}`,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Key Insights
                </Typography>
                
                <Box sx={{ mt: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {biometricData && biometricData.insights.map((insight, index) => (
                    <Box 
                      key={index}
                      sx={{ 
                        p: 2, 
                        borderRadius: 2, 
                        bgcolor: alpha(theme.palette.primary.main, 0.05),
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                      }}
                    >
                      <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                        {insight.metric === 'sleepQuality' && 'Sleep Quality'}
                        {insight.metric === 'stressLevel' && 'Stress Management'}
                        {insight.metric === 'hydrationStatus' && 'Hydration Status'}
                      </Typography>
                      
                      <Typography variant="body2" paragraph sx={{ mb: 1 }}>
                        {insight.insight}
                      </Typography>
                      
                      <Typography variant="body2" color="primary" sx={{ fontWeight: 500 }}>
                        Recommendation: {insight.recommendation}
                      </Typography>
                    </Box>
                  ))}
                </Box>
                
                <Button 
                  variant="outlined" 
                  color="primary" 
                  sx={{ mt: 'auto', alignSelf: 'center' }}
                >
                  View Detailed Report
                </Button>
              </Paper>
            </Grid>
            
            {/* Individual Metrics */}
            <Grid item xs={12}>
              <Paper 
                elevation={0} 
                sx={{ 
                  p: 3, 
                  borderRadius: 2,
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Individual Metrics
                </Typography>
                
                <Grid container spacing={3} sx={{ mt: 1 }}>
                  {biometricData && Object.entries(biometricData.metrics).map(([key, value]) => (
                    <Grid item xs={12} sm={6} md={3} key={key}>
                      <Box sx={{ mb: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Typography variant="body2" fontWeight={500}>
                            {key === 'cardioFitness' && 'Cardio Fitness'}
                            {key === 'metabolicHealth' && 'Metabolic Health'}
                            {key === 'sleepQuality' && 'Sleep Quality'}
                            {key === 'stressLevel' && 'Stress Level'}
                            {key === 'immuneFunction' && 'Immune Function'}
                            {key === 'hydrationStatus' && 'Hydration Status'}
                            {key === 'muscularHealth' && 'Muscular Health'}
                            {key === 'energyBalance' && 'Energy Balance'}
                          </Typography>
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              fontWeight: 600, 
                              color: getScoreColor(key === 'stressLevel' ? 100 - value : value)
                            }}
                          >
                            {key === 'stressLevel' ? 100 - value : value}/100
                          </Typography>
                        </Box>
                        
                        <Slider
                          value={key === 'stressLevel' ? 100 - value : value}
                          aria-label={key}
                          valueLabelDisplay="off"
                          sx={{
                            color: getScoreColor(key === 'stressLevel' ? 100 - value : value),
                            height: 8,
                            '& .MuiSlider-thumb': {
                              display: 'none',
                            },
                            '& .MuiSlider-track': {
                              border: 'none',
                            },
                          }}
                          disabled
                        />
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            </Grid>
          </Grid>
        )}
      </CardContent>
    </Card>
  );
};

export default BiometricAnalysis;