import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Rating,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  Paper,
  Tab,
  Tabs,
  Alert,
  LinearProgress,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Badge,
  Tooltip
} from '@mui/material';
import {
  Star,
  StarBorder,
  ThumbUp,
  ThumbDown,
  Reply,
  MoreVert,
  Flag,
  Verified,
  TrendingUp,
  School,
  MusicNote,
  Schedule,
  EmojiEvents,
  Analytics
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const FeedbackSystem = () => {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({});
  const [newReview, setNewReview] = useState({
    rating: 0,
    title: '',
    comment: '',
    instructor: '',
    lesson: '',
    wouldRecommend: true
  });
  const [reviewDialog, setReviewDialog] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [filterRating, setFilterRating] = useState('all');
  const [anchorEl, setAnchorEl] = useState(null);

  useEffect(() => {
    fetchReviews();
    fetchStats();
  }, []);

  const fetchReviews = () => {
    // Mock reviews data - in real app, fetch from backend
    const mockReviews = [
      {
        id: 'rev_001',
        student: {
          name: 'Alice Johnson',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
          verified: true
        },
        instructor: {
          name: 'Sarah Johnson',
          instrument: 'Piano',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
        },
        rating: 5,
        title: 'Exceptional Piano Teacher!',
        comment: 'Sarah is an amazing piano instructor! Her teaching methodology is clear and progressive. I went from beginner to playing complex pieces in just 6 months. She is patient, encouraging, and really knows how to motivate her students. The online lessons were seamless and well-structured.',
        date: '2024-01-15',
        helpful: 23,
        lessonCount: 24,
        wouldRecommend: true,
        tags: ['Patient', 'Skilled', 'Professional', 'Encouraging'],
        verified: true
      },
      {
        id: 'rev_002',
        student: {
          name: 'Michael Chen',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
          verified: true
        },
        instructor: {
          name: 'Mike Rodriguez',
          instrument: 'Guitar',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
        },
        rating: 5,
        title: 'Guitar Master - Highly Recommended!',
        comment: 'Mike transformed my guitar playing completely. His rock and blues expertise is incredible. The lessons are fun, challenging, and perfectly paced. He provides great feedback and custom song recommendations based on my progress.',
        date: '2024-01-10',
        helpful: 18,
        lessonCount: 16,
        wouldRecommend: true,
        tags: ['Expert', 'Fun', 'Customized', 'Rock'],
        verified: true
      },
      {
        id: 'rev_003',
        student: {
          name: 'Emma Williams',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
          verified: false
        },
        instructor: {
          name: 'Emma Davis',
          instrument: 'Vocals',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
        },
        rating: 4,
        title: 'Great Vocal Coach',
        comment: 'Emma helped me improve my vocal range and technique significantly. Her background in musical theater really shows in her teaching. The breathing exercises and warm-ups she taught me made a huge difference.',
        date: '2024-01-08',
        helpful: 12,
        lessonCount: 8,
        wouldRecommend: true,
        tags: ['Theater', 'Technique', 'Range'],
        verified: false
      },
      {
        id: 'rev_004',
        student: {
          name: 'David Park',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
          verified: true
        },
        instructor: {
          name: 'David Chen',
          instrument: 'Violin',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
        },
        rating: 5,
        title: 'Classical Violin Excellence',
        comment: 'David is a phenomenal violin teacher with deep classical knowledge. His attention to detail in technique and musical interpretation is outstanding. Perfect for serious violin students.',
        date: '2024-01-05',
        helpful: 15,
        lessonCount: 20,
        wouldRecommend: true,
        tags: ['Classical', 'Detail-oriented', 'Technique'],
        verified: true
      }
    ];
    setReviews(mockReviews);
  };

  const fetchStats = () => {
    // Mock statistics
    const mockStats = {
      totalReviews: 247,
      averageRating: 4.8,
      ratingDistribution: {
        5: 78,
        4: 15,
        3: 5,
        2: 1,
        1: 1
      },
      topTags: [
        { tag: 'Patient', count: 89 },
        { tag: 'Professional', count: 76 },
        { tag: 'Skilled', count: 65 },
        { tag: 'Encouraging', count: 54 },
        { tag: 'Fun', count: 43 }
      ],
      recommendationRate: 96
    };
    setStats(mockStats);
  };

  const handleSubmitReview = () => {
    if (newReview.rating === 0 || !newReview.title || !newReview.comment) {
      toast.error('Please fill in all required fields');
      return;
    }

    const review = {
      id: `rev_${Date.now()}`,
      student: {
        name: 'Current User',
        avatar: '/api/placeholder/100/100',
        verified: true
      },
      instructor: {
        name: newReview.instructor,
        instrument: newReview.lesson
      },
      rating: newReview.rating,
      title: newReview.title,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0],
      helpful: 0,
      wouldRecommend: newReview.wouldRecommend,
      verified: true
    };

    setReviews(prev => [review, ...prev]);
    setReviewDialog(false);
    setNewReview({
      rating: 0,
      title: '',
      comment: '',
      instructor: '',
      lesson: '',
      wouldRecommend: true
    });
    toast.success('Review submitted successfully!');
  };

  const handleHelpful = (reviewId) => {
    setReviews(prev => prev.map(review => 
      review.id === reviewId 
        ? { ...review, helpful: review.helpful + 1 }
        : review
    ));
    toast.success('Thanks for your feedback!');
  };

  const filteredReviews = reviews.filter(review => {
    if (filterRating === 'all') return true;
    return review.rating === parseInt(filterRating);
  });

  const ReviewCard = ({ review, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <Card sx={{ mb: 3, position: 'relative', overflow: 'visible' }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Badge
                overlap="circular"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                badgeContent={
                  review.student.verified ? (
                    <Verified sx={{ fontSize: 16, color: '#4caf50' }} />
                  ) : null
                }
              >
                <Avatar 
                  src={review.student.avatar} 
                  sx={{ width: 56, height: 56 }}
                />
              </Badge>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                  {review.student.name}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Rating value={review.rating} readOnly size="small" />
                  <Typography variant="body2" color="text.secondary">
                    {new Date(review.date).toLocaleDateString()}
                  </Typography>
                </Box>
                {review.verified && (
                  <Chip 
                    label="Verified Purchase" 
                    size="small" 
                    color="success" 
                    variant="outlined"
                    icon={<Verified />}
                  />
                )}
              </Box>
            </Box>
            
            <IconButton
              onClick={(e) => setAnchorEl(e.currentTarget)}
              size="small"
            >
              <MoreVert />
            </IconButton>
          </Box>

          {review.instructor && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 2 }}>
              <Avatar src={review.instructor.avatar} sx={{ width: 32, height: 32 }} />
              <Typography variant="body2">
                <strong>{review.instructor.name}</strong> - {review.instructor.instrument}
              </Typography>
              <Chip label={`${review.lessonCount} lessons`} size="small" variant="outlined" />
            </Box>
          )}

          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
            {review.title}
          </Typography>

          <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.6 }}>
            {review.comment}
          </Typography>

          {review.tags && (
            <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap' }}>
              {review.tags.map((tag, idx) => (
                <Chip key={idx} label={tag} size="small" variant="outlined" />
              ))}
            </Stack>
          )}

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
                size="small"
                startIcon={<ThumbUp />}
                onClick={() => handleHelpful(review.id)}
              >
                Helpful ({review.helpful})
              </Button>
              
              <Button size="small" startIcon={<Reply />}>
                Reply
              </Button>

              {review.wouldRecommend && (
                <Chip 
                  label="Recommends" 
                  size="small" 
                  color="success" 
                  icon={<EmojiEvents />}
                />
              )}
            </Box>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );

  const StatsOverview = () => (
    <Grid container spacing={3} sx={{ mb: 4 }}>
      <Grid item xs={12} md={8}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              <Analytics sx={{ mr: 1, verticalAlign: 'middle' }} />
              Rating Overview
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Typography variant="h2" sx={{ mr: 2, fontWeight: 'bold', color: 'primary.main' }}>
                {stats.averageRating}
              </Typography>
              <Box>
                <Rating value={stats.averageRating} readOnly precision={0.1} />
                <Typography variant="body2" color="text.secondary">
                  Based on {stats.totalReviews} reviews
                </Typography>
              </Box>
            </Box>

            {stats.ratingDistribution && Object.entries(stats.ratingDistribution).reverse().map(([rating, count]) => (
              <Box key={rating} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Typography variant="body2" sx={{ minWidth: 60 }}>
                  {rating} star{rating !== '1' ? 's' : ''}
                </Typography>
                <LinearProgress 
                  variant="determinate" 
                  value={(count / stats.totalReviews) * 100}
                  sx={{ flexGrow: 1, mx: 2, height: 8, borderRadius: 4 }}
                />
                <Typography variant="body2" sx={{ minWidth: 30 }}>
                  {count}
                </Typography>
              </Box>
            ))}
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card sx={{ height: '100%' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              <TrendingUp sx={{ mr: 1, verticalAlign: 'middle' }} />
              Top Tags
            </Typography>
            
            <Box sx={{ mb: 3 }}>
              <Typography variant="h3" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                {stats.recommendationRate}%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Would recommend
              </Typography>
            </Box>

            {stats.topTags && stats.topTags.map((item, index) => (
              <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Chip label={item.tag} size="small" />
                <Typography variant="body2">{item.count}</Typography>
              </Box>
            ))}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const ReviewDialog = () => (
    <Dialog open={reviewDialog} onClose={() => setReviewDialog(false)} maxWidth="md" fullWidth>
      <DialogTitle>
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          Write a Review
        </Typography>
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ mb: 3 }}>
          <Typography gutterBottom>Overall Rating *</Typography>
          <Rating
            value={newReview.rating}
            onChange={(event, newValue) => {
              setNewReview(prev => ({ ...prev, rating: newValue || 0 }));
            }}
            size="large"
          />
        </Box>

        <TextField
          fullWidth
          label="Review Title"
          value={newReview.title}
          onChange={(e) => setNewReview(prev => ({ ...prev, title: e.target.value }))}
          sx={{ mb: 3 }}
          required
        />

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Instructor Name"
              value={newReview.instructor}
              onChange={(e) => setNewReview(prev => ({ ...prev, instructor: e.target.value }))}
              required
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Lesson/Instrument"
              value={newReview.lesson}
              onChange={(e) => setNewReview(prev => ({ ...prev, lesson: e.target.value }))}
              required
            />
          </Grid>
        </Grid>

        <TextField
          fullWidth
          label="Your Review"
          multiline
          rows={4}
          value={newReview.comment}
          onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
          placeholder="Share details about your lesson experience, what you liked, and how it helped you improve..."
          sx={{ mb: 3 }}
          required
        />

        <Alert severity="info">
          Your review will be posted publicly and help other students make informed decisions.
        </Alert>
      </DialogContent>
      
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={() => setReviewDialog(false)}>
          Cancel
        </Button>
        <Button 
          onClick={handleSubmitReview} 
          variant="contained"
          disabled={newReview.rating === 0 || !newReview.title || !newReview.comment}
        >
          Submit Review
        </Button>
      </DialogActions>
    </Dialog>
  );

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
          Student Reviews & Feedback
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Real experiences from our music students
        </Typography>
        
        <Button 
          variant="contained" 
          size="large"
          startIcon={<Star />}
          onClick={() => setReviewDialog(true)}
          sx={{ mb: 4 }}
        >
          Write a Review
        </Button>
      </Box>

      <StatsOverview />

      <Paper sx={{ mb: 4 }}>
        <Tabs
          value={tabValue}
          onChange={(e, newValue) => setTabValue(newValue)}
          variant="fullWidth"
        >
          <Tab label={`All Reviews (${reviews.length})`} />
          <Tab label="Most Recent" />
          <Tab label="Most Helpful" />
        </Tabs>
      </Paper>

      <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <Button
          variant={filterRating === 'all' ? 'contained' : 'outlined'}
          onClick={() => setFilterRating('all')}
        >
          All Ratings
        </Button>
        {[5, 4, 3, 2, 1].map(rating => (
          <Button
            key={rating}
            variant={filterRating === rating.toString() ? 'contained' : 'outlined'}
            onClick={() => setFilterRating(rating.toString())}
            startIcon={<Star />}
          >
            {rating} Star{rating !== 1 ? 's' : ''}
          </Button>
        ))}
      </Box>

      <Box>
        {filteredReviews.map((review, index) => (
          <ReviewCard key={review.id} review={review} index={index} />
        ))}
      </Box>

      {filteredReviews.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Star sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
          <Typography variant="h5" color="text.secondary" gutterBottom>
            No reviews found
          </Typography>
          <Typography color="text.secondary">
            Try adjusting your filters or be the first to write a review
          </Typography>
        </Box>
      )}

      <ReviewDialog />

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem onClick={() => setAnchorEl(null)}>
          <Flag sx={{ mr: 1 }} />
          Report Review
        </MenuItem>
      </Menu>
    </Container>
  );
};

export default FeedbackSystem;