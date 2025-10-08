import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Box,
  Chip
} from '@mui/material';
import {
  AccountCircle,
  Dashboard,
  BookOnline,
  Payment,
  Feedback,
  Assessment,
  ExitToApp,
  School,
  Home,
  MusicNote,
  RateReview
} from '@mui/icons-material';
import { useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const isAuthenticated = !!user;
  const hasRole = (roles) => roles.includes(user?.role);
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    handleClose();
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'default';
      case 'instructor': return 'default';
      case 'student': return 'default';
      default: return 'default';
    }
  };

  if (!isAuthenticated) {
    return (
      <AppBar 
        position="static" 
        sx={{ 
          backgroundColor: '#ffffff',
          color: '#2d3748',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}
      >
        <Toolbar sx={{ minHeight: 70 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <MusicNote sx={{ mr: 2, fontSize: 32 }} />
            <Typography 
              variant="h5" 
              component="div" 
              sx={{ 
                fontWeight: 'bold',
                color: '#2d3748',
                cursor: 'pointer'
              }}
              onClick={() => navigate('/')}
            >
              🎵 Music Academy
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button 
              startIcon={<Home />}
              onClick={() => navigate('/')}
              sx={{ 
                color: '#4a5568',
                fontWeight: 500,
                textTransform: 'none',
                '&:hover': { bgcolor: '#f7fafc', color: '#2d3748' },
                borderRadius: 2
              }}
            >
              Home
            </Button>
            
            <Button 
              startIcon={<School />}
              onClick={() => navigate('/instructors')}
              sx={{ 
                color: '#4a5568',
                fontWeight: 500,
                textTransform: 'none',
                '&:hover': { bgcolor: '#f7fafc', color: '#2d3748' },
                borderRadius: 2
              }}
            >
              Instructors
            </Button>
            
            <Button 
              startIcon={<RateReview />}
              onClick={() => navigate('/reviews')}
              sx={{ 
                color: '#4a5568',
                fontWeight: 500,
                textTransform: 'none',
                '&:hover': { bgcolor: '#f7fafc', color: '#2d3748' },
                borderRadius: 2
              }}
            >
              Reviews
            </Button>
            
            {location.pathname !== '/login' && (
              <Button 
                onClick={() => navigate('/login')}
                sx={{ 
                  color: '#4a5568',
                  fontWeight: 500,
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#f7fafc', color: '#2d3748' },
                  borderRadius: 2
                }}
              >
                Login
              </Button>
            )}
            
            {location.pathname !== '/register' && (
              <Button 
                variant="outlined" 
                onClick={() => navigate('/register')}
                sx={{ 
                  color: '#2d3748',
                  borderColor: '#cbd5e0',
                  fontWeight: 500,
                  textTransform: 'none',
                  '&:hover': { 
                    bgcolor: '#f7fafc',
                    borderColor: '#a0aec0'
                  },
                  borderRadius: 2
                }}
              >
                Get Started
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>
    );
  }

  return (
    <AppBar 
      position="static" 
      sx={{ 
        backgroundColor: '#ffffff',
        color: '#2d3748',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}
    >
      <Toolbar sx={{ minHeight: 70 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
          <MusicNote sx={{ mr: 2, fontSize: 32 }} />
          <Typography 
            variant="h5" 
            component="div" 
            sx={{ 
              fontWeight: 'bold',
              background: 'linear-gradient(45deg, #fff, #f0f0f0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              cursor: 'pointer'
            }}
            onClick={() => navigate('/')}
          >
            🎵 Music Academy
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button
            startIcon={<Home />}
            onClick={() => handleNavigation('/')}
            sx={{ 
              color: '#4a5568',
              fontWeight: 500,
              textTransform: 'none',
              '&:hover': { bgcolor: '#f7fafc', color: '#2d3748' },
              borderRadius: 2
            }}
          >
            Home
          </Button>
          
          <Button
            startIcon={<School />}
            onClick={() => handleNavigation('/instructors')}
            sx={{ 
              color: '#4a5568',
              fontWeight: 500,
              textTransform: 'none',
              '&:hover': { bgcolor: '#f7fafc', color: '#2d3748' },
              borderRadius: 2
            }}
          >
            Instructors
          </Button>
          
          <Button
            startIcon={<RateReview />}
            onClick={() => handleNavigation('/reviews')}
            sx={{ 
              color: '#4a5568',
              fontWeight: 500,
              textTransform: 'none',
              '&:hover': { bgcolor: '#f7fafc', color: '#2d3748' },
              borderRadius: 2
            }}
          >
            Reviews
          </Button>
          
          <Button
            startIcon={<Dashboard />}
            onClick={() => handleNavigation('/dashboard')}
            sx={{ 
              color: '#4a5568',
              fontWeight: 500,
              textTransform: 'none',
              '&:hover': { bgcolor: '#f7fafc', color: '#2d3748' },
              borderRadius: 2
            }}
          >
            Dashboard
          </Button>
          
          {user?.role === 'student' && (
            <Button
              startIcon={<BookOnline />}
              onClick={() => handleNavigation('/book-lesson')}
              sx={{ 
                color: '#4a5568',
                fontWeight: 500,
                textTransform: 'none',
                '&:hover': { bgcolor: '#f7fafc', color: '#2d3748' },
                borderRadius: 2
              }}
            >
              Book Lesson
            </Button>
          )}
          
          {user && (
            <Button
              startIcon={<Payment />}
              onClick={() => handleNavigation('/payment')}
              sx={{ 
                color: '#4a5568',
                fontWeight: 500,
                textTransform: 'none',
                '&:hover': { bgcolor: '#f7fafc', color: '#2d3748' },
                borderRadius: 2
              }}
            >
              Payment
            </Button>
          )}
          
          {hasRole(['admin', 'instructor']) && (
            <Button
              startIcon={<Assessment />}
              onClick={() => handleNavigation('/reports')}
              sx={{ 
                color: '#4a5568',
                fontWeight: 500,
                textTransform: 'none',
                '&:hover': { bgcolor: '#f7fafc', color: '#2d3748' },
                borderRadius: 2
              }}
            >
              Reports
            </Button>
          )}
          
          <Chip
            label={user?.role?.toUpperCase()}
            color={getRoleColor(user?.role)}
            size="small"
            variant="outlined"
            sx={{ 
              color: '#4a5568', 
              borderColor: '#cbd5e0',
              fontWeight: 500,
              '& .MuiChip-label': {
                px: 1.5
              }
            }}
          />
          
          <IconButton
            size="large"
            aria-label="account of current user"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            onClick={handleMenu}
            sx={{ color: '#4a5568' }}
          >
            <Avatar sx={{ width: 32, height: 32, bgcolor: '#e2e8f0', color: '#4a5568' }}>
              {user?.firstName?.charAt(0) || <AccountCircle />}
            </Avatar>
          </IconButton>
          
          <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            anchorOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem onClick={() => { handleNavigation('/user-registration'); handleClose(); }}>
              Profile
            </MenuItem>
            <MenuItem onClick={handleLogout}>
              <ExitToApp sx={{ mr: 1 }} />
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
