import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Avatar
} from '@mui/material';
import {
  Person,
  BookOnline,
  Payment,
  Feedback,
  Assessment
} from '@mui/icons-material';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';
import CompleteInstructorDashboard from '../components/CompleteInstructorDashboard';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Enhanced debugging
  console.log('🔍 DASHBOARD COMPONENT LOADED FROM /pages/Dashboard.js');
  console.log('🎯 Dashboard Loading - User:', user);
  console.log('🎯 User Role:', user?.role);
  console.log('🎯 User Object Full:', JSON.stringify(user, null, 2));
  console.log('🎯 Role Check Result:', user && user.role === 'instructor');

  // FORCE CHECK: If user is instructor, show CompleteInstructorDashboard
  if (user && user.role === 'instructor') {
    console.log('✅ CONFIRMED: Rendering CompleteInstructorDashboard for instructor');
    console.log('✅ CompleteInstructorDashboard component should now load');
    return <CompleteInstructorDashboard />;
  }

  // If user is still loading
  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <Typography variant="h4">Loading dashboard...</Typography>
      </Container>
    );
  }

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'error.main';
      case 'instructor': return 'warning.main';
      case 'student': return 'primary.main';
      default: return 'grey.500';
    }
  };

  const getStudentActions = () => [
    {
      title: 'Book a Lesson',
      description: 'Schedule a music lesson with an instructor',
      icon: <BookOnline />,
      action: () => navigate('/lesson-booking'),
      color: 'primary'
    },
    {
      title: 'Make Payment',
      description: 'Pay for your upcoming lessons',
      icon: <Payment />,
      action: () => navigate('/payment'),
      color: 'success'
    },
    {
      title: 'Give Feedback',
      description: 'Rate and review your completed lessons',
      icon: <Feedback />,
      action: () => navigate('/feedback'),
      color: 'info'
    }
  ];

  const getInstructorActions = () => [
    {
      title: 'View Bookings',
      description: 'See your upcoming lessons and manage schedule',
      icon: <BookOnline />,
      action: () => navigate('/lesson-booking'),
      color: 'primary'
    },
    {
      title: 'View Reports',
      description: 'Check your performance and earnings',
      icon: <Assessment />,
      action: () => navigate('/reports'),
      color: 'info'
    },
    {
      title: 'Student Feedback',
      description: 'Review feedback from your students',
      icon: <Feedback />,
      action: () => navigate('/feedback'),
      color: 'warning'
    }
  ];

  const getAdminActions = () => [
    {
      title: 'View All Reports',
      description: 'Access comprehensive system reports',
      icon: <Assessment />,
      action: () => navigate('/reports'),
      color: 'primary'
    },
    {
      title: 'Manage Users',
      description: 'View and manage system users',
      icon: <Person />,
      action: () => navigate('/user-management'),
      color: 'secondary'
    }
  ];

  const getActionsForRole = () => {
    switch (user?.role) {
      case 'student': return getStudentActions();
      case 'instructor': return getInstructorActions();
      case 'admin': return getAdminActions();
      default: return [];
    }
  };

  return (
    <div className="dashboard-container">
      <Container maxWidth="lg">
        {/* Debug Info - Enhanced */}
        <Box sx={{ mb: 2, p: 3, bgcolor: 'error.light', borderRadius: 2, border: '3px solid red' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'error.dark' }}>
            ⚠️ WRONG DASHBOARD COMPONENT!
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
            🔍 DEBUG: Current User Role = "{user?.role}" | Name = "{user?.firstName} {user?.lastName}"
          </Typography>
          <Typography variant="body2">
            📍 You should NOT see this if you are an instructor!
          </Typography>
          <Typography variant="body2" sx={{ color: 'error.dark', fontWeight: 'bold' }}>
            🚨 This means the Dashboard routing is still broken!
          </Typography>
        </Box>
        
      {/* Welcome Section */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Avatar
          className="profile-avatar"
          sx={{ 
            width: 80, 
            height: 80, 
            mx: 'auto', 
            mb: 2, 
            fontSize: '2rem',
            fontWeight: 'bold'
          }}
        >
          {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
        </Avatar>
        <Typography variant="h3" gutterBottom>
          Welcome, {user?.firstName} {user?.lastName}!
        </Typography>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)} Dashboard
        </Typography>
      </Box>

      {/* Quick Actions */}
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Quick Actions
      </Typography>
      
      <Grid container spacing={3}>
        {getActionsForRole().map((action, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card 
              className="action-card"
              onClick={action.action}
            >
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Box 
                  sx={{ 
                    color: `${action.color}.main`, 
                    mb: 2 
                  }}
                >
                  {React.cloneElement(action.icon, { fontSize: 'large' })}
                </Box>
                <Typography variant="h6" gutterBottom>
                  {action.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {action.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Profile Section */}
      <Box sx={{ mt: 6 }}>
        <Typography variant="h4" gutterBottom>
          Profile Information
        </Typography>
        <Card className="dashboard-card">
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" color="text.secondary">
                  Email
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {user?.email}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" color="text.secondary">
                  Phone
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {user?.phone || 'Not provided'}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" color="text.secondary">
                  Role
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" color="text.secondary">
                  Member Since
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                </Typography>
              </Grid>
            </Grid>
            <Box sx={{ mt: 2 }}>
              <Button 
                variant="outlined" 
                onClick={() => navigate('/user-registration')}
              >
                Edit Profile
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>
      </Container>
    </div>
  );
};

export default Dashboard;