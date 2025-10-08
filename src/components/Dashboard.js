import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../AuthContext';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Chip,
  Badge,
  Alert,
  Snackbar,
  CircularProgress,
  Divider
} from '@mui/material';
import {
  Assignment as AssignmentIcon,
  School as SchoolIcon,
  Payment as PaymentIcon,
  Notifications as NotificationIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  AttachMoney as MoneyIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
  MusicNote as MusicIcon,
  Close as CloseIcon
} from '@mui/icons-material';
// Removed date-fns dependency for simplicity

const Dashboard = () => {
  const { user, token } = useContext(AuthContext);
  const [dashboardStats] = useState({}); // Empty object to prevent undefined errors
  // Notifications functionality removed - handled in individual role dashboards
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

  // Form states
  const [lessonForm, setLessonForm] = useState({
    mentor: '',
    instrument: '',
    lessonType: 'online',
    duration: 60,
    scheduledDate: '',
    scheduledTime: '',
    meetingLink: '',
    venue: ''
  });

  const [paymentForm, setPaymentForm] = useState({
    mentorId: '',
    amount: '',
    paymentMethod: 'upi',
    upiId: '',
    description: ''
  });

  useEffect(() => {
    if (user && token) {
      if (user.role === 'admin') {
        fetchUsers();
      }
    }
    setLoading(false);
  }, [user, token]);

  // Remove non-existent API calls for now
  // const fetchDashboardData = async () => {
  //   // Will be implemented when dashboard stats endpoint is created
  // };

  // Notifications fetch functionality removed

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/users', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleAssignMentor = async (studentId, mentorId) => {
    try {
      const response = await fetch('http://localhost:5001/api/admin/assign-mentor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ studentId, mentorId })
      });

      if (response.ok) {
        setSnackbar({ open: true, message: 'Mentor assigned successfully!', severity: 'success' });
        fetchUsers();
        // fetchDashboardData(); // Removed - function doesn't exist
      } else {
        const error = await response.json();
        setSnackbar({ open: true, message: error.message, severity: 'error' });
      }
    } catch (error) {
      setSnackbar({ open: true, message: 'Assignment failed', severity: 'error' });
    }
    setOpenDialog(false);
  };

  const handleAutoAssignMentor = async (studentId) => {
    try {
      const response = await fetch('http://localhost:5001/api/admin/auto-assign-mentor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ studentId })
      });

      if (response.ok) {
        const data = await response.json();
        setSnackbar({ open: true, message: `Auto-assigned mentor: ${data.mentor.name}`, severity: 'success' });
        fetchUsers();
        // fetchDashboardData(); // Removed - function doesn't exist
      } else {
        const error = await response.json();
        setSnackbar({ open: true, message: error.message, severity: 'error' });
      }
    } catch (error) {
      setSnackbar({ open: true, message: 'Auto-assignment failed', severity: 'error' });
    }
  };

  const handleBookLesson = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/lessons/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...lessonForm,
          scheduledDate: new Date(lessonForm.scheduledDate)
        })
      });

      if (response.ok) {
        setSnackbar({ open: true, message: 'Lesson booked successfully!', severity: 'success' });
        // fetchDashboardData(); // Removed - function doesn't exist
        setLessonForm({
          mentor: '',
          instrument: '',
          lessonType: 'online',
          duration: 60,
          scheduledDate: '',
          scheduledTime: '',
          meetingLink: '',
          venue: ''
        });
      } else {
        const error = await response.json();
        setSnackbar({ open: true, message: error.message, severity: 'error' });
      }
    } catch (error) {
      setSnackbar({ open: true, message: 'Booking failed', severity: 'error' });
    }
    setOpenDialog(false);
  };

  const handleProcessPayment = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/payments/process', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(paymentForm)
      });

      if (response.ok) {
        const data = await response.json();
        setSnackbar({ open: true, message: `Payment initiated! Transaction ID: ${data.transactionId}`, severity: 'success' });
        // fetchDashboardData(); // Removed - function doesn't exist
        setPaymentForm({
          mentorId: '',
          amount: '',
          paymentMethod: 'upi',
          upiId: '',
          description: ''
        });
      } else {
        const error = await response.json();
        setSnackbar({ open: true, message: error.message, severity: 'error' });
      }
    } catch (error) {
      setSnackbar({ open: true, message: 'Payment failed', severity: 'error' });
    }
    setOpenDialog(false);
  };

  // markNotificationRead function removed - functionality moved to individual dashboards

  const openAssignmentDialog = (student) => {
    setSelectedUser(student);
    setDialogType('assignment');
    setOpenDialog(true);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  const renderAdminDashboard = () => (
    <Grid container spacing={3}>
      {/* Stats Cards */}
      <Grid item xs={12} md={3}>
        <Card 
          elevation={0}
          sx={{ 
            border: '1px solid #e2e8f0', 
            borderRadius: 2,
            '&:hover': {
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, mb: 1 }}>
                  Total Students
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#2d3748' }}>
                  {dashboardStats?.totalStudents || 0}
                </Typography>
              </Box>
              <Box 
                sx={{ 
                  backgroundColor: '#e6fffa', 
                  borderRadius: 2, 
                  p: 1.5, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center' 
                }}
              >
                <SchoolIcon sx={{ color: '#319795', fontSize: 24 }} />
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      
      <Grid item xs={12} md={3}>
        <Card 
          elevation={0}
          sx={{ 
            border: '1px solid #e2e8f0', 
            borderRadius: 2,
            '&:hover': {
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, mb: 1 }}>
                  Total Mentors
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#2d3748' }}>
                  {dashboardStats?.totalMentors || 0}
                </Typography>
              </Box>
              <Box 
                sx={{ 
                  backgroundColor: '#fef5e7', 
                  borderRadius: 2, 
                  p: 1.5, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center' 
                }}
              >
                <PersonIcon sx={{ color: '#d69e2e', fontSize: 24 }} />
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      
      <Grid item xs={12} md={3}>
        <Card 
          elevation={0}
          sx={{ 
            border: '1px solid #e2e8f0', 
            borderRadius: 2,
            '&:hover': {
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, mb: 1 }}>
                  Total Lessons
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#2d3748' }}>
                  {dashboardStats?.totalLessons || 0}
                </Typography>
              </Box>
              <Box 
                sx={{ 
                  backgroundColor: '#ebf8ff', 
                  borderRadius: 2, 
                  p: 1.5, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center' 
                }}
              >
                <CalendarIcon sx={{ color: '#3182ce', fontSize: 24 }} />
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      
      <Grid item xs={12} md={3}>
        <Card 
          elevation={0}
          sx={{ 
            border: '1px solid #e2e8f0', 
            borderRadius: 2,
            '&:hover': {
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Box>
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, mb: 1 }}>
                  Total Revenue
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: '#2d3748' }}>
                  ₹{dashboardStats?.totalRevenue || 0}
                </Typography>
              </Box>
              <Box 
                sx={{ 
                  backgroundColor: '#f0fff4', 
                  borderRadius: 2, 
                  p: 1.5, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center' 
                }}
              >
                <MoneyIcon sx={{ color: '#38a169', fontSize: 24 }} />
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Students needing mentor assignment */}
      <Grid item xs={12} md={6}>
        <Card 
          elevation={0}
          sx={{ 
            border: '1px solid #e2e8f0', 
            borderRadius: 2,
            '&:hover': {
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#2d3748', mb: 2 }}>
              Students Needing Mentor Assignment ({dashboardStats?.pendingAssignments || 0})
            </Typography>
            <List>
              {users.filter(u => u.role === 'student' && !u.assignedMentor).slice(0, 5).map((student) => (
                <ListItem key={student._id}>
                  <ListItemText
                    primary={`${student.firstName} ${student.lastName}`}
                    secondary={`Instruments: ${student.preferredInstruments?.join(', ') || 'None'}`}
                  />
                  <ListItemSecondaryAction>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => openAssignmentDialog(student)}
                      sx={{ 
                        mr: 1, 
                        borderColor: '#e2e8f0',
                        color: '#4a5568',
                        '&:hover': {
                          borderColor: '#cbd5e0',
                          backgroundColor: '#f7fafc'
                        }
                      }}
                    >
                      Assign
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      onClick={() => handleAutoAssignMentor(student._id)}
                      sx={{
                        backgroundColor: '#2d3748',
                        '&:hover': {
                          backgroundColor: '#1a202c'
                        }
                      }}
                    >
                      Auto-Assign
                    </Button>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Grid>

      {/* Recent Registrations */}
      <Grid item xs={12} md={6}>
        <Card 
          elevation={0}
          sx={{ 
            border: '1px solid #e2e8f0', 
            borderRadius: 2,
            '&:hover': {
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#2d3748', mb: 2 }}>Recent Registrations</Typography>
            <List>
              {dashboardStats?.recentRegistrations?.map((reg) => (
                <ListItem key={reg._id}>
                  <ListItemText
                    primary={`${reg.firstName} ${reg.lastName}`}
                    secondary={`${reg.role} - ${new Date(reg.registrationDate).toLocaleDateString()}`}
                  />
                  <Chip label={reg.role} size="small" color={reg.role === 'student' ? 'primary' : 'secondary'} />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const renderMentorDashboard = () => (
    <Grid container spacing={3}>
      {/* Stats Cards */}
      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Box display="flex" alignItems="center">
              <SchoolIcon color="primary" />
              <Box ml={2}>
                <Typography variant="h4">{dashboardStats?.totalStudents || 0}</Typography>
                <Typography color="textSecondary">My Students</Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      
      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Box display="flex" alignItems="center">
              <CalendarIcon color="info" />
              <Box ml={2}>
                <Typography variant="h4">{dashboardStats?.totalLessons || 0}</Typography>
                <Typography color="textSecondary">Total Lessons</Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      
      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Box display="flex" alignItems="center">
              <MoneyIcon color="success" />
              <Box ml={2}>
                <Typography variant="h4">₹{dashboardStats?.totalEarnings || 0}</Typography>
                <Typography color="textSecondary">Total Earnings</Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Upcoming Lessons */}
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>Upcoming Lessons</Typography>
            <List>
              {dashboardStats?.upcomingLessons?.map((lesson) => (
                <ListItem key={lesson._id}>
                  <ListItemText
                    primary={`${lesson.student?.firstName} ${lesson.student?.lastName} - ${lesson.instrument}`}
                    secondary={`${new Date(lesson.scheduledDate).toLocaleDateString()} at ${lesson.scheduledTime} (${lesson.duration} min)`}
                  />
                  <Chip 
                    label={lesson.lessonType} 
                    size="small" 
                    color={lesson.lessonType === 'online' ? 'primary' : 'secondary'} 
                  />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const renderStudentDashboard = () => (
    <Grid container spacing={3}>
      {/* Stats Cards */}
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Box display="flex" alignItems="center">
              <CalendarIcon color="info" />
              <Box ml={2}>
                <Typography variant="h4">{dashboardStats?.totalLessons || 0}</Typography>
                <Typography color="textSecondary">Total Lessons</Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>
      
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Box display="flex" alignItems="center">
              <MoneyIcon color="error" />
              <Box ml={2}>
                <Typography variant="h4">₹{dashboardStats?.totalSpent || 0}</Typography>
                <Typography color="textSecondary">Total Spent</Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Assigned Mentor */}
      {dashboardStats?.assignedMentor && (
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>My Mentor</Typography>
              <Box>
                <Typography variant="body1">
                  {dashboardStats.assignedMentor.firstName} {dashboardStats.assignedMentor.lastName}
                </Typography>
                <Box display="flex" alignItems="center" mt={1}>
                  <PhoneIcon fontSize="small" />
                  <Typography variant="body2" sx={{ ml: 1 }}>
                    {dashboardStats.assignedMentor.phone}
                  </Typography>
                </Box>
                <Box display="flex" alignItems="center" mt={1}>
                  <EmailIcon fontSize="small" />
                  <Typography variant="body2" sx={{ ml: 1 }}>
                    {dashboardStats.assignedMentor.email}
                  </Typography>
                </Box>
                <Box display="flex" alignItems="center" mt={1}>
                  <MusicIcon fontSize="small" />
                  <Typography variant="body2" sx={{ ml: 1 }}>
                    {dashboardStats.assignedMentor.instruments?.join(', ')}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
            <CardActions>
              <Button 
                size="small" 
                color="primary" 
                onClick={() => {
                  setDialogType('lesson');
                  setLessonForm({...lessonForm, mentor: dashboardStats.assignedMentor._id});
                  setOpenDialog(true);
                }}
              >
                Book Lesson
              </Button>
              <Button 
                size="small" 
                color="secondary"
                onClick={() => {
                  setDialogType('payment');
                  setPaymentForm({...paymentForm, mentorId: dashboardStats.assignedMentor._id});
                  setOpenDialog(true);
                }}
              >
                Make Payment
              </Button>
            </CardActions>
          </Card>
        </Grid>
      )}

      {/* No mentor assigned */}
      {!dashboardStats?.assignedMentor && (
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Mentor Assignment</Typography>
              <Typography variant="body2" color="textSecondary">
                You don't have a mentor assigned yet. Our admin will assign one based on your preferred instruments soon.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      )}

      {/* Upcoming Lessons */}
      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>Upcoming Lessons</Typography>
            <List>
              {dashboardStats?.upcomingLessons?.map((lesson) => (
                <ListItem key={lesson._id}>
                  <ListItemText
                    primary={`${lesson.mentor?.firstName} ${lesson.mentor?.lastName} - ${lesson.instrument}`}
                    secondary={`${new Date(lesson.scheduledDate).toLocaleDateString()} at ${lesson.scheduledTime} (${lesson.duration} min)`}
                  />
                  <Chip 
                    label={lesson.lessonType} 
                    size="small" 
                    color={lesson.lessonType === 'online' ? 'primary' : 'secondary'} 
                  />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        {user.role === 'admin' ? 'Admin Dashboard' : 
         user.role === 'mentor' ? 'Mentor Dashboard' : 'Student Dashboard'}
      </Typography>

      {/* Notifications section removed - functionality moved to role-specific dashboards */}

      {/* Role-specific dashboards */}
      {user.role === 'admin' && renderAdminDashboard()}
      {user.role === 'mentor' && renderMentorDashboard()}
      {user.role === 'student' && renderStudentDashboard()}

      {/* Dialogs */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        {dialogType === 'assignment' && (
          <>
            <DialogTitle>Assign Mentor to {selectedUser?.firstName} {selectedUser?.lastName}</DialogTitle>
            <DialogContent>
              <Typography variant="body2" gutterBottom>
                Student's preferred instruments: {selectedUser?.preferredInstruments?.join(', ') || 'None specified'}
              </Typography>
              <FormControl fullWidth margin="normal">
                <InputLabel>Select Mentor</InputLabel>
                <Select
                  value={selectedUser?.assignedMentor || ''}
                  onChange={(e) => setSelectedUser({...selectedUser, assignedMentor: e.target.value})}
                >
                  {users.filter(u => u.role === 'mentor').map((mentor) => (
                    <MenuItem key={mentor._id} value={mentor._id}>
                      {mentor.firstName} {mentor.lastName} - {mentor.instruments?.join(', ')} ({mentor.currentStudents?.length || 0}/{mentor.maxStudents} students)
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
              <Button 
                onClick={() => handleAssignMentor(selectedUser._id, selectedUser.assignedMentor)}
                variant="contained"
              >
                Assign Mentor
              </Button>
            </DialogActions>
          </>
        )}

        {dialogType === 'lesson' && (
          <>
            <DialogTitle>Book a Lesson</DialogTitle>
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    label="Instrument"
                    fullWidth
                    value={lessonForm.instrument}
                    onChange={(e) => setLessonForm({...lessonForm, instrument: e.target.value})}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={6}>
                  <FormControl fullWidth margin="normal">
                    <InputLabel>Lesson Type</InputLabel>
                    <Select
                      value={lessonForm.lessonType}
                      onChange={(e) => setLessonForm({...lessonForm, lessonType: e.target.value})}
                    >
                      <MenuItem value="online">Online</MenuItem>
                      <MenuItem value="offline">Offline</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="Duration (minutes)"
                    type="number"
                    fullWidth
                    value={lessonForm.duration}
                    onChange={(e) => setLessonForm({...lessonForm, duration: parseInt(e.target.value)})}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="Date"
                    type="date"
                    fullWidth
                    value={lessonForm.scheduledDate}
                    onChange={(e) => setLessonForm({...lessonForm, scheduledDate: e.target.value})}
                    margin="normal"
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    label="Time"
                    type="time"
                    fullWidth
                    value={lessonForm.scheduledTime}
                    onChange={(e) => setLessonForm({...lessonForm, scheduledTime: e.target.value})}
                    margin="normal"
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                {lessonForm.lessonType === 'online' && (
                  <Grid item xs={12}>
                    <TextField
                      label="Meeting Link"
                      fullWidth
                      value={lessonForm.meetingLink}
                      onChange={(e) => setLessonForm({...lessonForm, meetingLink: e.target.value})}
                      margin="normal"
                    />
                  </Grid>
                )}
                {lessonForm.lessonType === 'offline' && (
                  <Grid item xs={12}>
                    <TextField
                      label="Venue"
                      fullWidth
                      value={lessonForm.venue}
                      onChange={(e) => setLessonForm({...lessonForm, venue: e.target.value})}
                      margin="normal"
                    />
                  </Grid>
                )}
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
              <Button onClick={handleBookLesson} variant="contained">Book Lesson</Button>
            </DialogActions>
          </>
        )}

        {dialogType === 'payment' && (
          <>
            <DialogTitle>Make Payment</DialogTitle>
            <DialogContent>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <TextField
                    label="Amount (₹)"
                    type="number"
                    fullWidth
                    value={paymentForm.amount}
                    onChange={(e) => setPaymentForm({...paymentForm, amount: e.target.value})}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={6}>
                  <FormControl fullWidth margin="normal">
                    <InputLabel>Payment Method</InputLabel>
                    <Select
                      value={paymentForm.paymentMethod}
                      onChange={(e) => setPaymentForm({...paymentForm, paymentMethod: e.target.value})}
                    >
                      <MenuItem value="upi">UPI</MenuItem>
                      <MenuItem value="card">Card</MenuItem>
                      <MenuItem value="cash">Cash</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                {paymentForm.paymentMethod === 'upi' && (
                  <Grid item xs={12}>
                    <TextField
                      label="UPI ID"
                      fullWidth
                      value={paymentForm.upiId}
                      onChange={(e) => setPaymentForm({...paymentForm, upiId: e.target.value})}
                      margin="normal"
                      placeholder="your-upi@paytm"
                    />
                  </Grid>
                )}
                <Grid item xs={12}>
                  <TextField
                    label="Description"
                    fullWidth
                    multiline
                    rows={2}
                    value={paymentForm.description}
                    onChange={(e) => setPaymentForm({...paymentForm, description: e.target.value})}
                    margin="normal"
                  />
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
              <Button onClick={handleProcessPayment} variant="contained">Process Payment</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Snackbar for user feedback */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({...snackbar, open: false})}
      >
        <Alert 
          onClose={() => setSnackbar({...snackbar, open: false})} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Dashboard;