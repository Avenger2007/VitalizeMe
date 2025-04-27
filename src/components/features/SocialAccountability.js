import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  Avatar, 
  Button, 
  Chip,
  IconButton,
  Divider,
  Grid,
  Paper,
  TextField,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  AvatarGroup,
  Badge,
  Tab,
  Tabs,
  useTheme,
  alpha
} from '@mui/material';
import { 
  People as PeopleIcon,
  EmojiEvents as EmojiEventsIcon,
  AddCircle as AddCircleIcon,
  Send as SendIcon,
  ThumbUp as ThumbUpIcon,
  Comment as CommentIcon,
  Share as ShareIcon,
  MoreVert as MoreVertIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  DirectionsRun as DirectionsRunIcon,
  FitnessCenter as FitnessCenterIcon,
  Restaurant as RestaurantIcon,
  MonitorWeight as MonitorWeightIcon,
  LocalFireDepartment as FireIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon,
  Add as AddIcon
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { styled } from '@mui/material/styles';

// This component creates a social accountability system where users can connect with others,
// join challenges, share achievements, and motivate each other

// Styled Badge for online status
const OnlineBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: '#44b700',
    color: '#44b700',
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      animation: 'ripple 1.2s infinite ease-in-out',
      border: '1px solid currentColor',
      content: '""',
    },
  },
  '@keyframes ripple': {
    '0%': {
      transform: 'scale(.8)',
      opacity: 1,
    },
    '100%': {
      transform: 'scale(2.4)',
      opacity: 0,
    },
  },
}));

