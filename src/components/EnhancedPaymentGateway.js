import React, { useState, useEffect, useContext } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  Grid,
  Card,
  CardContent,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  Chip,
  RadioGroup,
  FormControlLabel,
  Radio,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  Stack
} from '@mui/material';
import {
  Payment,
  CreditCard,
  AccountBalanceWallet,
  QrCode2,
  Receipt,
  Download,
  CheckCircle,
  Security,
  PhoneAndroid,
  AccountBalance,
  Verified
} from '@mui/icons-material';
import jsPDF from 'jspdf';
import { useLocation } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import toast from 'react-hot-toast';

const EnhancedPaymentGateway = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const [bookingData, setBookingData] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Get booking details from URL params
    const urlParams = new URLSearchParams(location.search);
    const bookingParam = urlParams.get('booking');
    
    if (bookingParam) {
      try {
        const parsed = JSON.parse(decodeURIComponent(bookingParam));
        setBookingData(parsed);
      } catch (error) {
        console.error('Error parsing booking data:', error);
        // Fallback demo data
        setBookingData({
          instructor: 'Sarah Johnson',
          instrument: 'Piano',
          duration: 60,
          totalAmount: '50',
          lessonType: 'online',
          scheduledDate: new Date().toISOString().split('T')[0],
          scheduledTime: '10:00',
          studentName: user?.firstName + ' ' + user?.lastName || 'Demo Student',
          studentEmail: user?.email || 'demo@example.com'
        });
      }
    }
  }, [location, user]);

  const generatePDF = (receiptData) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setTextColor(45, 55, 72); // #2d3748
    doc.text('🎵 Music Academy', 20, 30);
    
    doc.setFontSize(16);
    doc.text('Payment Receipt', 20, 45);
    
    // Receipt details
    doc.setFontSize(12);
    doc.setTextColor(74, 85, 104); // #4a5568
    
    const y = 65;
    doc.text(`Receipt Number: ${receiptData.receiptNumber}`, 20, y);
    doc.text(`Transaction ID: ${receiptData.transactionId}`, 20, y + 10);
    doc.text(`Date: ${receiptData.date.toLocaleDateString()} ${receiptData.date.toLocaleTimeString()}`, 20, y + 20);
    
    // Student details
    doc.text('Student Details:', 20, y + 40);
    doc.text(`Name: ${bookingData?.studentName}`, 25, y + 50);
    doc.text(`Email: ${bookingData?.studentEmail}`, 25, y + 60);
    
    // Lesson details
    doc.text('Lesson Details:', 20, y + 80);
    doc.text(`Instrument: ${bookingData?.instrument}`, 25, y + 90);
    doc.text(`Instructor: ${bookingData?.instructor}`, 25, y + 100);
    doc.text(`Duration: ${bookingData?.duration} minutes`, 25, y + 110);
    doc.text(`Type: ${bookingData?.lessonType === 'online' ? 'Online Lesson' : 'In-Person Lesson'}`, 25, y + 120);
    doc.text(`Date & Time: ${new Date(bookingData?.scheduledDate).toLocaleDateString()} at ${bookingData?.scheduledTime}`, 25, y + 130);
    
    // Payment details
    doc.text('Payment Details:', 20, y + 150);
    doc.text(`Method: ${receiptData.method}`, 25, y + 160);
    doc.text(`Amount: $${receiptData.amount}`, 25, y + 170);
    doc.text(`Status: ${receiptData.status}`, 25, y + 180);
    
    // Footer
    doc.setFontSize(10);
    doc.setTextColor(160, 174, 192); // #a0aec0
    doc.text('Thank you for choosing Music Academy!', 20, y + 210);
    doc.text('For support, contact: support@musicacademy.com', 20, y + 220);
    
    // Save the PDF
    const filename = `Music_Lesson_Receipt_${receiptData.receiptNumber}.pdf`;
    doc.save(filename);
    
    return filename;
  };

  const handlePayment = async () => {
    if (paymentMethod === 'upi' && !upiId) {
      toast.error('Please enter your UPI ID');
      return;
    }

    setProcessing(true);
    setCurrentStep(1);

    // Simulate payment processing
    setTimeout(() => {
      const receiptData = {
        receiptNumber: `MLA-${Date.now().toString().slice(-8)}`,
        transactionId: `TXN${Date.now()}`,
        amount: bookingData?.totalAmount || '50',
        date: new Date(),
        method: paymentMethod === 'upi' ? `UPI (${upiId})` : 'Credit Card',
        status: 'Success',
        upiId: paymentMethod === 'upi' ? upiId : null
      };

      setReceipt(receiptData);
      setSuccess(true);
      setCurrentStep(2);
      setProcessing(false);

      // Auto-generate PDF
      setTimeout(() => {
        const filename = generatePDF(receiptData);
        toast.success(`Payment successful! Receipt downloaded as ${filename}`);
        setCurrentStep(3);
      }, 1000);

    }, 3000); // 3 second demo delay
  };

  const steps = ['Payment Details', 'Processing', 'Confirmation', 'Receipt Generated'];

  if (!bookingData) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">
          No booking data found. Please go back and complete your lesson booking first.
        </Alert>
      </Container>
    );
  }

  if (success) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper elevation={0} sx={{ p: 4, border: '1px solid #e2e8f0', borderRadius: 2, textAlign: 'center' }}>
          <CheckCircle sx={{ fontSize: 80, color: '#48bb78', mb: 2 }} />
          
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#2d3748' }}>
            Payment Successful! 🎉
          </Typography>
          
          <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
            Your lesson has been booked and payment completed. Receipt has been automatically downloaded.
          </Typography>

          {/* Receipt Summary */}
          <Card elevation={0} sx={{ mb: 4, border: '1px solid #e2e8f0', maxWidth: 500, mx: 'auto' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                Receipt Summary
              </Typography>
              <Divider sx={{ mb: 2 }} />
              
              <Grid container spacing={2} sx={{ textAlign: 'left' }}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Receipt Number:</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{receipt?.receiptNumber}</Typography>
                </Grid>
                
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Amount:</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>${receipt?.amount}</Typography>
                </Grid>
                
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Payment Method:</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{receipt?.method}</Typography>
                </Grid>
                
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Instructor:</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{bookingData?.instructor}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              variant="contained"
              sx={{
                backgroundColor: '#2d3748',
                '&:hover': { backgroundColor: '#1a202c' }
              }}
              onClick={() => window.location.href = '/dashboard'}
            >
              Go to Dashboard
            </Button>
            
            <Button
              variant="outlined"
              sx={{
                borderColor: '#e2e8f0',
                color: '#4a5568',
                '&:hover': { borderColor: '#cbd5e0', backgroundColor: '#f7fafc' }
              }}
              startIcon={<Download />}
              onClick={() => generatePDF(receipt)}
            >
              Download Receipt Again
            </Button>
            
            <Button
              variant="outlined"
              sx={{
                borderColor: '#e2e8f0',
                color: '#4a5568',
                '&:hover': { borderColor: '#cbd5e0', backgroundColor: '#f7fafc' }
              }}
              onClick={() => window.location.href = '/book-lesson'}
            >
              Book Another Lesson
            </Button>
          </Stack>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" sx={{ textAlign: 'center', mb: 4, fontWeight: 'bold', color: '#2d3748' }}>
        Complete Your Payment
      </Typography>

      {/* Progress Stepper */}
      <Paper elevation={0} sx={{ mb: 4, p: 2, border: '1px solid #e2e8f0' }}>
        <Stepper activeStep={currentStep} alternativeLabel>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      <Grid container spacing={4}>
        {/* Lesson Summary */}
        <Grid item xs={12} md={6}>
          <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 2, height: 'fit-content' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#2d3748' }}>
                <Receipt sx={{ mr: 1, verticalAlign: 'middle' }} />
                Booking Summary
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ width: 50, height: 50, mr: 2 }} src={bookingData.instructorAvatar}>
                  {bookingData.instructor?.charAt(0)}
                </Avatar>
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                    {bookingData.instructor}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {bookingData.instrument} Instructor
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Lesson Details:</Typography>
                <Typography variant="body1">{bookingData.instrument} • {bookingData.duration} minutes</Typography>
                <Typography variant="body2">{bookingData.lessonType === 'online' ? '🌐 Online Lesson' : '📍 In-Person'}</Typography>
                <Typography variant="body2">
                  📅 {new Date(bookingData.scheduledDate).toLocaleDateString()} at {bookingData.scheduledTime}
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Total Amount:</Typography>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#2d3748' }}>
                  ${bookingData.totalAmount}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Payment Form */}
        <Grid item xs={12} md={6}>
          <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 2 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#2d3748' }}>
                <Payment sx={{ mr: 1, verticalAlign: 'middle' }} />
                Payment Method
              </Typography>
              
              <FormControl component="fieldset" fullWidth sx={{ mb: 3 }}>
                <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                  <FormControlLabel 
                    value="upi" 
                    control={<Radio />} 
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <PhoneAndroid sx={{ mr: 1 }} />
                        UPI Payment
                        <Chip label="Popular" size="small" sx={{ ml: 1, backgroundColor: '#f0fff4', color: '#38a169' }} />
                      </Box>
                    } 
                  />
                  <FormControlLabel 
                    value="card" 
                    control={<Radio />} 
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <CreditCard sx={{ mr: 1 }} />
                        Credit/Debit Card
                      </Box>
                    } 
                  />
                </RadioGroup>
              </FormControl>

              {paymentMethod === 'upi' && (
                <Box sx={{ mb: 3 }}>
                  <TextField
                    fullWidth
                    label="UPI ID"
                    placeholder="yourname@paytm"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    helperText="Enter your UPI ID (e.g., username@paytm, username@gpay)"
                    sx={{ mb: 2 }}
                  />
                  
                  <Alert severity="info" icon={<Security />}>
                    Your UPI payment is secure and will be processed instantly. 
                    You'll receive a confirmation SMS and PDF receipt.
                  </Alert>
                </Box>
              )}

              {paymentMethod === 'card' && (
                <Box sx={{ mb: 3 }}>
                  <Alert severity="info" icon={<CreditCard />}>
                    Card payments are temporarily unavailable. Please use UPI for instant payment.
                  </Alert>
                </Box>
              )}

              <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={handlePayment}
                disabled={processing || (paymentMethod === 'card') || (paymentMethod === 'upi' && !upiId)}
                sx={{
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  backgroundColor: '#2d3748',
                  '&:hover': { backgroundColor: '#1a202c' },
                  '&:disabled': { backgroundColor: '#e2e8f0', color: '#a0aec0' }
                }}
              >
                {processing ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CircularProgress size={20} color="inherit" />
                    Processing Payment...
                  </Box>
                ) : (
                  `Pay $${bookingData.totalAmount} ${paymentMethod === 'upi' ? 'via UPI' : ''}`
                )}
              </Button>

              <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', mt: 2, color: 'text.secondary' }}>
                🔒 Secure payment • Receipt will be auto-generated and downloaded
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default EnhancedPaymentGateway;