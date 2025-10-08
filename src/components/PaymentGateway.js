import React, { useState, useEffect, useContext } from 'react';
import jsPDF from 'jspdf';
import { useLocation } from 'react-router-dom';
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
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemText,
  IconButton,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Tab,
  Badge,
  Step,
  Stepper,
  StepLabel,
  Stack,
  LinearProgress
} from '@mui/material';
import {
  Payment,
  CreditCard,
  AccountBalanceWallet,
  QrCode2,
  Receipt,
  Download,
  Print,
  History,
  CheckCircle,
  Close,
  Refresh,
  Security,
  PhoneAndroid,
  Error as ErrorIcon,
  Info,
  Lock,
  AccountBalance,
  Verified
} from '@mui/icons-material';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  CardElement,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import toast from 'react-hot-toast';
import { AuthContext } from '../AuthContext';

// Initialize Stripe (use your publishable key)
const stripePromise = loadStripe('pk_test_51234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef12');

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: '16px',
      color: '#424770',
      '::placeholder': {
        color: '#aab7c4',
      },
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
    invalid: {
      color: '#9e2146',
    },
  },
  hidePostalCode: false,
};

const CheckoutForm = ({ amount, lessonDetails, onSuccess, onError }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useContext(AuthContext);
  const [processing, setProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [currentStep, setCurrentStep] = useState(0);
  const [clientSecret, setClientSecret] = useState('');
  const [cardComplete, setCardComplete] = useState(false);
  
  useEffect(() => {
    // Create PaymentIntent as soon as the page loads
    fetch('/api/payments/create-payment-intent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: Math.round(amount * 100), // Convert to cents
        currency: 'usd', // or 'inr' for Indian Rupees
        metadata: {
          lessonId: lessonDetails?.id,
          studentId: user?.id,
          instructorId: lessonDetails?.instructorId
        }
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.clientSecret) {
          setClientSecret(data.clientSecret);
        } else {
          console.error('No client secret received');
          toast.error('Payment setup failed');
        }
      })
      .catch(err => {
        console.error('Payment intent creation failed:', err);
        toast.error('Payment setup failed');
      });
  }, [amount, lessonDetails, user]);
  
  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!stripe || !elements || !clientSecret) {
      toast.error('Payment system not ready');
      return;
    }
    
    setProcessing(true);
    
    try {
      const cardElement = elements.getElement(CardElement);
      
      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: user?.name || 'Customer',
            email: user?.email,
          },
        },
        receipt_email: user?.email,
      });
      
      if (error) {
        console.error('Payment failed:', error);
        toast.error(error.message || 'Payment failed');
        onError(error);
      } else if (paymentIntent.status === 'succeeded') {
        toast.success('Payment successful!');
        onSuccess({
          paymentIntentId: paymentIntent.id,
          amount: paymentIntent.amount / 100,
          currency: paymentIntent.currency,
          status: paymentIntent.status
        });
      }
    } catch (err) {
      console.error('Payment processing error:', err);
      toast.error('Payment processing failed');
      onError(err);
    } finally {
      setProcessing(false);
    }
  };
  
  const handleCardChange = (event) => {
    setCardComplete(event.complete);
    if (event.error) {
      toast.error(event.error.message);
    }
  };
  
  const steps = ['Payment Details', 'Confirmation', 'Processing'];
  
  return (
    <Box>
      <Stepper activeStep={currentStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      
      <form onSubmit={handleSubmit}>
        <Card 
          elevation={0}
          sx={{ 
            mb: 3, 
            border: '1px solid #e2e8f0', 
            borderRadius: 2,
            '&:hover': {
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <CreditCard sx={{ mr: 2, color: '#4a5568' }} />
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#2d3748' }}>
                Payment Information
              </Typography>
              <Chip
                label="Secure"
                size="small"
                icon={<Lock />}
                sx={{ 
                  ml: 'auto',
                  backgroundColor: '#f0fff4',
                  color: '#38a169',
                  '& .MuiChip-icon': {
                    color: '#38a169'
                  }
                }}
              />
            </Box>
            
            <Box sx={{ 
              border: '1px solid #e2e8f0',
              borderRadius: 2,
              p: 2,
              mb: 3,
              backgroundColor: '#f9fafb',
              '&:focus-within': {
                border: '2px solid #2d3748',
                backgroundColor: 'white'
              }
            }}>
              <CardElement
                options={CARD_ELEMENT_OPTIONS}
                onChange={handleCardChange}
              />
            </Box>
            
            <Alert severity="info" icon={<Security />} sx={{ mb: 3 }}>
              Your payment information is encrypted and secure. We use Stripe's
              industry-leading security measures to protect your data.
            </Alert>
            
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Accepted cards:
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                {['visa', 'mastercard', 'amex', 'discover'].map((card) => (
                  <Chip
                    key={card}
                    label={card.toUpperCase()}
                    size="small"
                    variant="outlined"
                  />
                ))}
              </Box>
            </Box>
          </CardContent>
        </Card>
        
        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={!stripe || !cardComplete || processing}
          sx={{ 
            py: 2,
            fontSize: '1.1rem',
            fontWeight: 600,
            position: 'relative',
            backgroundColor: '#2d3748',
            '&:hover': {
              backgroundColor: '#1a202c'
            },
            '&:disabled': {
              backgroundColor: '#e2e8f0',
              color: '#a0aec0'
            }
          }}
        >
          {processing ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CircularProgress size={20} color="inherit" />
              Processing Payment...
            </Box>
          ) : (
            `Pay $${amount.toFixed(2)}`
          )}
        </Button>
        
        {processing && (
          <LinearProgress sx={{ mt: 2 }} />
        )}
      </form>
    </Box>
  );
};

const PaymentGateway = ({ lessonId, amount = 49.99, mentorId, onPaymentSuccess, lessonDetails }) => {
  const { user } = useContext(AuthContext);
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [success, setSuccess] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [testMode, setTestMode] = useState(true);
  
  // Demo lesson details if not provided
  const defaultLessonDetails = {
    id: lessonId || 'lesson_demo_123',
    title: 'Piano Fundamentals',
    instructor: 'Sarah Johnson',
    duration: '60 minutes',
    type: 'One-on-one',
    date: new Date().toLocaleDateString(),
    instructorId: mentorId || 'instructor_123'
  };

  const currentLessonDetails = lessonDetails || defaultLessonDetails;
  
  useEffect(() => {
    fetchPaymentHistory();
  }, []);
  
  const fetchPaymentHistory = async () => {
    try {
      // Mock payment history - in real app, fetch from backend
      const mockHistory = [
        {
          id: 'pi_1234567890abcdef',
          amount: 49.99,
          date: new Date().toISOString(),
          status: 'succeeded',
          method: 'Card',
          description: 'Piano lesson with Sarah Johnson',
          last4: '4242'
        },
        {
          id: 'pi_0987654321fedcba',
          amount: 75.00,
          date: new Date(Date.now() - 86400000).toISOString(),
          status: 'succeeded',
          method: 'Card',
          description: 'Guitar lesson with Mike Rodriguez',
          last4: '0005'
        },
        {
          id: 'pi_abcdef1234567890',
          amount: 29.99,
          date: new Date(Date.now() - 172800000).toISOString(),
          status: 'succeeded',
          method: 'Card',
          description: 'Vocal lesson with Emma Davis',
          last4: '5555'
        }
      ];
      setPaymentHistory(mockHistory);
    } catch (error) {
      console.error('Error fetching payment history:', error);
    }
  };
  
  const handlePaymentSuccess = (paymentResult) => {
    setReceipt({
      transactionId: paymentResult.paymentIntentId,
      receiptNumber: `RCP-${Date.now()}`,
      amount: paymentResult.amount,
      date: new Date(),
      method: 'Card',
      status: 'Success',
      lessonTitle: currentLessonDetails.title,
      instructor: currentLessonDetails.instructor
    });
    setSuccess(true);
    
    // Update payment history
    const newPayment = {
      id: paymentResult.paymentIntentId,
      amount: paymentResult.amount,
      date: new Date().toISOString(),
      status: 'succeeded',
      method: 'Card',
      description: `${currentLessonDetails.title} with ${currentLessonDetails.instructor}`,
      last4: '****' // Would come from Stripe in real implementation
    };
    setPaymentHistory(prev => [newPayment, ...prev]);
    
    if (onPaymentSuccess) {
      onPaymentSuccess(paymentResult);
    }
  };
  
  const handlePaymentError = (error) => {
    console.error('Payment error:', error);
    toast.error(error.message || 'Payment failed. Please try again.');
  };

  const LessonSummary = () => (
    <Card 
      elevation={0}
      sx={{ 
        mb: 3, 
        border: '1px solid #e2e8f0', 
        borderRadius: 2,
        '&:hover': {
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#2d3748' }}>
          <Receipt sx={{ mr: 1, verticalAlign: 'middle', color: '#4a5568' }} />
          Lesson Details
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Lesson
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}>
              {currentLessonDetails.title}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Instructor
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}>
              {currentLessonDetails.instructor}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Duration
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}>
              {currentLessonDetails.duration}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" color="text.secondary">
              Type
            </Typography>
            <Typography variant="body1" sx={{ mb: 1 }}>
              {currentLessonDetails.type}
            </Typography>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
  
  const TestCardInfo = () => (
    <Card sx={{ mb: 3, bgcolor: '#f8f9fa' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom color="primary">
          <Info sx={{ mr: 1, verticalAlign: 'middle' }} />
          Test Card Information
        </Typography>
        <Alert severity="info" sx={{ mb: 2 }}>
          This is a demo payment system. Use the following test card numbers:
        </Alert>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" gutterBottom>
              <strong>Successful Payment:</strong>
            </Typography>
            <Typography variant="body2" sx={{ fontFamily: 'monospace', mb: 1 }}>
              4242 4242 4242 4242
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Any future expiry date, any 3-digit CVC
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" gutterBottom>
              <strong>Declined Payment:</strong>
            </Typography>
            <Typography variant="body2" sx={{ fontFamily: 'monospace', mb: 1 }}>
              4000 0000 0000 0002
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Any future expiry date, any 3-digit CVC
            </Typography>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  const downloadReceipt = () => {
    // In a real app, this would generate and download a PDF receipt
    const receiptData = `
PAYMENT RECEIPT
================
Transaction ID: ${receipt.transactionId}
Receipt No: ${receipt.receiptNumber}
Lesson: ${receipt.lessonTitle}
Instructor: ${receipt.instructor}
Amount: $${receipt.amount}
Date: ${receipt.date.toLocaleDateString()}
Method: ${receipt.method}
Status: ${receipt.status}
================
Thank you for your payment!
Music Academy
    `;
    
    const blob = new Blob([receiptData], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt_${receipt.receiptNumber}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const PaymentSummary = () => {
    const tax = amount * 0.08; // 8% tax
    const total = amount + tax;
    
    return (
      <Card sx={{ mb: 3, position: 'sticky', top: 20 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            <Payment sx={{ mr: 1, verticalAlign: 'middle' }} />
            Payment Summary
          </Typography>
          <Divider sx={{ mb: 2 }} />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body1">Lesson Fee</Typography>
            <Typography variant="body1">${amount.toFixed(2)}</Typography>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">Platform Fee</Typography>
            <Typography variant="body2" color="text.secondary">$0.00</Typography>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="body2" color="text.secondary">Tax (8%)</Typography>
            <Typography variant="body2" color="text.secondary">${tax.toFixed(2)}</Typography>
          </Box>
          
          <Divider sx={{ mb: 2 }} />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h6" color="primary">Total</Typography>
            <Typography variant="h6" color="primary">${total.toFixed(2)}</Typography>
          </Box>
          
          <Alert severity="success" icon={<Verified />}>
            <Typography variant="body2">
              <strong>Money-back Guarantee:</strong> 100% refund if you're not satisfied with your lesson.
            </Typography>
          </Alert>
        </CardContent>
      </Card>
    );
  };

  const PaymentHistory = () => (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          <History sx={{ mr: 1, verticalAlign: 'middle' }} />
          Payment History
        </Typography>
        
        {paymentHistory.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Receipt sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              No payment history yet
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Your completed payments will appear here
            </Typography>
          </Box>
        ) : (
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Transaction ID</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Method</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paymentHistory.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        {payment.id.slice(-12)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        ${payment.amount.toFixed(2)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {new Date(payment.date).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CreditCard fontSize="small" />
                        <Typography variant="body2">
                          •••• {payment.last4}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={payment.status === 'succeeded' ? 'Success' : payment.status}
                        size="small"
                        color={payment.status === 'succeeded' ? 'success' : 'warning'}
                        variant="filled"
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton size="small" onClick={() => {}}>
                        <Receipt fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </CardContent>
    </Card>
  );


  // Success page
  if (success) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper sx={{ p: 6, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <Box sx={{ 
            position: 'absolute',
            top: -20,
            left: -20,
            width: 100,
            height: 100,
            background: 'linear-gradient(135deg, #4caf50, #8bc34a)',
            borderRadius: '50%',
            opacity: 0.1,
          }} />
          
          <CheckCircle sx={{ fontSize: 100, color: 'success.main', mb: 3 }} />
          
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', color: 'success.main' }}>
            Payment Successful!
          </Typography>
          
          <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
            Thank you for your payment. Your lesson has been booked successfully.
          </Typography>
          
          {receipt && (
            <Card sx={{ mb: 4, textAlign: 'left' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ textAlign: 'center', mb: 3 }}>
                  <Receipt sx={{ mr: 1, verticalAlign: 'middle' }} />
                  Payment Receipt
                </Typography>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Transaction ID
                    </Typography>
                    <Typography variant="body1" sx={{ fontFamily: 'monospace', mb: 2 }}>
                      {receipt.transactionId}
                    </Typography>
                    
                    <Typography variant="subtitle2" color="text.secondary">
                      Lesson
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 2 }}>
                      {receipt.lessonTitle}
                    </Typography>
                    
                    <Typography variant="subtitle2" color="text.secondary">
                      Instructor
                    </Typography>
                    <Typography variant="body1">
                      {receipt.instructor}
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Amount Paid
                    </Typography>
                    <Typography variant="h5" color="primary" sx={{ mb: 2 }}>
                      ${receipt.amount.toFixed(2)}
                    </Typography>
                    
                    <Typography variant="subtitle2" color="text.secondary">
                      Payment Date
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 2 }}>
                      {receipt.date.toLocaleDateString()}
                    </Typography>
                    
                    <Typography variant="subtitle2" color="text.secondary">
                      Status
                    </Typography>
                    <Chip 
                      label={receipt.status} 
                      color="success" 
                      icon={<CheckCircle />}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          )}
          
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              variant="contained"
              size="large"
              startIcon={<Download />}
              onClick={downloadReceipt}
              sx={{ px: 4 }}
            >
              Download Receipt
            </Button>
            
            <Button
              variant="outlined"
              size="large"
              startIcon={<Print />}
              onClick={() => window.print()}
              sx={{ px: 4 }}
            >
              Print Receipt
            </Button>
            
            <Button
              variant="text"
              size="large"
              onClick={() => window.location.href = '/dashboard'}
              sx={{ px: 4 }}
            >
              Go to Dashboard
            </Button>
          </Stack>
        </Paper>
      </Container>
    );
  }

  // Main payment interface
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
          Secure Payment
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Complete your lesson booking with our secure payment system
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <LessonSummary />
          
          {testMode && <TestCardInfo />}
          
          <Paper sx={{ mb: 3 }}>
            <Tabs
              value={tabValue}
              onChange={(e, newValue) => setTabValue(newValue)}
              variant="fullWidth"
              sx={{
                '& .MuiTabs-indicator': {
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                },
              }}
            >
              <Tab 
                label="Payment" 
                icon={<CreditCard />} 
                iconPosition="start"
              />
              <Tab 
                label="History" 
                icon={<History />} 
                iconPosition="start"
              />
            </Tabs>
          </Paper>

          {tabValue === 0 && (
            <Elements stripe={stripePromise}>
              <CheckoutForm
                amount={amount}
                lessonDetails={currentLessonDetails}
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
              />
            </Elements>
          )}

          {tabValue === 1 && <PaymentHistory />}
        </Grid>

        <Grid item xs={12} md={4}>
          <PaymentSummary />
          
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <Security sx={{ mr: 1, verticalAlign: 'middle' }} />
                Security & Trust
              </Typography>
              
              <List dense>
                <ListItem>
                  <ListItemText
                    primary="🔒 SSL Encrypted"
                    secondary="Your data is protected with 256-bit encryption"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="💳 PCI Compliant"
                    secondary="Industry-standard security for card processing"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="🛡️ Stripe Powered"
                    secondary="Trusted by millions of businesses worldwide"
                  />
                </ListItem>
                <ListItem>
                  <ListItemText
                    primary="↩️ Easy Refunds"
                    secondary="Full refund within 24 hours if unsatisfied"
                  />
                </ListItem>
              </List>
              
              <Alert severity="info" sx={{ mt: 2 }}>
                <Typography variant="body2">
                  <strong>100% Secure:</strong> We never store your card details on our servers.
                </Typography>
              </Alert>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );

};

// Wrap the main component with Elements provider
const PaymentGatewayWrapper = (props) => {
  return (
    <Elements stripe={stripePromise}>
      <PaymentGateway {...props} />
    </Elements>
  );
};

export default PaymentGateway;
