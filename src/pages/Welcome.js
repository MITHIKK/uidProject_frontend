import React from 'react';
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Chip
} from '@mui/material';
import {
  School,
  Person,
  MusicNote,
  Assessment
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="welcome-page">
      <Container maxWidth="lg">
        <Box className="welcome-hero" sx={{ textAlign: 'center' }}>
          <MusicNote className="music-note-icon" sx={{ fontSize: 80, color: 'white', mb: 2 }} />
          <Typography variant="h2" component="h1" className="welcome-title" gutterBottom>
            Welcome to Music Lesson System
          </Typography>
          <Typography variant="h5" sx={{ color: 'rgba(255,255,255,0.9)', mb: 4 }}>
            A comprehensive platform for managing music lessons, bookings, and payments
          </Typography>
          
          <Box sx={{ mt: 4 }}>
            <Button
              className="login-button"
              size="large"
              onClick={() => navigate('/login')}
              sx={{ mr: 3, minWidth: 120 }}
            >
              Login
            </Button>
            <Button
              className="register-button"
              size="large"
              onClick={() => navigate('/complete-registration')}
              sx={{ minWidth: 140 }}
            >
              Register New Account
            </Button>
          </Box>
        </Box>


        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <Card className="feature-card">
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                  🎯 Key Features
                </Typography>
              <List>
                <ListItem>
                  <ListItemText primary="Role-based authentication (Admin, Instructor, Student)" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Comprehensive lesson booking system" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Payment processing and tracking" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Student-instructor feedback system" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Dynamic reports and analytics" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Auto-save functionality" />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
          
          <Grid item xs={12} md={6}>
            <Card className="sample-data-card">
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                  📊 Sample Data Included
                </Typography>
              <List>
                <ListItem>
                  <ListItemText primary="3 Music Instructors (Piano, Guitar, Violin)" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="3 Student accounts with different experience levels" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Sample lesson bookings and schedules" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Payment records and transaction history" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Student feedback and ratings" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Complete user profiles with realistic data" />
                </ListItem>
              </List>
            </CardContent>
          </Card>
          </Grid>
        </Grid>
      </Container>
    </div>
  );
};

export default Welcome;