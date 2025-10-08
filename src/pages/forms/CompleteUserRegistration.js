import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Stepper,
  Step,
  StepLabel,
  FormControlLabel,
  Checkbox,
  Radio,
  RadioGroup,
  FormLabel,
  Chip,
  OutlinedInput,
  InputAdornment
} from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';
import { useAutoSave } from '../../contexts/AutoSaveContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const steps = ['Basic Information', 'Contact Details', 'Musical Profile', 'Preferences & Additional Info'];

const instruments = ['Piano', 'Guitar', 'Violin', 'Drums', 'Flute', 'Saxophone', 'Trumpet', 'Cello', 'Bass Guitar', 'Clarinet'];
const genres = ['Classical', 'Jazz', 'Rock', 'Pop', 'Country', 'Blues', 'Folk', 'Electronic', 'Hip-Hop', 'R&B'];
const lessonFormats = ['In-Person', 'Online', 'Both'];

const CompleteUserRegistration = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    // Basic Information (8 fields)
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    gender: '',
    role: 'student',
    
    // Contact Details (8 fields)
    phone: '',
    alternatePhone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    timezone: 'EST',
    
    // Emergency Contact (4 fields)
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelation: '',
    emergencyContactEmail: '',
    
    // Musical Profile (10 fields)
    musicalExperience: 'beginner',
    primaryInstrument: '',
    secondaryInstruments: [],
    preferredGenres: [],
    currentSkillLevel: '1',
    yearStartedMusic: '',
    previousInstructors: '',
    practiceHoursPerWeek: '',
    musicalGoals: '',
    favoriteArtists: '',
    
    // Lesson Preferences (8 fields)
    preferredLessonFormat: 'In-Person',
    lessonDuration: '60',
    availableDays: [],
    preferredTimeSlots: [],
    maxTravelDistance: '',
    budgetRange: '',
    specialRequirements: '',
    accessibilityNeeds: '',
    
    // Additional Information (4 fields)
    hearAboutUs: '',
    marketingConsent: false,
    termsAccepted: false,
    profilePicture: null
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { autoSave, loadFromLocal, clearSavedData } = useAutoSave();
  const navigate = useNavigate();
  
  // Auto-save functionality
  useEffect(() => {
    const savedData = loadFromLocal('userRegistration');
    if (savedData) {
      setFormData({ ...formData, ...savedData });
    }
  }, []);
  
  useEffect(() => {
    autoSave('userRegistration', formData);
  }, [formData, autoSave]);

  const handleChange = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleMultiSelect = (field) => (event) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: typeof value === 'string' ? value.split(',') : value
    }));
  };

  const validateStep = (step) => {
    const newErrors = {};
    
    switch (step) {
      case 0: // Basic Information
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        if (!formData.email.includes('@')) newErrors.email = 'Valid email is required';
        if (!formData.password) newErrors.password = 'Password is required';
        if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
        if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
        if (!formData.gender) newErrors.gender = 'Gender is required';
        break;
        
      case 1: // Contact Details
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.address.trim()) newErrors.address = 'Address is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';
        if (!formData.state.trim()) newErrors.state = 'State is required';
        if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';
        break;
        
      case 2: // Musical Profile
        if (!formData.primaryInstrument) newErrors.primaryInstrument = 'Primary instrument is required';
        if (!formData.yearStartedMusic) newErrors.yearStartedMusic = 'Year started music is required';
        if (!formData.musicalGoals.trim()) newErrors.musicalGoals = 'Musical goals are required';
        break;
        
      case 3: // Final step
        if (!formData.termsAccepted) newErrors.termsAccepted = 'You must accept the terms and conditions';
        break;
        
      default:
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(activeStep)) return;
    
    setLoading(true);
    try {
      // Prepare data for submission
      const submissionData = {
        ...formData,
        preferredInstruments: [formData.primaryInstrument, ...formData.secondaryInstruments]
      };
      
      delete submissionData.confirmPassword;
      delete submissionData.profilePicture; // Handle file upload separately
      
      const result = await register(submissionData);
      
      if (result.success) {
        clearSavedData('userRegistration');
        navigate('/dashboard');
      } else {
        setErrors({ submit: result.message });
      }
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="First Name *"
                value={formData.firstName}
                onChange={handleChange('firstName')}
                error={!!errors.firstName}
                helperText={errors.firstName}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Last Name *"
                value={formData.lastName}
                onChange={handleChange('lastName')}
                error={!!errors.lastName}
                helperText={errors.lastName}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email Address *"
                type="email"
                value={formData.email}
                onChange={handleChange('email')}
                error={!!errors.email}
                helperText={errors.email}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Password *"
                type="password"
                value={formData.password}
                onChange={handleChange('password')}
                error={!!errors.password}
                helperText={errors.password}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Confirm Password *"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange('confirmPassword')}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Date of Birth *"
                type="date"
                value={formData.dateOfBirth}
                onChange={handleChange('dateOfBirth')}
                error={!!errors.dateOfBirth}
                helperText={errors.dateOfBirth}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth error={!!errors.gender}>
                <FormLabel component="legend">Gender *</FormLabel>
                <RadioGroup
                  row
                  value={formData.gender}
                  onChange={handleChange('gender')}
                >
                  <FormControlLabel value="male" control={<Radio />} label="Male" />
                  <FormControlLabel value="female" control={<Radio />} label="Female" />
                  <FormControlLabel value="other" control={<Radio />} label="Other" />
                </RadioGroup>
              </FormControl>
            </Grid>
          </Grid>
        );
        
      case 1:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone Number *"
                value={formData.phone}
                onChange={handleChange('phone')}
                error={!!errors.phone}
                helperText={errors.phone}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Alternate Phone"
                value={formData.alternatePhone}
                onChange={handleChange('alternatePhone')}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Street Address *"
                value={formData.address}
                onChange={handleChange('address')}
                error={!!errors.address}
                helperText={errors.address}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="City *"
                value={formData.city}
                onChange={handleChange('city')}
                error={!!errors.city}
                helperText={errors.city}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="State *"
                value={formData.state}
                onChange={handleChange('state')}
                error={!!errors.state}
                helperText={errors.state}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="ZIP Code *"
                value={formData.zipCode}
                onChange={handleChange('zipCode')}
                error={!!errors.zipCode}
                helperText={errors.zipCode}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Country</InputLabel>
                <Select
                  value={formData.country}
                  onChange={handleChange('country')}
                  label="Country"
                >
                  <MenuItem value="United States">United States</MenuItem>
                  <MenuItem value="Canada">Canada</MenuItem>
                  <MenuItem value="United Kingdom">United Kingdom</MenuItem>
                  <MenuItem value="Australia">Australia</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Timezone</InputLabel>
                <Select
                  value={formData.timezone}
                  onChange={handleChange('timezone')}
                  label="Timezone"
                >
                  <MenuItem value="EST">Eastern (EST)</MenuItem>
                  <MenuItem value="CST">Central (CST)</MenuItem>
                  <MenuItem value="MST">Mountain (MST)</MenuItem>
                  <MenuItem value="PST">Pacific (PST)</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            
            {/* Emergency Contact Section */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>Emergency Contact</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Emergency Contact Name"
                value={formData.emergencyContactName}
                onChange={handleChange('emergencyContactName')}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Emergency Contact Phone"
                value={formData.emergencyContactPhone}
                onChange={handleChange('emergencyContactPhone')}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Relationship"
                value={formData.emergencyContactRelation}
                onChange={handleChange('emergencyContactRelation')}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Emergency Contact Email"
                value={formData.emergencyContactEmail}
                onChange={handleChange('emergencyContactEmail')}
              />
            </Grid>
          </Grid>
        );
        
      case 2:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Musical Experience</InputLabel>
                <Select
                  value={formData.musicalExperience}
                  onChange={handleChange('musicalExperience')}
                  label="Musical Experience"
                >
                  <MenuItem value="beginner">Beginner</MenuItem>
                  <MenuItem value="intermediate">Intermediate</MenuItem>
                  <MenuItem value="advanced">Advanced</MenuItem>
                  <MenuItem value="professional">Professional</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth error={!!errors.primaryInstrument}>
                <InputLabel>Primary Instrument *</InputLabel>
                <Select
                  value={formData.primaryInstrument}
                  onChange={handleChange('primaryInstrument')}
                  label="Primary Instrument"
                >
                  {instruments.map((instrument) => (
                    <MenuItem key={instrument} value={instrument}>{instrument}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Secondary Instruments</InputLabel>
                <Select
                  multiple
                  value={formData.secondaryInstruments}
                  onChange={handleMultiSelect('secondaryInstruments')}
                  input={<OutlinedInput label="Secondary Instruments" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                >
                  {instruments.map((instrument) => (
                    <MenuItem key={instrument} value={instrument}>{instrument}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Preferred Genres</InputLabel>
                <Select
                  multiple
                  value={formData.preferredGenres}
                  onChange={handleMultiSelect('preferredGenres')}
                  input={<OutlinedInput label="Preferred Genres" />}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                >
                  {genres.map((genre) => (
                    <MenuItem key={genre} value={genre}>{genre}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Current Skill Level (1-10)"
                type="number"
                value={formData.currentSkillLevel}
                onChange={handleChange('currentSkillLevel')}
                InputProps={{ inputProps: { min: 1, max: 10 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Year Started Music *"
                type="number"
                value={formData.yearStartedMusic}
                onChange={handleChange('yearStartedMusic')}
                error={!!errors.yearStartedMusic}
                helperText={errors.yearStartedMusic}
                InputProps={{ inputProps: { min: 1900, max: new Date().getFullYear() } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Practice Hours per Week"
                type="number"
                value={formData.practiceHoursPerWeek}
                onChange={handleChange('practiceHoursPerWeek')}
                InputProps={{ inputProps: { min: 0, max: 50 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Previous Instructors"
                value={formData.previousInstructors}
                onChange={handleChange('previousInstructors')}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Musical Goals *"
                multiline
                rows={3}
                value={formData.musicalGoals}
                onChange={handleChange('musicalGoals')}
                error={!!errors.musicalGoals}
                helperText={errors.musicalGoals}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Favorite Artists/Composers"
                value={formData.favoriteArtists}
                onChange={handleChange('favoriteArtists')}
              />
            </Grid>
          </Grid>
        );
        
      case 3:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Preferred Lesson Format</InputLabel>
                <Select
                  value={formData.preferredLessonFormat}
                  onChange={handleChange('preferredLessonFormat')}
                  label="Preferred Lesson Format"
                >
                  {lessonFormats.map((format) => (
                    <MenuItem key={format} value={format}>{format}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Lesson Duration (minutes)</InputLabel>
                <Select
                  value={formData.lessonDuration}
                  onChange={handleChange('lessonDuration')}
                  label="Lesson Duration"
                >
                  <MenuItem value="30">30 minutes</MenuItem>
                  <MenuItem value="45">45 minutes</MenuItem>
                  <MenuItem value="60">60 minutes</MenuItem>
                  <MenuItem value="90">90 minutes</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Budget Range (per lesson)"
                value={formData.budgetRange}
                onChange={handleChange('budgetRange')}
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                }}
                placeholder="e.g., 50-80"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Max Travel Distance (miles)"
                type="number"
                value={formData.maxTravelDistance}
                onChange={handleChange('maxTravelDistance')}
                InputProps={{ inputProps: { min: 0, max: 100 } }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Special Requirements"
                multiline
                rows={2}
                value={formData.specialRequirements}
                onChange={handleChange('specialRequirements')}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Accessibility Needs"
                multiline
                rows={2}
                value={formData.accessibilityNeeds}
                onChange={handleChange('accessibilityNeeds')}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>How did you hear about us?</InputLabel>
                <Select
                  value={formData.hearAboutUs}
                  onChange={handleChange('hearAboutUs')}
                  label="How did you hear about us?"
                >
                  <MenuItem value="Google Search">Google Search</MenuItem>
                  <MenuItem value="Social Media">Social Media</MenuItem>
                  <MenuItem value="Friend/Family">Friend/Family</MenuItem>
                  <MenuItem value="Advertisement">Advertisement</MenuItem>
                  <MenuItem value="Music Store">Music Store</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.marketingConsent}
                    onChange={handleChange('marketingConsent')}
                  />
                }
                label="I consent to receive marketing communications"
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.termsAccepted}
                    onChange={handleChange('termsAccepted')}
                    color="primary"
                  />
                }
                label="I accept the Terms and Conditions and Privacy Policy *"
              />
              {errors.termsAccepted && (
                <Typography color="error" variant="caption" display="block">
                  {errors.termsAccepted}
                </Typography>
              )}
            </Grid>
          </Grid>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="form-container">
      <Container maxWidth="md">
        <Paper className="form-paper">
          <Typography variant="h4" align="center" gutterBottom className="auth-title">
            🎵 Complete Registration
          </Typography>
          <Typography variant="body1" align="center" color="text.secondary" paragraph>
            Please fill out all sections to complete your music lesson profile
          </Typography>

          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {errors.submit && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {errors.submit}
            </Alert>
          )}

          {renderStepContent(activeStep)}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
              variant="outlined"
            >
              Back
            </Button>
            <Button
              variant="contained"
              onClick={activeStep === steps.length - 1 ? handleSubmit : handleNext}
              disabled={loading}
            >
              {loading ? 'Processing...' : activeStep === steps.length - 1 ? 'Complete Registration' : 'Next'}
            </Button>
          </Box>
        </Paper>
      </Container>
    </div>
  );
};

export default CompleteUserRegistration;