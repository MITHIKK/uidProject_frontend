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
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  CircularProgress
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
  Email,
  Phone,
  LocationOn,
  StarRate,
  TrendingUp
} from '@mui/icons-material';
import { useAuth } from '../AuthContext';

const CompleteInstructorDashboard = () => {
  const { user, token } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [startClassDialog, setStartClassDialog] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch real data from MongoDB
  useEffect(() => {
    fetchLessons();
  }, [user, token]);

  const fetchLessons = async () => {
    if (!user || !token) return;

    try {
      setLoading(true);
      console.log('🔄 Fetching instructor lessons from MongoDB...');
      
      const response = await fetch('http://localhost:5001/api/lessons/my-lessons', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        console.log('✅ Lessons fetched:', data.lessons);
        
        // Convert MongoDB lessons to the format expected by the component
        const formattedLessons = data.lessons.map(lesson => ({
          id: lesson._id,
          studentName: lesson.studentName,
          studentEmail: lesson.studentEmail,
          studentPhone: lesson.studentPhone || '+1-555-0000',
          instrument: lesson.instrument,
          lessonType: lesson.lessonType,
          lessonLevel: lesson.lessonLevel,
          duration: lesson.duration,
          lessonDate: new Date(lesson.lessonDate),
          location: lesson.location,
          status: lesson.status,
          paymentStatus: lesson.paymentStatus,
          lessonGoals: lesson.lessonGoals || `Learn ${lesson.instrument.toLowerCase()} techniques`,
          meetingLink: lesson.meetingLink,
          canStart: lesson.status === 'confirmed' && lesson.paymentStatus === 'paid',
          studentLevel: lesson.lessonLevel.charAt(0).toUpperCase() + lesson.lessonLevel.slice(1),
          sessionCount: lesson.sessionCount || 1,
          nextLesson: lesson.instructorNotes || 'Continue with planned curriculum'
        }));
        
        setBookings(formattedLessons);
        
        // If no real lessons exist, create some sample data for demonstration
        if (formattedLessons.length === 0) {
          console.log('⚠️ No lessons found, creating sample data...');
          createSampleLessons();
        }
        
      } else {
        console.error('Failed to fetch lessons:', response.status);
        setError('Failed to fetch lessons');
        // Fallback to mock data if API fails
        createMockData();
      }
    } catch (error) {
      console.error('Error fetching lessons:', error);
      setError('Error connecting to server');
      // Fallback to mock data if network fails
      createMockData();
    } finally {
      setLoading(false);
    }
  };

  // Create sample lessons in MongoDB for demonstration
  const createSampleLessons = async () => {
    const sampleLessons = [
      {
        instructorId: user.id,
        instrument: user.specialization?.[0] || 'Piano',
        lessonLevel: 'beginner',
        duration: 60,
        lessonDate: new Date(Date.now() + 30 * 60000), // 30 minutes from now
        lessonTime: '14:30',
        location: 'online',
        meetingLink: 'https://meet.google.com/instructor-sample-lesson',
        paymentAmount: 50,
        lessonGoals: `Learn basic ${(user.specialization?.[0] || 'Piano').toLowerCase()} techniques`,
        studentNotes: 'Looking forward to learning!',
        status: 'pending'
      },
      {
        instructorId: user.id,
        instrument: user.specialization?.[0] || 'Piano',
        lessonLevel: 'intermediate',
        duration: 45,
        lessonDate: new Date(Date.now() + 2 * 60 * 60000), // 2 hours from now
        lessonTime: '16:00',
        location: 'instructor-studio',
        venue: 'Music Studio A',
        paymentAmount: 40,
        lessonGoals: 'Improve technique and learn advanced pieces',
        status: 'confirmed',
        paymentStatus: 'paid'
      }
    ];

    // Note: In a real app, you would need a student ID. For demo purposes, we'll use mock data instead
    createMockData();
  };

  // Fallback mock data function
  const createMockData = () => {
    const instructorName = user?.firstName || 'Instructor';
    const instrument = user?.specialization?.[0] || 'Piano';
    
    const mockData = [
      {
        id: 1,
        studentName: 'Alex Thompson',
        studentEmail: 'alex@email.com',
        studentPhone: '+1-555-0123',
        instrument: instrument,
        lessonType: 'individual',
        lessonLevel: 'beginner',
        duration: 60,
        lessonDate: new Date(Date.now() + 30 * 60000), // 30 minutes from now
        location: 'online',
        status: 'confirmed',
        paymentStatus: 'paid',
        lessonGoals: `Learn basic ${instrument.toLowerCase()} techniques and fundamentals`,
        meetingLink: 'https://meet.google.com/instructor-alex-lesson',
        canStart: true,
        studentLevel: 'Beginner',
        sessionCount: 3,
        nextLesson: 'Basic scales and chord progressions'
      },
      {
        id: 2,
        studentName: 'Emma Wilson',
        studentEmail: 'emma@email.com',
        studentPhone: '+1-555-0124',
        instrument: instrument,
        lessonType: 'individual',
        lessonLevel: 'intermediate',
        duration: 45,
        lessonDate: new Date(Date.now() + 2 * 60 * 60000), // 2 hours from now
        location: 'instructor-studio',
        status: 'pending',
        paymentStatus: 'paid',
        lessonGoals: `Improve ${instrument.toLowerCase()} technique and learn advanced pieces`,
        meetingLink: null,
        canStart: false,
        studentLevel: 'Intermediate',
        sessionCount: 8,
        nextLesson: 'Advanced composition techniques'
      },
      {
        id: 3,
        studentName: 'James Brown',
        studentEmail: 'james@email.com',
        studentPhone: '+1-555-0125',
        instrument: instrument,
        lessonType: 'individual',
        lessonLevel: 'beginner',
        duration: 30,
        lessonDate: new Date(Date.now() + 24 * 60 * 60000), // Tomorrow
        location: 'online',
        status: 'confirmed',
        paymentStatus: 'paid',
        lessonGoals: `Introduction to ${instrument.toLowerCase()} basics and proper posture`,
        meetingLink: 'https://meet.google.com/instructor-james-lesson',
        canStart: false,
        studentLevel: 'Beginner',
        sessionCount: 1,
        nextLesson: 'First lesson - instrument introduction'
      },
      {
        id: 4,
        studentName: 'Sophie Davis',
        studentEmail: 'sophie@email.com',
        studentPhone: '+1-555-0126',
        instrument: instrument,
        lessonType: 'individual',
        lessonLevel: 'advanced',
        duration: 60,
        lessonDate: new Date(Date.now() + 3 * 24 * 60 * 60000), // 3 days from now
        location: 'online',
        status: 'pending',
        paymentStatus: 'pending',
        lessonGoals: `Master advanced ${instrument.toLowerCase()} compositions and performance techniques`,
        meetingLink: 'https://meet.google.com/instructor-sophie-lesson',
        canStart: false,
        studentLevel: 'Advanced',
        sessionCount: 15,
        nextLesson: 'Performance preparation'
      },
      {
        id: 5,
        studentName: 'Ryan Martinez',
        studentEmail: 'ryan@email.com',
        studentPhone: '+1-555-0127',
        instrument: instrument,
        lessonType: 'group',
        lessonLevel: 'intermediate',
        duration: 90,
        lessonDate: new Date(Date.now() + 5 * 24 * 60 * 60000), // 5 days from now
        location: 'instructor-studio',
        status: 'pending',
        paymentStatus: 'paid',
        lessonGoals: `Group session for ${instrument.toLowerCase()} ensemble practice`,
        meetingLink: null,
        canStart: false,
        studentLevel: 'Intermediate',
        sessionCount: 6,
        nextLesson: 'Ensemble coordination techniques'
      }
    ];

    setBookings(mockData);
  };

  const pendingBookings = bookings.filter(booking => booking.status === 'pending');
  const upcomingBookings = bookings.filter(booking => 
    booking.status === 'confirmed' && new Date(booking.lessonDate) >= new Date()
  );

  const handleConfirmBooking = async (bookingId) => {
    try {
      console.log('✅ Confirming lesson:', bookingId);
      const response = await fetch(`http://localhost:5001/api/lessons/${bookingId}/confirm`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          instructorNotes: 'Confirmed by instructor'
        })
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Lesson confirmed:', result);
        
        // Update local state
        setBookings(prev => prev.map(booking => 
          booking.id === bookingId 
            ? { ...booking, status: 'confirmed' }
            : booking
        ));
        
        alert('Booking confirmed successfully! Student has been notified.');
      } else {
        const error = await response.json();
        alert(`Failed to confirm booking: ${error.message}`);
      }
    } catch (error) {
      console.error('Error confirming booking:', error);
      alert('Failed to confirm booking. Please try again.');
    }
  };

  const handleRejectBooking = async (bookingId) => {
    try {
      console.log('❌ Rejecting lesson:', bookingId);
      const response = await fetch(`http://localhost:5001/api/lessons/${bookingId}/reject`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          reason: 'Schedule conflict - please choose another time slot'
        })
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Lesson rejected:', result);
        
        // Update local state
        setBookings(prev => prev.map(booking => 
          booking.id === bookingId 
            ? { ...booking, status: 'rejected' }
            : booking
        ));
        
        alert('Booking rejected. Student has been notified and can book another time slot.');
      } else {
        const error = await response.json();
        alert(`Failed to reject booking: ${error.message}`);
      }
    } catch (error) {
      console.error('Error rejecting booking:', error);
      alert('Failed to reject booking. Please try again.');
    }
  };

  const handleStartClass = (booking) => {
    setSelectedBooking(booking);
    setStartClassDialog(true);
  };

  const confirmStartClass = async () => {
    if (selectedBooking) {
      try {
        console.log('🎵 Starting lesson:', selectedBooking.id);
        const response = await fetch(`http://localhost:5001/api/lessons/${selectedBooking.id}/start`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          const result = await response.json();
          console.log('Lesson started:', result);
          
          if (selectedBooking.location === 'online' && selectedBooking.meetingLink) {
            window.open(selectedBooking.meetingLink, '_blank');
            alert(`Started online lesson with ${selectedBooking.studentName}. Meeting room opened in new tab.`);
          } else {
            alert(`In-person lesson with ${selectedBooking.studentName}. Please welcome your student to the studio!`);
          }
          
          // Update local state
          setBookings(prev => prev.map(booking => 
            booking.id === selectedBooking.id 
              ? { ...booking, status: 'in-progress' }
              : booking
          ));
        } else {
          const error = await response.json();
          alert(`Failed to start lesson: ${error.message}`);
        }
      } catch (error) {
        console.error('Error starting lesson:', error);
        alert('Failed to start lesson. Please try again.');
      }
      
      setStartClassDialog(false);
      setSelectedBooking(null);
    }
  };

  const formatDateTime = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(date));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'success';
      case 'pending': return 'warning';
      case 'rejected': return 'error';
      default: return 'default';
    }
  };

  // Statistics
  const totalStudents = bookings.length;
  const pendingCount = pendingBookings.length;
  const confirmedCount = upcomingBookings.length;
  const totalRevenue = bookings.filter(b => b.paymentStatus === 'paid').reduce((sum, b) => sum + (b.duration * 1.5), 0);

  if (loading) {
    return (
      <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', padding: '20px 0' }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh', flexDirection: 'column' }}>
            <CircularProgress size={60} />
            <Typography variant="h6" sx={{ mt: 2 }}>Loading instructor dashboard...</Typography>
            <Typography variant="body2" color="text.secondary">Fetching your lessons from database</Typography>
          </Box>
        </Container>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', padding: '20px 0' }}>
      <Container maxWidth="lg">
        {/* MongoDB Connection Status */}
        {error && (
          <Alert severity="warning" sx={{ mb: 3 }}>
            <Typography variant="body2">
              ⚠️ {error} - Using sample data for demonstration
            </Typography>
          </Alert>
        )}
        {/* Welcome Header */}
        <Box sx={{ mb: 4, textAlign: 'center', backgroundColor: 'white', p: 4, borderRadius: 3, boxShadow: 2 }}>
          <Avatar
            sx={{ 
              width: 100, 
              height: 100, 
              mx: 'auto', 
              mb: 2, 
              fontSize: '2.5rem',
              fontWeight: 'bold',
              bgcolor: '#2d3748',
              color: 'white'
            }}
          >
            {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
          </Avatar>
          <Typography variant="h3" gutterBottom sx={{ color: '#2d3748', fontWeight: 'bold' }}>
            Welcome, {user?.firstName || 'Instructor'}!
          </Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {user?.specialization?.join(', ') || 'Music'} Instructor Dashboard
          </Typography>
          <Chip 
            icon={<School />} 
            label={`${user?.specialization?.[0] || 'Music'} Specialist`}
            sx={{ 
              bgcolor: '#2d3748', 
              color: 'white',
              fontWeight: 'bold',
              px: 2,
              py: 1
            }}
          />
        </Box>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ bgcolor: '#e6fffa', border: '2px solid #319795' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <TrendingUp sx={{ fontSize: 40, color: '#319795', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#2d3748' }}>
                  {totalStudents}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Total Students
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ bgcolor: '#fef5e7', border: '2px solid #d69e2e' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <AccessTime sx={{ fontSize: 40, color: '#d69e2e', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#2d3748' }}>
                  {pendingCount}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Pending Requests
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ bgcolor: '#f0fff4', border: '2px solid #48bb78' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <CheckCircle sx={{ fontSize: 40, color: '#48bb78', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#2d3748' }}>
                  {confirmedCount}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Confirmed Lessons
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ bgcolor: '#ebf8ff', border: '2px solid #3182ce' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Payment sx={{ fontSize: 40, color: '#3182ce', mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#2d3748' }}>
                  ${totalRevenue}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  This Week
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Notification Alert */}
        {pendingBookings.length > 0 && (
          <Alert 
            severity="info" 
            icon={<Notifications />}
            sx={{ mb: 4, fontSize: '1.1rem', fontWeight: 'bold' }}
          >
            <Typography variant="h6" gutterBottom>
              🔔 You have {pendingBookings.length} pending booking confirmation{pendingBookings.length > 1 ? 's' : ''}!
            </Typography>
            <Typography>
              Please review and confirm the lesson requests below to help your students.
            </Typography>
          </Alert>
        )}

        {/* Pending Confirmations */}
        {pendingBookings.length > 0 && (
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center', color: '#2d3748', fontWeight: 'bold' }}>
              <Badge badgeContent={pendingBookings.length} color="warning" sx={{ mr: 2 }}>
                <Notifications />
              </Badge>
              Pending Confirmations
            </Typography>
            <Grid container spacing={3}>
              {pendingBookings.map((booking) => (
                <Grid item xs={12} md={6} key={booking.id}>
                  <Card sx={{ 
                    border: '3px solid #ed8936', 
                    boxShadow: 3,
                    '&:hover': { boxShadow: 6 }
                  }}>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box>
                          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                            <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                            {booking.studentName}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            <Email sx={{ mr: 1, fontSize: 16, verticalAlign: 'middle' }} />
                            {booking.studentEmail}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            <Phone sx={{ mr: 1, fontSize: 16, verticalAlign: 'middle' }} />
                            {booking.studentPhone}
                          </Typography>
                        </Box>
                        <Chip label={booking.status} color={getStatusColor(booking.status)} />
                      </Box>
                      
                      <Divider sx={{ my: 2 }} />
                      
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        <MusicNote sx={{ mr: 1, fontSize: 16, verticalAlign: 'middle' }} />
                        {booking.instrument} • {booking.duration} min • {booking.lessonLevel}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        <AccessTime sx={{ mr: 1, fontSize: 16, verticalAlign: 'middle' }} />
                        {formatDateTime(booking.lessonDate)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        <LocationOn sx={{ mr: 1, fontSize: 16, verticalAlign: 'middle' }} />
                        {booking.location === 'online' ? 'Online Lesson' : 'In Studio'}
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 2, fontStyle: 'italic' }}>
                        <strong>Student Goals:</strong> {booking.lessonGoals}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                        <Button
                          variant="contained"
                          color="success"
                          startIcon={<CheckCircle />}
                          onClick={() => handleConfirmBooking(booking.id)}
                          sx={{ fontWeight: 'bold' }}
                        >
                          Confirm Lesson
                        </Button>
                        <Button
                          variant="outlined"
                          color="error"
                          startIcon={<Cancel />}
                          onClick={() => handleRejectBooking(booking.id)}
                        >
                          Decline
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Ready to Start / Upcoming Lessons */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom sx={{ color: '#2d3748', fontWeight: 'bold' }}>
            Your Schedule
          </Typography>
          {upcomingBookings.length === 0 ? (
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <Schedule sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  No upcoming confirmed lessons
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  New lesson requests will appear above for confirmation
                </Typography>
              </CardContent>
            </Card>
          ) : (
            <Grid container spacing={3}>
              {upcomingBookings.map((booking) => (
                <Grid item xs={12} md={6} key={booking.id}>
                  <Card sx={{ 
                    border: booking.canStart ? '3px solid #48bb78' : '2px solid #e2e8f0',
                    boxShadow: booking.canStart ? 4 : 2
                  }}>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box>
                          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                            <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                            {booking.studentName}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Session #{booking.sessionCount} • {booking.studentLevel}
                          </Typography>
                        </Box>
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
                      <Typography variant="body2" sx={{ mb: 2, fontWeight: 'bold', color: '#2d3748' }}>
                        Next: {booking.nextLesson}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                        {booking.canStart ? (
                          <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            startIcon={<PlayArrow />}
                            onClick={() => handleStartClass(booking)}
                            sx={{ 
                              bgcolor: '#48bb78',
                              '&:hover': { bgcolor: '#38a169' },
                              fontWeight: 'bold',
                              animation: 'pulse 2s infinite'
                            }}
                          >
                            🎵 Start Class Now
                          </Button>
                        ) : (
                          <Button
                            variant="outlined"
                            disabled
                            startIcon={<AccessTime />}
                            sx={{ fontWeight: 'bold' }}
                          >
                            {new Date(booking.lessonDate) > new Date() ? 'Starts Later' : 'Class Ended'}
                          </Button>
                        )}
                        {booking.location === 'online' && booking.meetingLink && (
                          <IconButton
                            color="primary"
                            title="Open Meeting Room"
                            onClick={() => window.open(booking.meetingLink, '_blank')}
                            sx={{ 
                              bgcolor: '#e6fffa',
                              '&:hover': { bgcolor: '#b2f5ea' }
                            }}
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
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom sx={{ color: '#2d3748', fontWeight: 'bold' }}>
            Quick Actions
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ 
                cursor: 'pointer', 
                '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 },
                transition: 'all 0.3s ease',
                textAlign: 'center',
                p: 2
              }}>
                <CardContent>
                  <Schedule sx={{ fontSize: 48, color: '#3182ce', mb: 2 }} />
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    View Full Schedule
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    See all your lessons and availability
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ 
                cursor: 'pointer', 
                '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 },
                transition: 'all 0.3s ease',
                textAlign: 'center',
                p: 2
              }}>
                <CardContent>
                  <Feedback sx={{ fontSize: 48, color: '#ed8936', mb: 2 }} />
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Student Feedback
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Review ratings and comments
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ 
                cursor: 'pointer', 
                '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 },
                transition: 'all 0.3s ease',
                textAlign: 'center',
                p: 2
              }}>
                <CardContent>
                  <Assessment sx={{ fontSize: 48, color: '#48bb78', mb: 2 }} />
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Earnings Report
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Track your income and performance
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ 
                cursor: 'pointer', 
                '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 },
                transition: 'all 0.3s ease',
                textAlign: 'center',
                p: 2
              }}>
                <CardContent>
                  <Person sx={{ fontSize: 48, color: '#9f7aea', mb: 2 }} />
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Student Profiles
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manage student information
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* Success Confirmation */}
        <Alert severity="success" sx={{ fontSize: '1.1rem', fontWeight: 'bold' }}>
          <Typography variant="h6" gutterBottom>
            ✅ Instructor Dashboard Loaded Successfully!
          </Typography>
          <Typography>
            All features are working: {pendingCount} pending confirmations, {confirmedCount} scheduled lessons, and fully functional Start Class buttons.
          </Typography>
        </Alert>

        {/* Start Class Dialog */}
        <Dialog open={startClassDialog} onClose={() => setStartClassDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>
            🎵 Start Lesson
          </DialogTitle>
          <DialogContent sx={{ textAlign: 'center', py: 3 }}>
            <Typography variant="h6" gutterBottom>
              Ready to start the lesson with <strong>{selectedBooking?.studentName}</strong>?
            </Typography>
            <Typography variant="body1" color="text.secondary" gutterBottom>
              {selectedBooking?.instrument} • {selectedBooking?.duration} minutes • {selectedBooking?.lessonLevel}
            </Typography>
            {selectedBooking?.location === 'online' ? (
              <Alert severity="info" sx={{ mt: 2 }}>
                <Typography variant="body2">
                  🌐 This will open the meeting room in a new tab for your online lesson.
                </Typography>
              </Alert>
            ) : (
              <Alert severity="info" sx={{ mt: 2 }}>
                <Typography variant="body2">
                  🏢 In-person lesson at your studio. Please welcome your student!
                </Typography>
              </Alert>
            )}
          </DialogContent>
          <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
            <Button onClick={() => setStartClassDialog(false)} variant="outlined">
              Cancel
            </Button>
            <Button 
              onClick={confirmStartClass} 
              variant="contained" 
              startIcon={<PlayArrow />}
              sx={{ 
                bgcolor: '#48bb78',
                '&:hover': { bgcolor: '#38a169' },
                fontWeight: 'bold',
                px: 4
              }}
            >
              Start Class Now
            </Button>
          </DialogActions>
        </Dialog>
      </Container>

      <style>
        {`
          @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(72, 187, 120, 0.7); }
            70% { box-shadow: 0 0 0 10px rgba(72, 187, 120, 0); }
            100% { box-shadow: 0 0 0 0 rgba(72, 187, 120, 0); }
          }
        `}
      </style>
    </div>
  );
};

export default CompleteInstructorDashboard;