const SocialAccountability = () => {
  const theme = useTheme();
  const { currentUser } = useAuth();
  
  const [tabValue, setTabValue] = useState(0);
  const [challenges, setChallenges] = useState([]);
  const [buddies, setBuddies] = useState([]);
  const [feed, setFeed] = useState([]);
  const [newPost, setNewPost] = useState('');
  
  // Simulate fetching data
  useEffect(() => {
    // Simulate challenges data
    const challengesData = [
      {
        id: 1,
        title: '30-Day Fitness Challenge',
        description: 'Complete a workout every day for 30 days',
        category: 'fitness',
        participants: 128,
        progress: 70,
        daysLeft: 9,
        joined: true,
        members: [
          { id: 1, name: 'Sarah J.', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
          { id: 2, name: 'Michael T.', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
          { id: 3, name: 'Emma W.', avatar: 'https://randomuser.me/api/portraits/women/17.jpg' },
          { id: 4, name: 'David K.', avatar: 'https://randomuser.me/api/portraits/men/11.jpg' },
          { id: 5, name: 'Lisa M.', avatar: 'https://randomuser.me/api/portraits/women/67.jpg' }
        ]
      },
      {
        id: 2,
        title: 'Hydration Heroes',
        description: 'Drink 2.5L of water daily for 14 days',
        category: 'nutrition',
        participants: 95,
        progress: 50,
        daysLeft: 7,
        joined: true,
        members: [
          { id: 6, name: 'Robert J.', avatar: 'https://randomuser.me/api/portraits/men/67.jpg' },
          { id: 7, name: 'Jennifer L.', avatar: 'https://randomuser.me/api/portraits/women/22.jpg' },
          { id: 8, name: 'Thomas B.', avatar: 'https://randomuser.me/api/portraits/men/34.jpg' },
          { id: 9, name: 'Sophia R.', avatar: 'https://randomuser.me/api/portraits/women/45.jpg' }
        ]
      },
      {
        id: 3,
        title: 'Protein Power',
        description: 'Meet your daily protein goals for 21 days',
        category: 'nutrition',
        participants: 76,
        progress: 0,
        daysLeft: 21,
        joined: false,
        members: [
          { id: 10, name: 'Chris H.', avatar: 'https://randomuser.me/api/portraits/men/62.jpg' },
          { id: 11, name: 'Amanda P.', avatar: 'https://randomuser.me/api/portraits/women/90.jpg' },
          { id: 12, name: 'Kevin M.', avatar: 'https://randomuser.me/api/portraits/men/42.jpg' }
        ]
      },
      {
        id: 4,
        title: 'Weight Loss Warriors',
        description: 'Lose 5% of your body weight in 60 days',
        category: 'weight',
        participants: 204,
        progress: 0,
        daysLeft: 60,
        joined: false,
        members: [
          { id: 13, name: 'Nicole S.', avatar: 'https://randomuser.me/api/portraits/women/57.jpg' },
          { id: 14, name: 'Brian T.', avatar: 'https://randomuser.me/api/portraits/men/17.jpg' },
          { id: 15, name: 'Rachel K.', avatar: 'https://randomuser.me/api/portraits/women/63.jpg' },
          { id: 16, name: 'Jason L.', avatar: 'https://randomuser.me/api/portraits/men/52.jpg' },
          { id: 17, name: 'Michelle W.', avatar: 'https://randomuser.me/api/portraits/women/37.jpg' }
        ]
      }
    ];
    
    // Simulate buddies data
    const buddiesData = [
      {
        id: 1,
        name: 'Sarah Johnson',
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        status: 'online',
        lastActive: 'Now',
        stats: {
          workouts: 24,
          streak: 8,
          achievements: 12
        },
        compatibility: 92
      },
      {
        id: 2,
        name: 'Michael Thompson',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        status: 'online',
        lastActive: 'Now',
        stats: {
          workouts: 18,
          streak: 5,
          achievements: 9
        },
        compatibility: 85
      },
      {
        id: 3,
        name: 'Emma Wilson',
        avatar: 'https://randomuser.me/api/portraits/women/17.jpg',
        status: 'offline',
        lastActive: '2h ago',
        stats: {
          workouts: 31,
          streak: 12,
          achievements: 15
        },
        compatibility: 78
      },
      {
        id: 4,
        name: 'David Kim',
        avatar: 'https://randomuser.me/api/portraits/men/11.jpg',
        status: 'offline',
        lastActive: '5h ago',
        stats: {
          workouts: 15,
          streak: 3,
          achievements: 7
        },
        compatibility: 73
      }
    ];
    
    // Simulate feed data
    const feedData = [
      {
        id: 1,
        user: {
          id: 1,
          name: 'Sarah Johnson',
          avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
        },
        type: 'workout',
        content: 'Just completed a 5K run in 28 minutes! 🏃‍♀️ Feeling great and on track with my training plan.',
        image: 'https://images.unsplash.com/photo-1571008887538-b36bb32f4571',
        timestamp: '35 minutes ago',
        likes: 12,
        comments: 3,
        liked: false,
        metrics: {
          distance: '5 km',
          time: '28:12',
          calories: 320
        }
      },
      {
        id: 2,
        user: {
          id: 2,
          name: 'Michael Thompson',
          avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
        },
        type: 'achievement',
        content: 'Just earned the "Protein Perfect" badge for hitting my protein goals 7 days in a row! 💪',
        image: null,
        timestamp: '2 hours ago',
        likes: 8,
        comments: 2,
        liked: true,
        achievement: {
          name: 'Protein Perfect',
          icon: <RestaurantIcon />,
          description: 'Hit your protein goals for 7 consecutive days'
        }
      },
      {
        id: 3,
        user: {
          id: 3,
          name: 'Emma Wilson',
          avatar: 'https://randomuser.me/api/portraits/women/17.jpg'
        },
        type: 'meal',
        content: 'Meal prepped for the week! High protein, balanced macros, and delicious flavors to keep me on track.',
        image: 'https://images.unsplash.com/photo-1547592180-85f173990554',
        timestamp: '5 hours ago',
        likes: 15,
        comments: 4,
        liked: false,
        metrics: {
          calories: 450,
          protein: '35g',
          carbs: '40g',
          fat: '15g'
        }
      },
      {
        id: 4,
        user: {
          id: 0, // Current user
          name: currentUser?.name || 'You',
          avatar: currentUser?.profilePicture || 'https://randomuser.me/api/portraits/lego/1.jpg'
        },
        type: 'challenge',
        content: "I've joined the 30-Day Fitness Challenge! Who else is in? Let's motivate each other! 💯",
        image: null,
        timestamp: '1 day ago',
        likes: 7,
        comments: 2,
        liked: false,
        challenge: {
          id: 1,
          title: '30-Day Fitness Challenge',
          participants: 128
        }
      }
    ];
    
    setChallenges(challengesData);
    setBuddies(buddiesData);
    setFeed(feedData);
  }, [currentUser]);
  
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  
  const handlePostSubmit = () => {
    if (!newPost.trim()) return;
    
    const newPostObj = {
      id: feed.length + 1,
      user: {
        id: 0, // Current user
        name: currentUser?.name || 'You',
        avatar: currentUser?.profilePicture || 'https://randomuser.me/api/portraits/lego/1.jpg'
      },
      type: 'status',
      content: newPost,
      image: null,
      timestamp: 'Just now',
      likes: 0,
      comments: 0,
      liked: false
    };
    
    setFeed([newPostObj, ...feed]);
    setNewPost('');
  };
  
  const handleLikePost = (postId) => {
    setFeed(feed.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          liked: !post.liked,
          likes: post.liked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };
  
  const handleJoinChallenge = (challengeId) => {
    setChallenges(challenges.map(challenge => {
      if (challenge.id === challengeId) {
        return {
          ...challenge,
          joined: true,
          participants: challenge.participants + 1
        };
      }
      return challenge;
    }));
  };
  
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'fitness':
        return <FitnessCenterIcon />;
      case 'nutrition':
        return <RestaurantIcon />;
      case 'weight':
        return <MonitorWeightIcon />;
      default:
        return <DirectionsRunIcon />;
    }
  };
  
  const getPostIcon = (type) => {
    switch (type) {
      case 'workout':
        return <DirectionsRunIcon />;
      case 'meal':
        return <RestaurantIcon />;
      case 'achievement':
        return <EmojiEventsIcon />;
      case 'challenge':
        return <PeopleIcon />;
      default:
        return null;
    }
  };

  return (
    <Card 
      sx={{ 
        mb: 4,
        borderRadius: 2,
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      }}
    >
      <Box 
        sx={{ 
          p: 2, 
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${theme.palette.divider}`
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar 
            sx={{ 
              bgcolor: theme.palette.secondary.main,
              mr: 2
            }}
          >
            <PeopleIcon />
          </Avatar>
          <Box>
            <Typography variant="h6" fontWeight={600}>
              Social Accountability
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Connect, challenge, and motivate each other
            </Typography>
          </Box>
        </Box>
        
        <Box>
          <IconButton size="small" sx={{ mr: 1 }}>
            <SearchIcon />
          </IconButton>
          <IconButton size="small">
            <FilterListIcon />
          </IconButton>
        </Box>
      </Box>
      
      <Tabs
        value={tabValue}
        onChange={handleTabChange}
        variant="fullWidth"
        sx={{
          borderBottom: `1px solid ${theme.palette.divider}`,
          '& .MuiTab-root': {
            textTransform: 'none',
            fontWeight: 600,
            py: 1.5
          }
        }}
      >
        <Tab label="Activity Feed" />
        <Tab label="Challenges" />
        <Tab label="Accountability Buddies" />
      </Tabs>
      
      <CardContent sx={{ p: 0 }}>
        {/* Activity Feed Tab */}
        {tabValue === 0 && (
          <Box>
            {/* New Post Input */}
            <Box sx={{ p: 2, borderBottom: `1px solid ${theme.palette.divider}` }}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Avatar src={currentUser?.profilePicture || 'https://randomuser.me/api/portraits/lego/1.jpg'} />
                <TextField
                  fullWidth
                  placeholder="Share your progress or thoughts..."
                  variant="outlined"
                  size="small"
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  InputProps={{
                    endAdornment: (
                      <Button
                        variant="contained"
                        color="primary"
                        size="small"
                        endIcon={<SendIcon />}
                        disabled={!newPost.trim()}
                        onClick={handlePostSubmit}
                        sx={{ borderRadius: 4 }}
                      >
                        Post
                      </Button>
                    ),
                  }}
                />
              </Box>
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                <Button 
                  size="small" 
                  startIcon={<DirectionsRunIcon />}
                  sx={{ textTransform: 'none' }}
                >
                  Workout
                </Button>
                <Button 
                  size="small" 
                  startIcon={<RestaurantIcon />}
                  sx={{ textTransform: 'none' }}
                >
                  Meal
                </Button>
                <Button 
                  size="small" 
                  startIcon={<MonitorWeightIcon />}
                  sx={{ textTransform: 'none' }}
                >
                  Progress
                </Button>
                <Button 
                  size="small" 
                  startIcon={<EmojiEventsIcon />}
                  sx={{ textTransform: 'none' }}
                >
                  Achievement
                </Button>
              </Box>
            </Box>
            
            {/* Feed Posts */}
            <List sx={{ p: 0 }}>
              {feed.map((post) => (
                <React.Fragment key={post.id}>
                  <ListItem 
                    alignItems="flex-start" 
                    sx={{ 
                      px: 2, 
                      py: 2,
                      flexDirection: 'column',
                      '&:hover': {
                        bgcolor: alpha(theme.palette.primary.main, 0.03)
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', width: '100%', mb: 1 }}>
                      <ListItemAvatar>
                        <Avatar src={post.user.avatar} />
                      </ListItemAvatar>
                      <Box sx={{ flex: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <Box>
                            <Typography variant="subtitle2" fontWeight={600}>
                              {post.user.name}
                              {post.type !== 'status' && (
                                <Chip 
                                  icon={getPostIcon(post.type)} 
                                  label={post.type.charAt(0).toUpperCase() + post.type.slice(1)} 
                                  size="small" 
                                  sx={{ 
                                    ml: 1, 
                                    height: 20, 
                                    fontSize: '0.7rem',
                                    bgcolor: alpha(theme.palette.secondary.main, 0.1),
                                    color: theme.palette.secondary.main,
                                  }} 
                                />
                              )}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {post.timestamp}
                            </Typography>
                          </Box>
                          <IconButton size="small">
                            <MoreVertIcon fontSize="small" />
                          </IconButton>
                        </Box>
                        
                        <Typography variant="body2" sx={{ mt: 1, mb: 2 }}>
                          {post.content}
                        </Typography>
                        
                        {/* Post metrics based on type */}
                        {post.type === 'workout' && post.metrics && (
                          <Box 
                            sx={{ 
                              display: 'flex', 
                              gap: 2, 
                              mb: 2,
                              p: 1.5,
                              borderRadius: 1,
                              bgcolor: alpha(theme.palette.primary.main, 0.05),
                            }}
                          >
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="caption" color="text.secondary">Distance</Typography>
                              <Typography variant="subtitle2" fontWeight={600}>{post.metrics.distance}</Typography>
                            </Box>
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="caption" color="text.secondary">Time</Typography>
                              <Typography variant="subtitle2" fontWeight={600}>{post.metrics.time}</Typography>
                            </Box>
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="caption" color="text.secondary">Calories</Typography>
                              <Typography variant="subtitle2" fontWeight={600}>{post.metrics.calories}</Typography>
                            </Box>
                          </Box>
                        )}
                        
                        {post.type === 'meal' && post.metrics && (
                          <Box 
                            sx={{ 
                              display: 'flex', 
                              gap: 2, 
                              mb: 2,
                              p: 1.5,
                              borderRadius: 1,
                              bgcolor: alpha(theme.palette.primary.main, 0.05),
                            }}
                          >
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="caption" color="text.secondary">Calories</Typography>
                              <Typography variant="subtitle2" fontWeight={600}>{post.metrics.calories}</Typography>
                            </Box>
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="caption" color="text.secondary">Protein</Typography>
                              <Typography variant="subtitle2" fontWeight={600}>{post.metrics.protein}</Typography>
                            </Box>
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="caption" color="text.secondary">Carbs</Typography>
                              <Typography variant="subtitle2" fontWeight={600}>{post.metrics.carbs}</Typography>
                            </Box>
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="caption" color="text.secondary">Fat</Typography>
                              <Typography variant="subtitle2" fontWeight={600}>{post.metrics.fat}</Typography>
                            </Box>
                          </Box>
                        )}
                        
                        {post.type === 'achievement' && post.achievement && (
                          <Box 
                            sx={{ 
                              display: 'flex', 
                              alignItems: 'center',
                              gap: 2, 
                              mb: 2,
                              p: 1.5,
                              borderRadius: 1,
                              bgcolor: alpha(theme.palette.warning.main, 0.05),
                            }}
                          >
                            <Avatar 
                              sx={{ 
                                bgcolor: alpha(theme.palette.warning.main, 0.2),
                                color: theme.palette.warning.main
                              }}
                            >
                              {post.achievement.icon}
                            </Avatar>
                            <Box>
                              <Typography variant="subtitle2" fontWeight={600} color="warning.main">
                                {post.achievement.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {post.achievement.description}
                              </Typography>
                            </Box>
                          </Box>
                        )}
                        
                        {post.type === 'challenge' && post.challenge && (
                          <Box 
                            sx={{ 
                              display: 'flex', 
                              alignItems: 'center',
                              gap: 2, 
                              mb: 2,
                              p: 1.5,
                              borderRadius: 1,
                              bgcolor: alpha(theme.palette.secondary.main, 0.05),
                            }}
                          >
                            <Avatar 
                              sx={{ 
                                bgcolor: alpha(theme.palette.secondary.main, 0.2),
                                color: theme.palette.secondary.main
                              }}
                            >
                              <PeopleIcon />
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography variant="subtitle2" fontWeight={600} color="secondary.main">
                                {post.challenge.title}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {post.challenge.participants} participants
                              </Typography>
                            </Box>
                            <Button 
                              variant="outlined" 
                              color="secondary" 
                              size="small"
                              sx={{ borderRadius: 4 }}
                            >
                              View
                            </Button>
                          </Box>
                        )}
                        
                        {post.image && (
                          <Box 
                            sx={{ 
                              mb: 2, 
                              borderRadius: 2, 
                              overflow: 'hidden',
                              height: 200,
                              bgcolor: '#eee',
                              backgroundImage: `url(${post.image})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                            }} 
                          />
                        )}
                        
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Button 
                            size="small" 
                            startIcon={post.liked ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
                            onClick={() => handleLikePost(post.id)}
                            sx={{ 
                              textTransform: 'none',
                              color: post.liked ? 'error.main' : 'text.secondary'
                            }}
                          >
                            {post.likes} {post.likes === 1 ? 'Like' : 'Likes'}
                          </Button>
                          <Button 
                            size="small" 
                            startIcon={<CommentIcon />}
                            sx={{ textTransform: 'none', color: 'text.secondary' }}
                          >
                            {post.comments} {post.comments === 1 ? 'Comment' : 'Comments'}
                          </Button>
                          <Button 
                            size="small" 
                            startIcon={<ShareIcon />}
                            sx={{ textTransform: 'none', color: 'text.secondary' }}
                          >
                            Share
                          </Button>
                        </Box>
                      </Box>
                    </Box>
                  </ListItem>
                  <Divider component="li" />
                </React.Fragment>
              ))}
            </List>
          </Box>
        )}
        
        {/* Challenges Tab */}
        {tabValue === 1 && (
          <Box>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="subtitle1" fontWeight={600}>
                Active Challenges
              </Typography>
              <Button 
                variant="contained" 
                color="primary" 
                startIcon={<AddIcon />}
                size="small"
                sx={{ borderRadius: 4 }}
              >
                Create Challenge
              </Button>
            </Box>
            
            <Divider />
            
            <Grid container spacing={0}>
              {challenges.map((challenge) => (
                <Grid item xs={12} md={6} key={challenge.id}>
                  <Paper 
                    elevation={0} 
                    sx={{ 
                      m: 2, 
                      p: 2, 
                      borderRadius: 2,
                      border: `1px solid ${theme.palette.divider}`,
                      height: 'calc(100% - 32px)',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                        borderColor: 'transparent'
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Chip 
                        icon={getCategoryIcon(challenge.category)} 
                        label={challenge.category.charAt(0).toUpperCase() + challenge.category.slice(1)} 
                        size="small"
                        sx={{ 
                          bgcolor: alpha(
                            challenge.category === 'fitness' 
                              ? theme.palette.secondary.main 
                              : challenge.category === 'nutrition'
                                ? theme.palette.primary.main
                                : theme.palette.warning.main,
                            0.1
                          ),
                          color: challenge.category === 'fitness' 
                            ? theme.palette.secondary.main 
                            : challenge.category === 'nutrition'
                              ? theme.palette.primary.main
                              : theme.palette.warning.main,
                        }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {challenge.daysLeft} days left
                      </Typography>
                    </Box>
                    
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      {challenge.title}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {challenge.description}
                    </Typography>
                    
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <AvatarGroup max={4} sx={{ mr: 1 }}>
                        {challenge.members.map((member) => (
                          <Avatar key={member.id} alt={member.name} src={member.avatar} sx={{ width: 28, height: 28 }} />
                        ))}
                      </AvatarGroup>
                      <Typography variant="body2" color="text.secondary">
                        {challenge.participants} participants
                      </Typography>
                    </Box>
                    
                    {challenge.joined && (
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <span>Your progress</span>
                          <span>{challenge.progress}%</span>
                        </Typography>
                        <Box sx={{ width: '100%', bgcolor: alpha(theme.palette.primary.main, 0.1), borderRadius: 5, height: 8 }}>
                          <Box 
                            sx={{ 
                              width: `${challenge.progress}%`, 
                              bgcolor: theme.palette.primary.main, 
                              borderRadius: 5, 
                              height: '100%' 
                            }} 
                          />
                        </Box>
                      </Box>
                    )}
                    
                    <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'space-between' }}>
                      <Button 
                        variant="outlined" 
                        size="small"
                        sx={{ borderRadius: 4 }}
                      >
                        Details
                      </Button>
                      
                      {challenge.joined ? (
                        <Button 
                          variant="contained" 
                          color="primary"
                          size="small"
                          sx={{ borderRadius: 4 }}
                        >
                          Check In
                        </Button>
                      ) : (
                        <Button 
                          variant="contained" 
                          color="primary"
                          size="small"
                          onClick={() => handleJoinChallenge(challenge.id)}
                          sx={{ borderRadius: 4 }}
                        >
                          Join Challenge
                        </Button>
                      )}
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
        
        {/* Accountability Buddies Tab */}
        {tabValue === 2 && (
          <Box>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="subtitle1" fontWeight={600}>
                Your Accountability Buddies
              </Typography>
              <Button 
                variant="contained" 
                color="primary" 
                startIcon={<AddIcon />}
                size="small"
                sx={{ borderRadius: 4 }}
              >
                Find Buddies
              </Button>
            </Box>
            
            <Divider />
            
            <List sx={{ p: 0 }}>
              {buddies.map((buddy) => (
                <React.Fragment key={buddy.id}>
                  <ListItem 
                    sx={{ 
                      px: 2, 
                      py: 2,
                      '&:hover': {
                        bgcolor: alpha(theme.palette.primary.main, 0.03)
                      }
                    }}
                  >
                    <ListItemAvatar>
                      {buddy.status === 'online' ? (
                        <OnlineBadge
                          overlap="circular"
                          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                          variant="dot"
                        >
                          <Avatar alt={buddy.name} src={buddy.avatar} />
                        </OnlineBadge>
                      ) : (
                        <Avatar alt={buddy.name} src={buddy.avatar} />
                      )}
                    </ListItemAvatar>
                    
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {buddy.name}
                          </Typography>
                          <Chip 
                            label={`${buddy.compatibility}% Match`} 
                            size="small" 
                            sx={{ 
                              ml: 1, 
                              height: 20, 
                              fontSize: '0.7rem',
                              bgcolor: alpha(theme.palette.success.main, 0.1),
                              color: theme.palette.success.main,
                            }} 
                          />
                        </Box>
                      }
                      secondary={
                        <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                          <Box sx={{ textAlign: 'center' }}>
                            <Typography variant="caption" color="text.secondary">Workouts</Typography>
                            <Typography variant="subtitle2" fontWeight={600}>{buddy.stats.workouts}</Typography>
                          </Box>
                          <Box sx={{ textAlign: 'center' }}>
                            <Typography variant="caption" color="text.secondary">Streak</Typography>
                            <Typography variant="subtitle2" fontWeight={600}>{buddy.stats.streak} days</Typography>
                          </Box>
                          <Box sx={{ textAlign: 'center' }}>
                            <Typography variant="caption" color="text.secondary">Achievements</Typography>
                            <Typography variant="subtitle2" fontWeight={600}>{buddy.stats.achievements}</Typography>
                          </Box>
                        </Box>
                      }
                    />
                    
                    <ListItemSecondaryAction>
                      <Button 
                        variant="outlined" 
                        size="small"
                        sx={{ mr: 1, borderRadius: 4 }}
                      >
                        Message
                      </Button>
                      <Button 
                        variant="contained" 
                        color="primary"
                        size="small"
                        sx={{ borderRadius: 4 }}
                      >
                        Challenge
                      </Button>
                    </ListItemSecondaryAction>
                  </ListItem>
                  <Divider component="li" />
                </React.Fragment>
              ))}
            </List>
            
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Find More Accountability Partners
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Connect with people who have similar fitness goals and schedules to stay motivated together.
              </Typography>
              <Button 
                variant="outlined" 
                color="primary"
                startIcon={<PeopleIcon />}
                sx={{ borderRadius: 4 }}
              >
                Browse Recommended Buddies
              </Button>
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default SocialAccountability;