import React from 'react';
import { Container, Typography, Paper, Box } from '@mui/material';

const FeedbackForm = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Lesson Feedback System
        </Typography>
        <Typography variant="body1">
          This page will contain the feedback form for rating and reviewing completed lessons.
          Final step in the connected form workflow.
        </Typography>
        <Box sx={{ mt: 2 }}>
          <Typography variant="h6" gutterBottom>
            Planned Features:
          </Typography>
          <ul>
            <li>Star ratings for multiple criteria</li>
            <li>Detailed text feedback</li>
            <li>Lesson progress assessment</li>
            <li>Recommendations for improvement</li>
            <li>Anonymous feedback option</li>
            <li>Photo/video attachment support</li>
            <li>Auto-save draft functionality</li>
          </ul>
        </Box>
      </Paper>
    </Container>
  );
};

export default FeedbackForm;