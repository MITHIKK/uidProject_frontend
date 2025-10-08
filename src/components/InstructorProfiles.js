import React, { useState, useEffect } from 'react';
import { instructorsData } from '../data/instructors';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Avatar,
  Button,
  Chip,
  Rating,
  Badge,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Tabs,
  Tab,
  Paper,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  Stack,
  IconButton,
  Tooltip,
  Alert
} from '@mui/material';
import {
  MusicNote,
  Schedule,
  Star,
  LocationOn,
  Language,
  School,
  VideoCall,
  Phone,
  Email,
  Verified,
  Piano,
  Mic,
  FilterList,
  Search,
  BookOnline,
  PlayArrow,
  PersonAdd,
  EmojiEvents,
  AccessTime
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const InstructorProfiles = () => {
  const navigate = useNavigate();
  const [instructors, setInstructors] = useState([]);
  const [selectedInstructor, setSelectedInstructor] = useState(null);
  const [bookingDialog, setBookingDialog] = useState(false);
  const [filterDialog, setFilterDialog] = useState(false);
  const [filters, setFilters] = useState({
    instrument: 'all',
    priceRange: 'all',
    rating: 'all',
    availability: 'all'
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [tabValue, setTabValue] = useState(0);

  // Load comprehensive instructor database
  useEffect(() => {
    setInstructors(instructorsData);
  }, []);

  const handleBookLesson = (instructor) => {
    setSelectedInstructor(instructor);
    setBookingDialog(true);
  };

  const handleCloseBooking = () => {
    setBookingDialog(false);
    setSelectedInstructor(null);
  };

  const handleConfirmBooking = () => {
    toast.success(`Lesson booked with ${selectedInstructor.name}!`);
    setBookingDialog(false);
    navigate('/payment', {
      state: {
        instructor: selectedInstructor,
        amount: selectedInstructor.price,
        lessonDetails: {
          title: `${selectedInstructor.instrument} lesson`,
          instructor: selectedInstructor.name,
          duration: '60 minutes',
          type: 'One-on-one'
        }
      }
    });
  };

  const filteredInstructors = instructors.filter(instructor => {
    const matchesSearch = instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         instructor.instrument.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesInstrument = filters.instrument === 'all' || instructor.instrument === filters.instrument;
    const matchesRating = filters.rating === 'all' || instructor.rating >= parseFloat(filters.rating);
    
    return matchesSearch && matchesInstrument && matchesRating;
  });

  const InstructorCard = ({ instructor, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card 
        sx={{ 
          height: '100%', 
          position: 'relative',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: 6
          }
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <Avatar
            src={instructor.avatar}
            sx={{ 
              width: 100, 
              height: 100, 
              mx: 'auto', 
              mt: 3,
              mb: 2,
              border: '4px solid white',
              boxShadow: 2
            }}
          />
          {instructor.verified && (
            <Chip
              icon={<Verified />}
              label="Verified"
              color="primary"
              size="small"
              sx={{
                position: 'absolute',
                top: 16,
                right: 16
              }}
            />
          )}
        </Box>

        <CardContent sx={{ textAlign: 'center', pb: 1 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            {instructor.name}
          </Typography>
          
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 2 }}>
            <MusicNote sx={{ mr: 1, color: 'primary.main' }} />
            <Typography variant="body1" color="primary">
              {instructor.instrument}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 2 }}>
            <Rating value={instructor.rating} precision={0.1} readOnly size="small" />
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
              {instructor.rating} ({instructor.reviewCount})
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} sx={{ mb: 2, justifyContent: 'center', flexWrap: 'wrap', gap: 1 }}>
            {instructor.specialties.slice(0, 2).map((specialty, idx) => (
              <Chip 
                key={idx} 
                label={specialty} 
                size="small" 
                variant="outlined" 
                color="secondary"
              />
            ))}
          </Stack>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Box>
              <Typography variant="body2" color="text.secondary">
                Experience
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                {instructor.experience}
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="body2" color="text.secondary">
                From
              </Typography>
              <Typography variant="h6" color="primary" sx={{ fontWeight: 'bold' }}>
                ${instructor.price}/hr
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 2 }}>
            {instructor.lessonTypes.map((type) => (
              <Chip 
                key={type}
                icon={type === 'Online' ? <VideoCall /> : <LocationOn />}
                label={type}
                size="small"
                color="primary"
                variant="outlined"
              />
            ))}
          </Box>

          {instructor.trialLesson && (
            <Alert severity="success" sx={{ mb: 2 }}>
              <Typography variant="body2">
                Free trial lesson available!
              </Typography>
            </Alert>
          )}
        </CardContent>

        <CardActions sx={{ p: 2, pt: 0, flexDirection: 'column', gap: 1 }}>
          <Button
            fullWidth
            variant="contained"
            size="large"
            startIcon={<BookOnline />}
            onClick={() => handleBookLesson(instructor)}
            sx={{
              bgcolor: '#2d3748',
              color: 'white',
              '&:hover': {
                bgcolor: '#1a202c',
              }
            }}
          >
            Book Lesson
          </Button>
          
          <Button
            fullWidth
            variant="outlined"
            size="medium"
            startIcon={<PersonAdd />}
            onClick={() => setSelectedInstructor(instructor)}
          >
            View Profile
          </Button>
        </CardActions>
      </Card>
    </motion.div>
  );

  const BookingDialog = () => (
    <Dialog open={bookingDialog} onClose={handleCloseBooking} maxWidth="md" fullWidth>
      <DialogTitle>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          Book a Lesson with {selectedInstructor?.name}
        </Typography>
      </DialogTitle>
      
      <DialogContent>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: 'center' }}>
              <Avatar
                src={selectedInstructor?.avatar}
                sx={{ width: 120, height: 120, mx: 'auto', mb: 2 }}
              />
              <Typography variant="h6">{selectedInstructor?.name}</Typography>
              <Typography color="text.secondary">{selectedInstructor?.instrument}</Typography>
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 1 }}>
                <Rating value={selectedInstructor?.rating} readOnly size="small" />
              </Box>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={8}>
            <Typography variant="h6" gutterBottom>Lesson Details</Typography>
            
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Lesson Type</InputLabel>
              <Select defaultValue="online" label="Lesson Type">
                <MenuItem value="online">
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <VideoCall sx={{ mr: 1 }} />
                    Online Lesson
                  </Box>
                </MenuItem>
                <MenuItem value="in-person">
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <LocationOn sx={{ mr: 1 }} />
                    In-Person Lesson
                  </Box>
                </MenuItem>
              </Select>
            </FormControl>
            
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Duration</InputLabel>
              <Select defaultValue="60" label="Duration">
                <MenuItem value="30">30 minutes - ${(selectedInstructor?.price * 0.5).toFixed(0)}</MenuItem>
                <MenuItem value="60">60 minutes - ${selectedInstructor?.price}</MenuItem>
                <MenuItem value="90">90 minutes - ${(selectedInstructor?.price * 1.5).toFixed(0)}</MenuItem>
              </Select>
            </FormControl>
            
            <TextField
              fullWidth
              label="Preferred Date & Time"
              type="datetime-local"
              InputLabelProps={{ shrink: true }}
              sx={{ mb: 2 }}
            />
            
            <TextField
              fullWidth
              label="Special Requirements or Goals"
              multiline
              rows={3}
              placeholder="Let your instructor know what you'd like to focus on..."
              sx={{ mb: 2 }}
            />

            <Box sx={{ bgcolor: '#f5f5f5', p: 2, borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>Lesson Summary</Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Lesson Fee (60 min)</Typography>
                <Typography>${selectedInstructor?.price}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Platform Fee</Typography>
                <Typography>$0</Typography>
              </Box>
              <Divider sx={{ my: 1 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6">Total</Typography>
                <Typography variant="h6" color="primary">
                  ${selectedInstructor?.price}
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
      
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={handleCloseBooking} size="large">
          Cancel
        </Button>
        <Button 
          onClick={handleConfirmBooking} 
          variant="contained" 
          size="large"
          sx={{ px: 4 }}
        >
          Proceed to Payment
        </Button>
      </DialogActions>
    </Dialog>
  );

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
          Meet Our Expert Instructors
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Learn from world-class musicians and certified teachers
        </Typography>

        {/* Search and Filter Bar */}
        <Paper sx={{ p: 2, mb: 4, display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
          <TextField
            placeholder="Search by name or instrument..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
            }}
            sx={{ flex: 1, minWidth: 250 }}
          />
          
          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel>Instrument</InputLabel>
            <Select
              value={filters.instrument}
              label="Instrument"
              onChange={(e) => setFilters(prev => ({ ...prev, instrument: e.target.value }))}
            >
              <MenuItem value="all">All Instruments</MenuItem>
              <MenuItem value="Piano">Piano</MenuItem>
              <MenuItem value="Guitar">Guitar</MenuItem>
              <MenuItem value="Vocals">Vocals</MenuItem>
              <MenuItem value="Violin">Violin</MenuItem>
              <MenuItem value="Drums">Drums</MenuItem>
              <MenuItem value="Saxophone">Saxophone</MenuItem>
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 120 }}>
            <InputLabel>Rating</InputLabel>
            <Select
              value={filters.rating}
              label="Rating"
              onChange={(e) => setFilters(prev => ({ ...prev, rating: e.target.value }))}
            >
              <MenuItem value="all">All Ratings</MenuItem>
              <MenuItem value="4.5">4.5+ Stars</MenuItem>
              <MenuItem value="4.0">4.0+ Stars</MenuItem>
              <MenuItem value="3.5">3.5+ Stars</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="outlined"
            startIcon={<FilterList />}
            onClick={() => setFilterDialog(true)}
          >
            More Filters
          </Button>
        </Paper>
      </Box>

      {/* Results count */}
      <Typography variant="body1" sx={{ mb: 3 }}>
        {filteredInstructors.length} instructors available
      </Typography>

      {/* Instructor Grid */}
      <Grid container spacing={3}>
        {filteredInstructors.map((instructor, index) => (
          <Grid item xs={12} sm={6} lg={4} xl={3} key={instructor.id}>
            <InstructorCard instructor={instructor} index={index} />
          </Grid>
        ))}
      </Grid>

      {filteredInstructors.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <MusicNote sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
          <Typography variant="h5" color="text.secondary" gutterBottom>
            No instructors found
          </Typography>
          <Typography color="text.secondary">
            Try adjusting your search or filters
          </Typography>
        </Box>
      )}

      <BookingDialog />
    </Container>
  );
};

export default InstructorProfiles;