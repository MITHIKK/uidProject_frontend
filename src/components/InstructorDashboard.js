import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Avatar,
  Chip,
  Badge,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  VideoCall,
  School,
  Schedule,
  Payment,
  Feedback,
  Assessment,
  Notifications,
  CheckCircle,
  PlayArrow,
  AccessTime,
  Person,
  MusicNote,
  Cancel,
  Info
} from '@mui/icons-material';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';

const InstructorDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [startClassDialog, setStartClassDialog] = useState(false);

  // Mock data for demonstration - replace with API call
  const getCurrentTimeForDemo = () => {
    const now = new Date();
    const in30Minutes = new Date(now.getTime() + 30 * 60000);
    const in2Hours = new Date(now.getTime() + 2 * 60 * 60000);
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60000);
    
    return { now, in30Minutes, in2Hours, tomorrow };
  };
  
  const timeSlots = getCurrentTimeForDemo();
  
  const mockBookings = [
    {
      id: 1,
      studentName: 'Alex Thompson',
      studentEmail: 'alex@email.com',
      instrument: user?.specialization?.[0] || 'Piano',
      lessonType: 'individual',
      lessonLevel: 'beginner',
      duration: 60,
      lessonDate: timeSlots.in30Minutes.toISOString(),
      location: 'online',
      status: 'confirmed',
      paymentStatus: 'paid',
      lessonGoals: `Learn basic ${user?.specialization?.[0] || 'piano'} techniques and fundamentals`,
      meetingLink: 'https://meet.google.com/instructor-lesson-alex',
      canStart: true // Will show Start Class button
    },
    {
      id: 2,
      studentName: 'Emma Wilson',
      studentEmail: 'emma@email.com',
      instrument: user?.specialization?.[0] || 'Piano',
      lessonType: 'individual',
      lessonLevel: 'intermediate',
      duration: 45,
      lessonDate: timeSlots.in2Hours.toISOString(),
      location: 'instructor-studio',
      status: 'pending',
      paymentStatus: 'paid',
      lessonGoals: `Improve ${user?.specialization?.[0] || 'piano'} technique and learn advanced pieces`,
      meetingLink: null,
      canStart: false
    },
    {
      id: 3,
      studentName: 'James Brown',
      studentEmail: 'james@email.com',
      instrument: user?.specialization?.[0] || 'Piano',
      lessonType: 'individual',
      lessonLevel: 'beginner',
      duration: 30,
      lessonDate: timeSlots.tomorrow.toISOString(),
      location: 'online',
      status: 'confirmed',
      paymentStatus: 'paid',
      lessonGoals: `Introduction to ${user?.specialization?.[0] || 'piano'} basics and proper posture`,
      meetingLink: 'https://meet.google.com/instructor-lesson-james',
      canStart: false
    },
    {
      id: 4,
      studentName: 'Sophie Davis',
      studentEmail: 'sophie@email.com',
      instrument: user?.specialization?.[0] || 'Piano',
      lessonType: 'individual',
      lessonLevel: 'advanced',
      duration: 60,
      lessonDate: new Date(timeSlots.now.getTime() + 3 * 24 * 60 * 60000).toISOString(),
      location: 'online',
      status: 'pending',
      paymentStatus: 'pending',
      lessonGoals: `Master advanced ${user?.specialization?.[0] || 'piano'} compositions and performance techniques`,
      meetingLink: 'https://meet.google.com/instructor-lesson-sophie',
      canStart: false
    },
    {
      id: 5,
      studentName: 'Ryan Martinez',
      studentEmail: 'ryan@email.com',
      instrument: user?.specialization?.[0] || 'Piano',
      lessonType: 'group',
      lessonLevel: 'intermediate',
      duration: 90,
      lessonDate: new Date(timeSlots.now.getTime() + 5 * 24 * 60 * 60000).toISOString(),
      location: 'instructor-studio',
      status: 'pending',
      paymentStatus: 'paid',
      lessonGoals: `Group session for ${user?.specialization?.[0] || 'piano'} ensemble practice`,
      meetingLink: null,
      canStart: false
    }
  ];

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      // For demonstration purposes, always use mock data
      // This ensures instructor dashboard always has content to show
      console.log('Loading instructor bookings with demo data...');
      
      // Simulate API delay for realistic experience
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setBookings(mockBookings);
      
      // TODO: Uncomment below for real API integration
      /*
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5001/api/bookings/my-bookings', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        const transformedBookings = data.map(booking => ({
          id: booking._id,
          studentName: `${booking.student.firstName} ${booking.student.lastName}`,
          studentEmail: booking.student.email,
          instrument: booking.instrument,
          lessonType: booking.lessonType,
          lessonLevel: booking.lessonLevel,
          duration: booking.duration,
          lessonDate: booking.lessonDate,
          location: booking.location,
          status: booking.status,
          paymentStatus: booking.paymentStatus,
          lessonGoals: booking.lessonGoals,
          meetingLink: booking.meetingLink,
          canStart: isClassStartable(booking.lessonDate)
        }));
        setBookings(transformedBookings);
      } else {
        setBookings(mockBookings);
      }
      */
    } catch (error) {
      console.error('Error fetching bookings:', error);
      // Always fallback to mock data to ensure content is shown
      setBookings(mockBookings);
    } finally {
      setLoading(false);
    }
  };

  const isClassStartable = (lessonDate) => {
    const lessonTime = new Date(lessonDate);
    const now = new Date();
    const fifteenMinutesBefore = new Date(lessonTime.getTime() - 15 * 60000);
    const oneHourAfter = new Date(lessonTime.getTime() + 60 * 60000);
    
    return now >= fifteenMinutesBefore && now <= oneHourAfter;
  };

  const pendingBookings = bookings.filter(booking => booking.status === 'pending');
  const upcomingBookings = bookings.filter(booking => 
    booking.status === 'confirmed' && new Date(booking.lessonDate) >= new Date()
  );

  const handleConfirmBooking = async (bookingId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5001/api/bookings/${bookingId}/confirm`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        // Update local state
        setBookings(prev => prev.map(booking => 
          booking.id === bookingId 
            ? { ...booking, status: 'confirmed' }
            : booking
        ));
      } else {
        alert('Failed to confirm booking');
      }
    } catch (error) {
      console.error('Error confirming booking:', error);
      alert('Error confirming booking');
    }
  };

  const handleRejectBooking = async (bookingId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5001/api/bookings/${bookingId}/reject`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        // Update local state
        setBookings(prev => prev.map(booking => 
          booking.id === bookingId 
            ? { ...booking, status: 'rejected' }
            : booking
        ));
      } else {
        alert('Failed to reject booking');
      }
    } catch (error) {
      console.error('Error rejecting booking:', error);
      alert('Error rejecting booking');
    }
  };

  const handleStartClass = (booking) => {
    setSelectedBooking(booking);
    setStartClassDialog(true);
  };

  const confirmStartClass = () => {
    if (selectedBooking) {
      if (selectedBooking.location === 'online' && selectedBooking.meetingLink) {
        window.open(selectedBooking.meetingLink, '_blank');
      } else {
        alert('In-person lesson: Please welcome your student to the studio!');
      }
      setStartClassDialog(false);
      setSelectedBooking(null);
    }
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'success';
      case 'pending': return 'warning';
      case 'rejected': return 'error';
      default: return 'default';
    }
  };

  const quickActions = [
    {
      title: 'View All Bookings',
      description: 'See your complete lesson schedule',
      icon: <Schedule />,
      action: () => navigate('/instructor-bookings'),
      color: 'primary'
    },
    {
      title: 'Student Feedback',
      description: 'Review feedback from your students',
      icon: <Feedback />,
      action: () => navigate('/instructor-feedback'),
      color: 'info'
    },
    {
      title: 'Earnings Report',
      description: 'Check your performance and earnings',
      icon: <Payment />,
      action: () => navigate('/instructor-reports'),
      color: 'success'
    }
  ];

  return (
    <div className="dashboard-container">
      <Container maxWidth="lg">
        {/* Welcome Section */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Avatar
            sx={{ 
              width: 80, 
              height: 80, 
              mx: 'auto', 
              mb: 2, 
              fontSize: '2rem',
              fontWeight: 'bold',
              bgcolor: 'warning.main'
            }}
          >
            {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
          </Avatar>
          <Typography variant="h3" gutterBottom>
            Welcome, {user?.firstName}!
          </Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            Instructor Dashboard
          </Typography>
          <Chip 
            icon={<School />} 
            label={`${user?.specialization?.join(', ') || 'Music'} Instructor`}
            color="warning"
            variant="outlined"
          />
        </Box>

        {/* Notifications Section */}
        {pendingBookings.length > 0 && (
          <Alert 
            severity="info" 
            icon={<Notifications />}
            sx={{ mb: 4 }}
          >
            <Typography variant="h6" gutterBottom>
              You have {pendingBookings.length} pending booking confirmation{pendingBookings.length > 1 ? 's' : ''}!
            </Typography>
            <Typography variant="body2">
              Please review and confirm the lesson requests below.
            </Typography>
          </Alert>
        )}

        {/* Pending Bookings - Need Confirmation */}
        {pendingBookings.length > 0 && (
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <Badge badgeContent={pendingBookings.length} color="warning" sx={{ mr: 2 }}>
                <Notifications />
              </Badge>
              Pending Confirmations
            </Typography>
            <Grid container spacing={3}>
              {pendingBookings.map((booking) => (
                <Grid item xs={12} md={6} key={booking.id}>
                  <Card sx={{ border: '2px solid', borderColor: 'warning.main' }}>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography variant="h6" gutterBottom>
                          <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                          {booking.studentName}
                        </Typography>
                        <Chip label={booking.status} color={getStatusColor(booking.status)} size="small" />
                      </Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        <MusicNote sx={{ mr: 1, fontSize: 16, verticalAlign: 'middle' }} />
                        {booking.instrument} • {booking.duration} min • {booking.lessonLevel}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        <AccessTime sx={{ mr: 1, fontSize: 16, verticalAlign: 'middle' }} />
                        {formatDateTime(booking.lessonDate)}
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 2 }}>
                        <strong>Goals:</strong> {booking.lessonGoals}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          startIcon={<CheckCircle />}
                          onClick={() => handleConfirmBooking(booking.id)}
                        >
                          Confirm
                        </Button>
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          startIcon={<Cancel />}
                          onClick={() => handleRejectBooking(booking.id)}
                        >
                          Reject
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Upcoming Confirmed Lessons */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Upcoming Lessons
          </Typography>
          {upcomingBookings.length === 0 ? (
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <Schedule sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  No upcoming lessons scheduled
                </Typography>
              </CardContent>
            </Card>
          ) : (
            <Grid container spacing={3}>
              {upcomingBookings.map((booking) => (
                <Grid item xs={12} md={6} key={booking.id}>
                  <Card>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography variant="h6" gutterBottom>
                          <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                          {booking.studentName}
                        </Typography>
                        <Box>
                          <Chip label={booking.status} color={getStatusColor(booking.status)} size="small" sx={{ mr: 1 }} />
                          {booking.paymentStatus === 'paid' && (
                            <Chip label="Paid" color="success" size="small" />
                          )}
                        </Box>
                      </Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        <MusicNote sx={{ mr: 1, fontSize: 16, verticalAlign: 'middle' }} />
                        {booking.instrument} • {booking.duration} min • {booking.lessonLevel}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        <AccessTime sx={{ mr: 1, fontSize: 16, verticalAlign: 'middle' }} />
                        {formatDateTime(booking.lessonDate)}
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 2 }}>
                        <strong>Goals:</strong> {booking.lessonGoals}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        {booking.canStart ? (
                          <Button
                            variant="contained"
                            color="primary"
                            startIcon={<PlayArrow />}
                            onClick={() => handleStartClass(booking)}
                            sx={{ 
                              bgcolor: 'success.main',
                              '&:hover': { bgcolor: 'success.dark' }
                            }}
                          >
                            Start Class
                          </Button>
                        ) : (
                          <Button
                            variant="outlined"
                            disabled
                            startIcon={<AccessTime />}
                          >
                            Class starts {new Date(booking.lessonDate) > new Date() ? 'later' : 'ended'}
                          </Button>
                        )}
                        {booking.location === 'online' && booking.meetingLink && (
                          <IconButton
                            color="primary"
                            title="Join Meeting"
                            onClick={() => window.open(booking.meetingLink, '_blank')}
                          >
                            <VideoCall />
                          </IconButton>
                        )}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>

        {/* Quick Actions */}
        <Typography variant="h4" gutterBottom>
          Quick Actions
        </Typography>
        <Grid container spacing={3}>
          {quickActions.map((action, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card 
                className="action-card"
                onClick={action.action}
                sx={{ cursor: 'pointer', '&:hover': { transform: 'translateY(-2px)' } }}
              >
                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  <Box sx={{ color: `${action.color}.main`, mb: 2 }}>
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

        {/* Start Class Dialog */}
        <Dialog open={startClassDialog} onClose={() => setStartClassDialog(false)}>
          <DialogTitle>Start Class</DialogTitle>
          <DialogContent>
            <Typography variant="body1" gutterBottom>
              Ready to start the lesson with <strong>{selectedBooking?.studentName}</strong>?
            </Typography>
            {selectedBooking?.location === 'online' ? (
              <Alert severity="info" sx={{ mt: 2 }}>
                <Typography variant="body2">
                  This will open the meeting room in a new tab.
                </Typography>
              </Alert>
            ) : (
              <Alert severity="info" sx={{ mt: 2 }}>
                <Typography variant="body2">
                  In-person lesson at your studio. Please welcome your student!
                </Typography>
              </Alert>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setStartClassDialog(false)}>Cancel</Button>
            <Button 
              onClick={confirmStartClass} 
              variant="contained" 
              startIcon={<PlayArrow />}
            >
              Start Class
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </div>
  );
};

export default InstructorDashboard;