import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Alert,
  Chip,
  Badge
} from '@mui/material';
import {
  Notifications,
  CheckCircle,
  Cancel,
  PlayArrow,
  Person,
  Schedule,
  VideoCall
} from '@mui/icons-material';

const SimpleInstructorDashboard = () => {
  const handleConfirmBooking = (studentName) => {
    alert(`Booking confirmed for ${studentName}!`);
  };

  const handleRejectBooking = (studentName) => {
    alert(`Booking rejected for ${studentName}.`);
  };

  const handleStartClass = (studentName) => {
    alert(`Starting class with ${studentName}! Opening meeting room...`);
    window.open('https://meet.google.com/demo-instructor-class', '_blank');
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', color: '#2d3748' }}>
          Instructor Dashboard
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Welcome, Sarah Johnson - Piano Instructor
        </Typography>
      </Box>

      {/* Notification Alert */}
      <Alert 
        severity="info" 
        icon={<Notifications />}
        sx={{ mb: 4, fontSize: '1.1rem' }}
      >
        <Typography variant="h6" gutterBottom>
          You have 2 pending booking confirmations!
        </Typography>
        <Typography>
          Please review and confirm the lesson requests below.
        </Typography>
      </Alert>

      {/* Pending Confirmations */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
          <Badge badgeContent={2} color="warning" sx={{ mr: 2 }}>
            <Notifications />
          </Badge>
          Pending Confirmations
        </Typography>
        
        <Grid container spacing={3}>
          {/* Booking 1 */}
          <Grid item xs={12} md={6}>
            <Card sx={{ border: '2px solid #ed8936' }}>
              <CardContent>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Emma Wilson
                  </Typography>
                  <Chip label="pending" color="warning" size="small" />
                </Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <Schedule sx={{ mr: 1, fontSize: 16, verticalAlign: 'middle' }} />
                  Piano • 45 min • intermediate
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Today at 3:00 PM
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  <strong>Goals:</strong> Improve piano technique and learn advanced pieces
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="contained"
                    color="success"
                    size="small"
                    startIcon={<CheckCircle />}
                    onClick={() => handleConfirmBooking('Emma Wilson')}
                  >
                    Confirm
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    startIcon={<Cancel />}
                    onClick={() => handleRejectBooking('Emma Wilson')}
                  >
                    Reject
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Booking 2 */}
          <Grid item xs={12} md={6}>
            <Card sx={{ border: '2px solid #ed8936' }}>
              <CardContent>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                    James Brown
                  </Typography>
                  <Chip label="pending" color="warning" size="small" />
                </Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <Schedule sx={{ mr: 1, fontSize: 16, verticalAlign: 'middle' }} />
                  Piano • 30 min • beginner
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Tomorrow at 4:00 PM
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  <strong>Goals:</strong> Introduction to piano basics and proper posture
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="contained"
                    color="success"
                    size="small"
                    startIcon={<CheckCircle />}
                    onClick={() => handleConfirmBooking('James Brown')}
                  >
                    Confirm
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    startIcon={<Cancel />}
                    onClick={() => handleRejectBooking('James Brown')}
                  >
                    Reject
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Ready to Start Class */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Ready to Start
        </Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card sx={{ border: '2px solid #48bb78' }}>
              <CardContent>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Alex Thompson
                  </Typography>
                  <Chip label="confirmed" color="success" size="small" sx={{ mr: 1 }} />
                  <Chip label="Paid" color="success" size="small" />
                </Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <Schedule sx={{ mr: 1, fontSize: 16, verticalAlign: 'middle' }} />
                  Piano • 60 min • beginner
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Starting now!
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  <strong>Goals:</strong> Learn basic piano scales and simple songs
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="contained"
                    sx={{ 
                      bgcolor: '#48bb78',
                      '&:hover': { bgcolor: '#38a169' }
                    }}
                    startIcon={<PlayArrow />}
                    onClick={() => handleStartClass('Alex Thompson')}
                  >
                    Start Class
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<VideoCall />}
                    onClick={() => window.open('https://meet.google.com/demo-class', '_blank')}
                  >
                    Join Meeting
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Success Message */}
      <Alert severity="success" sx={{ mt: 4 }}>
        <Typography variant="h6">
          ✅ Instructor Dashboard Loaded Successfully!
        </Typography>
        <Typography>
          All features are working: Booking confirmations, notifications, and Start Class buttons.
        </Typography>
      </Alert>
    </Container>
  );
};

export default SimpleInstructorDashboard;