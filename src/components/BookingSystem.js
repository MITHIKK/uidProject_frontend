import React, { useState, useEffect, useContext } from 'react';
import { instructorsData } from '../data/instructors';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Avatar,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Rating,
  Badge,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Alert,
  Snackbar,
  IconButton,
  Tabs,
  Tab,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Tooltip
} from '@mui/material';
import {
  Schedule,
  Person,
  MusicNote,
  VideoCall,
  LocationOn,
  Star,
  AccessTime,
  CalendarToday,
  Payment,
  Close,
  CheckCircle,
  Piano,
  MusicNote as Guitar,
  Mic,
  Headphones
} from '@mui/icons-material';
import { AuthContext } from '../AuthContext';

const BookingSystem = () => {
  const { user, token } = useContext(AuthContext);
  const [activeStep, setActiveStep] = useState(0);
  const [selectedInstrument, setSelectedInstrument] = useState('');
  const [selectedInstructor, setSelectedInstructor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [lessonType, setLessonType] = useState('online');
  const [duration, setDuration] = useState(60);
  const [instructors, setInstructors] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [bookingDetails, setBookingDetails] = useState({});
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [loading, setLoading] = useState(false);

  const instruments = [
    { name: 'Piano', icon: <Piano />, color: '#4a5568' },
    { name: 'Guitar', icon: <Guitar />, color: '#4a5568' },
    { name: 'Vocals', icon: <Mic />, color: '#4a5568' },
    { name: 'Violin', icon: <MusicNote />, color: '#4a5568' },
    { name: 'Drums', icon: <Headphones />, color: '#4a5568' },
    { name: 'Saxophone', icon: <MusicNote />, color: '#4a5568' }
  ];

  const steps = [
    'Select Instrument',
    'Choose Instructor',
    'Pick Date & Time',
    'Confirm Booking'
  ];

  useEffect(() => {
    if (selectedInstrument) {
      fetchInstructors();
    }
  }, [selectedInstrument]);

  useEffect(() => {
    if (selectedInstructor && selectedDate) {
      fetchAvailableSlots();
    }
  }, [selectedInstructor, selectedDate]);

  const fetchInstructors = () => {
    // Filter instructors from our comprehensive database based on selected instrument
    const filtered = instructorsData.filter(instructor => 
      instructor.instrument === selectedInstrument
    );
    setInstructors(filtered);
  };

  const fetchAvailableSlots = () => {
    // Mock available time slots - in real app, this would come from the backend
    const mockSlots = [
      '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'
    ];
    setAvailableSlots(mockSlots);
  };

  const handleNext = () => {
    if (validateStep()) {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const validateStep = () => {
    switch (activeStep) {
      case 0:
        if (!selectedInstrument) {
          showSnackbar('Please select an instrument', 'error');
          return false;
        }
        break;
      case 1:
        if (!selectedInstructor) {
          showSnackbar('Please select an instructor', 'error');
          return false;
        }
        break;
      case 2:
        if (!selectedDate || !selectedTime) {
          showSnackbar('Please select date and time', 'error');
          return false;
        }
        break;
      default:
        return true;
    }
    return true;
  };

  const handleBookLesson = () => {
    const bookingData = {
      mentor: selectedInstructor.id,
      instructor: selectedInstructor.name,
      instrument: selectedInstrument,
      lessonType,
      duration,
      scheduledDate: selectedDate,
      scheduledTime: selectedTime,
      price: selectedInstructor.price,
      totalAmount: ((selectedInstructor?.price || 50) * duration / 60).toFixed(0),
      meetingLink: lessonType === 'online' ? 'https://meet.google.com/generated-link' : '',
      venue: lessonType === 'offline' ? selectedInstructor.location || 'Music Academy' : '',
      instructorAvatar: selectedInstructor.avatar,
      instructorRating: selectedInstructor.rating,
      instructorExperience: selectedInstructor.experience,
      studentName: user?.firstName + ' ' + user?.lastName,
      studentEmail: user?.email
    };
    
    // Redirect to payment page with booking details
    window.location.href = `/payment?booking=${encodeURIComponent(JSON.stringify(bookingData))}`;
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const InstrumentSelection = () => (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
        What instrument would you like to learn?
      </Typography>
      <Grid container spacing={3}>
        {instruments.map((instrument, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              elevation={0}
              sx={{
                cursor: 'pointer',
                border: selectedInstrument === instrument.name ? '2px solid #2d3748' : '1px solid #e2e8f0',
                backgroundColor: selectedInstrument === instrument.name ? '#f7fafc' : '#ffffff',
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }
              }}
              onClick={() => setSelectedInstrument(instrument.name)}
            >
              <CardContent sx={{ textAlign: 'center', p: 3 }}>
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    bgcolor: instrument.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2,
                    color: 'white',
                    fontSize: '2rem'
                  }}
                >
                  {instrument.icon}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {instrument.name}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  const InstructorSelection = () => (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 1 }}>
        Choose your {selectedInstrument} instructor
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        {instructors.length} professional {selectedInstrument.toLowerCase()} instructors available
      </Typography>
      <Grid container spacing={3}>
        {instructors.map((instructor) => (
          <Grid item xs={12} md={6} key={instructor.id}>
            <Card
              elevation={0}
              sx={{
                cursor: 'pointer',
                border: selectedInstructor?.id === instructor.id ? '2px solid #2d3748' : '1px solid #e2e8f0',
                backgroundColor: selectedInstructor?.id === instructor.id ? '#f7fafc' : '#ffffff',
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  transform: 'translateY(-2px)'
                }
              }}
              onClick={() => setSelectedInstructor(instructor)}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    sx={{ width: 60, height: 60, mr: 2 }}
                    src={instructor.avatar}
                  >
                    {instructor.name?.charAt(0)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#2d3748' }}>
                      {instructor.name}
                    </Typography>
                    <Rating value={instructor.rating} size="small" readOnly />
                    <Typography color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                      {instructor.experience} experience
                    </Typography>
                  </Box>
                  <Chip
                    label={`$${instructor.price}/hr`}
                    sx={{ 
                      backgroundColor: '#e2e8f0',
                      color: '#2d3748'
                    }}
                    variant="outlined"
                  />
                </Box>
                
                <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                  {instructor.bio}
                </Typography>
                
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                  {instructor.specialties?.slice(0, 3).map((spec, index) => (
                    <Chip
                      key={index}
                      label={spec}
                      size="small"
                      sx={{
                        backgroundColor: '#f7fafc',
                        color: '#4a5568',
                        border: '1px solid #e2e8f0'
                      }}
                      variant="outlined"
                    />
                  ))}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Person fontSize="small" color="action" />
                    <Typography variant="caption" color="text.secondary">
                      {instructor.completedLessons || 0}+ lessons taught
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <AccessTime fontSize="small" color="action" />
                    <Typography variant="caption" color="text.secondary">
                      Response: {instructor.responseTime}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  const DateTimeSelection = () => (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
        Select date and time
      </Typography>
      
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Lesson Details
            </Typography>
            
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Lesson Type</InputLabel>
              <Select
                value={lessonType}
                label="Lesson Type"
                onChange={(e) => setLessonType(e.target.value)}
              >
                <MenuItem value="online">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <VideoCall />
                    Online (Video Call)
                  </Box>
                </MenuItem>
                <MenuItem value="offline">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationOn />
                    In-Person
                  </Box>
                </MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Duration</InputLabel>
              <Select
                value={duration}
                label="Duration"
                onChange={(e) => setDuration(e.target.value)}
              >
                <MenuItem value={30}>30 minutes</MenuItem>
                <MenuItem value={60}>60 minutes</MenuItem>
                <MenuItem value={90}>90 minutes</MenuItem>
              </Select>
            </FormControl>

            <TextField
              fullWidth
              type="date"
              label="Select Date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              inputProps={{ min: new Date().toISOString().split('T')[0] }}
              sx={{ mb: 2 }}
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Available Time Slots
            </Typography>
            
            {selectedDate ? (
              <Grid container spacing={1}>
                {availableSlots.map((slot) => (
                  <Grid item xs={6} sm={4} key={slot}>
                    <Button
                      variant={selectedTime === slot ? 'contained' : 'outlined'}
                      fullWidth
                      size="small"
                      onClick={() => setSelectedTime(slot)}
                      sx={{ minHeight: 40 }}
                    >
                      {slot}
                    </Button>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Alert severity="info">
                Please select a date to see available time slots
              </Alert>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );

  const BookingConfirmation = () => (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
        Confirm your booking
      </Typography>
      
      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>Lesson Details</Typography>
            <List>
              <ListItem>
                <ListItemIcon><MusicNote /></ListItemIcon>
                <ListItemText primary="Instrument" secondary={selectedInstrument} />
              </ListItem>
              <ListItem>
                <ListItemIcon><CalendarToday /></ListItemIcon>
                <ListItemText 
                  primary="Date & Time" 
                  secondary={`${new Date(selectedDate).toLocaleDateString()} at ${selectedTime}`} 
                />
              </ListItem>
              <ListItem>
                <ListItemIcon><AccessTime /></ListItemIcon>
                <ListItemText primary="Duration" secondary={`${duration} minutes`} />
              </ListItem>
              <ListItem>
                <ListItemIcon>{lessonType === 'online' ? <VideoCall /> : <LocationOn />}</ListItemIcon>
                <ListItemText primary="Type" secondary={lessonType === 'online' ? 'Online Lesson' : 'In-Person Lesson'} />
              </ListItem>
            </List>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>Instructor</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Avatar sx={{ width: 60, height: 60, mr: 2 }} src={selectedInstructor?.avatar}>
                {selectedInstructor?.name?.charAt(0)}
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#2d3748' }}>
                  {selectedInstructor?.name}
                </Typography>
                <Rating value={selectedInstructor?.rating} size="small" readOnly />
                <Typography color="text.secondary">
                  {selectedInstructor?.experience} experience
                </Typography>
              </Box>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6">Total Amount:</Typography>
              <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#2d3748' }}>
                ${((selectedInstructor?.price || 50) * duration / 60).toFixed(0)}
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      <Box sx={{ textAlign: 'center' }}>
        <Button
          variant="contained"
          size="large"
          onClick={handleBookLesson}
          disabled={loading}
          sx={{ 
            minWidth: 200,
            backgroundColor: '#2d3748',
            '&:hover': {
              backgroundColor: '#1a202c'
            }
          }}
        >
          {loading ? 'Booking...' : 'Confirm & Book Lesson'}
        </Button>
        <Typography variant="caption" display="block" sx={{ mt: 1, color: 'text.secondary' }}>
          You will be redirected to payment after booking
        </Typography>
      </Box>
    </Box>
  );

  const BookingSuccess = () => (
    <Box sx={{ textAlign: 'center', py: 4 }}>
      <CheckCircle sx={{ fontSize: 80, color: 'green', mb: 2 }} />
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: 'green' }}>
        Booking Confirmed!
      </Typography>
      <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
        Your lesson has been successfully booked. You will receive a confirmation email shortly.
      </Typography>
      
      <Paper sx={{ p: 3, mb: 3, maxWidth: 500, mx: 'auto' }}>
        <Typography variant="h6" gutterBottom>Booking Reference</Typography>
        <Typography variant="h4" sx={{ fontWeight: 'bold', color: 'primary.main', mb: 2 }}>
          #ML{Date.now().toString().slice(-6)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Save this reference number for future communication
        </Typography>
      </Paper>

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
        <Button variant="contained" href="/dashboard">
          Go to Dashboard
        </Button>
        <Button variant="outlined" onClick={() => window.location.reload()}>
          Book Another Lesson
        </Button>
      </Box>
    </Box>
  );

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return <InstrumentSelection />;
      case 1:
        return <InstructorSelection />;
      case 2:
        return <DateTimeSelection />;
      case 3:
        return <BookingConfirmation />;
      case 4:
        return <BookingSuccess />;
      default:
        return null;
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" sx={{ textAlign: 'center', mb: 4, fontWeight: 'bold' }}>
        Book Your Music Lesson
      </Typography>

      {activeStep < 4 && (
        <Paper sx={{ mb: 4, p: 2 }}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>
      )}

      <Box sx={{ mb: 4 }}>
        {renderStepContent(activeStep)}
      </Box>

      {activeStep < 4 && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
          >
            Back
          </Button>
          
          {activeStep < 3 ? (
            <Button
              variant="contained"
              onClick={handleNext}
            >
              Next
            </Button>
          ) : null}
        </Box>
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default BookingSystem;