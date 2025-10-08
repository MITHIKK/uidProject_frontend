import React from 'react';
import { Container, Typography, Paper, Box, Grid } from '@mui/material';

const Reports = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        System Reports & Analytics
      </Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom>
              Booking Reports
            </Typography>
            <Typography variant="body1">
              Comprehensive booking analytics with filters and visualizations.
            </Typography>
            <Box sx={{ mt: 2 }}>
              <ul>
                <li>Booking trends over time</li>
                <li>Status distribution</li>
                <li>Revenue analysis</li>
                <li>Instructor performance</li>
              </ul>
            </Box>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom>
              Payment Reports
            </Typography>
            <Typography variant="body1">
              Financial reporting with payment method analysis.
            </Typography>
            <Box sx={{ mt: 2 }}>
              <ul>
                <li>Payment success rates</li>
                <li>Revenue by method</li>
                <li>Failed transaction analysis</li>
                <li>Refund tracking</li>
              </ul>
            </Box>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom>
              Student Analytics
            </Typography>
            <Typography variant="body1">
              Student engagement and performance metrics.
            </Typography>
            <Box sx={{ mt: 2 }}>
              <ul>
                <li>Student activity levels</li>
                <li>Learning progress tracking</li>
                <li>Feedback sentiment</li>
                <li>Retention analysis</li>
              </ul>
            </Box>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom>
              Instructor Performance
            </Typography>
            <Typography variant="body1">
              Instructor ratings, earnings, and efficiency metrics.
            </Typography>
            <Box sx={{ mt: 2 }}>
              <ul>
                <li>Average ratings</li>
                <li>Earnings reports</li>
                <li>Lesson completion rates</li>
                <li>Student feedback analysis</li>
              </ul>
            </Box>
          </Paper>
        </Grid>
      </Grid>
      
      <Paper sx={{ p: 4, mt: 3 }}>
        <Typography variant="h5" gutterBottom>
          Planned Report Features
        </Typography>
        <ul>
          <li>Interactive charts and graphs using Recharts</li>
          <li>Advanced filtering and date range selection</li>
          <li>Export functionality (PDF, CSV)</li>
          <li>Real-time data updates</li>
          <li>Role-based report access</li>
          <li>Custom report builder</li>
        </ul>
      </Paper>
    </Container>
  );
};

export default Reports;