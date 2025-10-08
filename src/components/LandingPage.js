import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  Rating,
  Chip,
  Paper,
  Stack,
  IconButton,
  Fade,
  Slide,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  MusicNote,
  School,
  Payment,
  VideoCall,
  Schedule,
  Star,
  PlayArrow,
  Phone,
  Email,
  LocationOn,
  ArrowForward,
  CheckCircle,
  Piano,
  MusicNote as Guitar,
  Mic,
  Headphones
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <Schedule />,
      title: 'Flexible Scheduling',
      description: 'Book lessons at your convenience with our 24/7 booking system'
    },
    {
      icon: <VideoCall />,
      title: 'Online & Offline Lessons',
      description: 'Choose between in-person or virtual lessons with HD video quality'
    },
    {
      icon: <Payment />,
      title: 'Secure Payments',
      description: 'Safe and secure payment processing with multiple payment options'
    },
    {
      icon: <School />,
      title: 'Expert Instructors',
      description: 'Learn from certified professional musicians and teachers'
    }
  ];

  const instruments = [
    { name: 'Piano', icon: <Piano />, students: 150, color: '#4a5568' },
    { name: 'Guitar', icon: <Guitar />, students: 200, color: '#4a5568' },
    { name: 'Vocals', icon: <Mic />, students: 120, color: '#4a5568' },
    { name: 'Drums', icon: <Headphones />, students: 80, color: '#4a5568' }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Piano Student',
      rating: 5,
      comment: 'Amazing platform! My piano skills have improved dramatically in just 3 months.',
      avatar: '/api/placeholder/60/60'
    },
    {
      name: 'Mike Chen',
      role: 'Guitar Student',
      rating: 5,
      comment: 'The instructors are incredibly talented and patient. Highly recommend!',
      avatar: '/api/placeholder/60/60'
    },
    {
      name: 'Emma Davis',
      role: 'Vocal Student',
      rating: 5,
      comment: 'Flexible scheduling and great teachers. Perfect for my busy lifestyle.',
      avatar: '/api/placeholder/60/60'
    }
  ];

  const stats = [
    { number: '500+', label: 'Happy Students' },
    { number: '50+', label: 'Expert Instructors' },
    { number: '10k+', label: 'Lessons Completed' },
    { number: '4.9★', label: 'Average Rating' }
  ];

  return (
    <Box sx={{ overflow: 'hidden' }}>
      {/* Header/Navigation */}
      <Box
        sx={{
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              py: 2
            }}
          >
            {/* Logo/Brand */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer'
              }}
              onClick={() => navigate('/')}
            >
              <MusicNote 
                sx={{ 
                  fontSize: 32, 
                  color: '#2d3748', 
                  mr: 1 
                }} 
              />
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 'bold',
                  color: '#2d3748',
                  display: { xs: 'none', sm: 'block' }
                }}
              >
                MusicLearn
              </Typography>
            </Box>

            {/* Navigation Buttons */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
                variant="outlined"
                sx={{
                  borderColor: '#cbd5e0',
                  color: '#4a5568',
                  fontWeight: 500,
                  px: 3,
                  py: 1,
                  '&:hover': {
                    borderColor: '#a0aec0',
                    bgcolor: '#f7fafc'
                  }
                }}
                onClick={() => navigate('/login')}
              >
                Login
              </Button>
              <Button
                variant="contained"
                sx={{
                  bgcolor: '#2d3748',
                  color: 'white',
                  fontWeight: 600,
                  px: 3,
                  py: 1,
                  '&:hover': {
                    bgcolor: '#1a202c',
                  }
                }}
                onClick={() => navigate('/register')}
              >
                Join Us
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Hero Section */}
      <Box
        sx={{
          backgroundColor: '#ffffff',
          color: '#2d3748',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
          borderBottom: '1px solid #e2e8f0'
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Fade in timeout={1000}>
                <Box>
                  <Typography
                    variant="h2"
                    component="h1"
                    sx={{
                      fontWeight: 'bold',
                      mb: 2,
                      fontSize: { xs: '2.5rem', md: '3.5rem' }
                    }}
                  >
                    Master Your Musical Journey
                  </Typography>
                  <Typography
                    variant="h5"
                    sx={{
                      mb: 4,
                      opacity: 0.9,
                      fontSize: { xs: '1.2rem', md: '1.5rem' }
                    }}
                  >
                    Learn from world-class instructors with flexible scheduling
                    and secure online payments
                  </Typography>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <Button
                      variant="contained"
                      size="large"
                      sx={{
                        bgcolor: '#2d3748',
                        color: 'white',
                        fontWeight: 600,
                        px: 4,
                        py: 1.5,
                        '&:hover': {
                          bgcolor: '#1a202c',
                        }
                      }}
                      onClick={() => navigate('/register')}
                    >
                      Start Learning Today
                    </Button>
                    <Button
                      variant="outlined"
                      size="large"
                      sx={{
                        borderColor: '#cbd5e0',
                        color: '#4a5568',
                        fontWeight: 500,
                        px: 4,
                        py: 1.5,
                        '&:hover': {
                          borderColor: '#a0aec0',
                          bgcolor: '#f7fafc'
                        }
                      }}
                      startIcon={<PlayArrow />}
                    >
                      Watch Demo
                    </Button>
                  </Stack>
                </Box>
              </Fade>
            </Grid>
            <Grid item xs={12} md={6}>
              <Slide direction="left" in timeout={1200}>
                <Box
                  sx={{
                    position: 'relative',
                    textAlign: 'center'
                  }}
                >
                  <Box
                    component="img"
                    src="/api/placeholder/400/300"
                    alt="Music Learning"
                    sx={{
                      width: '100%',
                      maxWidth: 400,
                      borderRadius: 4,
                      boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                    }}
                  />
                </Box>
              </Slide>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={3}>
          {stats.map((stat, index) => (
            <Grid item xs={6} md={3} key={index}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  textAlign: 'center',
                  backgroundColor: '#f8f9fa',
                  border: '1px solid #e2e8f0',
                  borderRadius: 2
                }}
              >
                <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#2d3748' }}>
                  {stat.number}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {stat.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Join Options Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h3"
          component="h2"
          sx={{ textAlign: 'center', mb: 6, fontWeight: 'bold', color: '#2d3748' }}
        >
          Join Our Community
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} md={5}>
            <Card
              sx={{
                p: 4,
                textAlign: 'center',
                height: '100%',
                transition: 'all 0.3s ease-in-out',
                border: '2px solid #e2e8f0',
                '&:hover': {
                  borderColor: '#2d3748',
                  boxShadow: '0 8px 25px rgba(45, 55, 72, 0.1)',
                  transform: 'translateY(-4px)'
                }
              }}
            >
              <School sx={{ fontSize: 60, color: '#2d3748', mb: 2 }} />
              <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2, color: '#2d3748' }}>
                For Students
              </Typography>
              <Typography variant="body1" sx={{ mb: 3, color: '#4a5568', lineHeight: 1.6 }}>
                Learn from expert instructors, book flexible lessons, and master your favorite instruments with personalized guidance.
              </Typography>
              <Button
                variant="contained"
                size="large"
                sx={{
                  bgcolor: '#2d3748',
                  color: 'white',
                  fontWeight: 600,
                  px: 4,
                  py: 1.5,
                  '&:hover': {
                    bgcolor: '#1a202c',
                  }
                }}
                onClick={() => navigate('/register')}
              >
                Join as Student
              </Button>
            </Card>
          </Grid>
          <Grid item xs={12} md={5}>
            <Card
              sx={{
                p: 4,
                textAlign: 'center',
                height: '100%',
                transition: 'all 0.3s ease-in-out',
                border: '2px solid #e2e8f0',
                '&:hover': {
                  borderColor: '#2d3748',
                  boxShadow: '0 8px 25px rgba(45, 55, 72, 0.1)',
                  transform: 'translateY(-4px)'
                }
              }}
            >
              <MusicNote sx={{ fontSize: 60, color: '#2d3748', mb: 2 }} />
              <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2, color: '#2d3748' }}>
                For Instructors
              </Typography>
              <Typography variant="body1" sx={{ mb: 3, color: '#4a5568', lineHeight: 1.6 }}>
                Share your musical expertise, manage your schedule, connect with passionate students, and grow your teaching career.
              </Typography>
              <Button
                variant="contained"
                size="large"
                sx={{
                  bgcolor: '#2d3748',
                  color: 'white',
                  fontWeight: 600,
                  px: 4,
                  py: 1.5,
                  '&:hover': {
                    bgcolor: '#1a202c',
                  }
                }}
                onClick={() => navigate('/register')}
              >
                Join as Instructor
              </Button>
            </Card>
          </Grid>
        </Grid>
        
        {/* Login reminder */}
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography variant="body1" sx={{ color: '#4a5568', mb: 2 }}>
            Already have an account?
          </Typography>
          <Button
            variant="outlined"
            sx={{
              borderColor: '#cbd5e0',
              color: '#4a5568',
              fontWeight: 500,
              px: 4,
              py: 1,
              '&:hover': {
                borderColor: '#a0aec0',
                bgcolor: '#f7fafc'
              }
            }}
            onClick={() => navigate('/login')}
          >
            Login Here
          </Button>
        </Box>
      </Container>

      {/* Instruments Section */}
      <Box sx={{ bgcolor: '#f8f9fa', py: 8 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            component="h2"
            sx={{ textAlign: 'center', mb: 6, fontWeight: 'bold' }}
          >
            Popular Instruments
          </Typography>
          <Grid container spacing={4}>
            {instruments.map((instrument, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    cursor: 'pointer',
                    transition: 'transform 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 3
                    }
                  }}
                >
                  <CardContent sx={{ textAlign: 'center', p: 4 }}>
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
                    <Typography variant="h5" sx={{ mb: 1, fontWeight: 'bold' }}>
                      {instrument.name}
                    </Typography>
                    <Typography color="text.secondary">
                      {instrument.students} active students
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h3"
          component="h2"
          sx={{ textAlign: 'center', mb: 6, fontWeight: 'bold' }}
        >
          Why Choose Us?
        </Typography>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Card
                sx={{
                  p: 4,
                  height: '100%',
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    boxShadow: 6,
                    transform: 'translateY(-4px)'
                  }
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                  <Box
                    sx={{
                      bgcolor: '#e2e8f0',
                      color: '#4a5568',
                      p: 2,
                      borderRadius: 2,
                      mr: 3,
                      mt: 1
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Box>
                    <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
                      {feature.title}
                    </Typography>
                    <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                      {feature.description}
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Testimonials Section */}
      <Box sx={{ bgcolor: '#f8f9fa', py: 8 }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            component="h2"
            sx={{
              textAlign: 'center',
              mb: 6,
              fontWeight: 'bold',
              color: '#2d3748'
            }}
          >
            What Our Students Say
          </Typography>
          <Box sx={{ textAlign: 'center' }}>
            <Fade in key={currentTestimonial}>
              <Card sx={{ maxWidth: 600, mx: 'auto', p: 4 }}>
                <Avatar
                  sx={{ width: 80, height: 80, mx: 'auto', mb: 2 }}
                  src={testimonials[currentTestimonial].avatar}
                />
                <Rating
                  value={testimonials[currentTestimonial].rating}
                  readOnly
                  sx={{ mb: 2 }}
                />
                <Typography variant="h6" sx={{ mb: 2, fontStyle: 'italic' }}>
                  "{testimonials[currentTestimonial].comment}"
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                  {testimonials[currentTestimonial].name}
                </Typography>
                <Typography color="text.secondary">
                  {testimonials[currentTestimonial].role}
                </Typography>
              </Card>
            </Fade>
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          backgroundColor: '#2d3748',
          py: 8,
          color: 'white'
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant="h3"
              component="h2"
              sx={{ mb: 2, fontWeight: 'bold' }}
            >
              Ready to Start Your Musical Journey?
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
              Join thousands of students who are already learning with us
            </Typography>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              justifyContent="center"
            >
              <Button
                variant="contained"
                size="large"
                sx={{
                  bgcolor: 'white',
                  color: '#2d3748',
                  fontWeight: 600,
                  px: 4,
                  py: 1.5,
                  '&:hover': {
                    bgcolor: '#f7fafc'
                  }
                }}
                endIcon={<ArrowForward />}
                onClick={() => navigate('/register')}
              >
                Get Started Now
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderColor: 'white',
                  color: 'white',
                  fontWeight: 500,
                  px: 4,
                  py: 1.5,
                  '&:hover': {
                    borderColor: 'white',
                    bgcolor: 'rgba(255,255,255,0.1)'
                  }
                }}
                onClick={() => navigate('/login')}
              >
                I'm Already a Student
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ bgcolor: '#1a202c', color: 'white', py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                🎵 Music Academy
              </Typography>
              <Typography sx={{ mb: 2, opacity: 0.8 }}>
                Your premier destination for online and offline music education
              </Typography>
              <Stack direction="row" spacing={1}>
                <IconButton sx={{ color: 'white' }}>
                  <Phone />
                </IconButton>
                <IconButton sx={{ color: 'white' }}>
                  <Email />
                </IconButton>
                <IconButton sx={{ color: 'white' }}>
                  <LocationOn />
                </IconButton>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                Quick Links
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button sx={{ color: 'white', justifyContent: 'flex-start' }}>
                  About Us
                </Button>
                <Button sx={{ color: 'white', justifyContent: 'flex-start' }}>
                  Instructors
                </Button>
                <Button sx={{ color: 'white', justifyContent: 'flex-start' }}>
                  Pricing
                </Button>
                <Button sx={{ color: 'white', justifyContent: 'flex-start' }}>
                  Contact
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                Contact Info
              </Typography>
              <Typography sx={{ mb: 1, opacity: 0.8 }}>
                📞 +1 (555) 123-4567
              </Typography>
              <Typography sx={{ mb: 1, opacity: 0.8 }}>
                ✉️ info@musicacademy.com
              </Typography>
              <Typography sx={{ opacity: 0.8 }}>
                📍 123 Music Street, Harmony City
              </Typography>
            </Grid>
          </Grid>
          <Box
            sx={{
              borderTop: '1px solid rgba(255,255,255,0.2)',
              mt: 4,
              pt: 4,
              textAlign: 'center'
            }}
          >
            <Typography sx={{ opacity: 0.6 }}>
              © 2024 Music Academy. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;