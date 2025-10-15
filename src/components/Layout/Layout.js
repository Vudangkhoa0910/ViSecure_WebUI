import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  CssBaseline,
  Divider,
  Button,
  Menu,
  MenuItem,
  ListItemText,
  useTheme,
  useMediaQuery,
  Chip,
} from '@mui/material';

import { useAuth } from '../../contexts/AuthContext';
import Sidebar from './Sidebar';
import ViSecureLogo from '../Logo/ViSecureLogo';

const drawerWidth = 240;

const Layout = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleClose();
    await logout();
    navigate('/login');
  };

  const handleProfile = () => {
    handleClose();
    navigate('/profile');
  };

  // Get page title based on current route
  const getPageTitle = () => {
    const path = location.pathname;
    switch (true) {
      case path === '/dashboard':
        return 'Dashboard';
      case path === '/news':
        return 'Quản lý tin tức';
      case path === '/news/create':
        return 'Tạo tin tức mới';
      case path.startsWith('/news/edit'):
        return 'Chỉnh sửa tin tức';
      case path === '/users':
        return 'Quản lý người dùng';
      case path === '/analytics':
        return 'Thống kê & Phân tích';
      case path === '/profile':
        return 'Thông tin cá nhân';
      default:
        return 'ViSecure Admin';
    }
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      
      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          backgroundColor: 'primary.main',
          boxShadow: '0 4px 6px rgba(15, 23, 42, 0.1)',
        }}
      >
        <Toolbar sx={{ minHeight: '72px !important', px: 3 }}>
          <Button
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerToggle}
            sx={{ 
              mr: 2, 
              display: { md: 'none' },
              minWidth: 'auto',
              px: 2,
              py: 1,
              borderRadius: 2,
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              textTransform: 'none',
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
              }
            }}
          >
            Menu
          </Button>
          
          <Box sx={{ display: { xs: 'flex', md: 'none' }, mr: 2 }}>
            <ViSecureLogo size="small" color="primary" />
          </Box>
          
          <Typography 
            variant="h5" 
            noWrap 
            component="div"
            sx={{ 
              flexGrow: 1, 
              fontWeight: 700,
              color: 'text.primary',
              fontSize: '1.5rem',
              letterSpacing: '-0.01em'
            }}
          >
            {getPageTitle()}
          </Typography>

          {/* User Menu */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Chip
              label="Thông báo"
              size="small"
              sx={{
                display: { xs: 'none', sm: 'flex' },
                fontWeight: 500,
              }}
            />

            <Button
              size="medium"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenu}
              variant="outlined"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                borderRadius: 2,
                px: 2,
              }}
            >
              {user?.fullName || user?.username || 'Admin'}
            </Button>

            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              sx={{
                '& .MuiPaper-root': {
                  borderRadius: 2,
                  minWidth: 200,
                  boxShadow: '0 8px 25px rgba(15, 23, 42, 0.15)',
                },
              }}
            >
              <MenuItem 
                onClick={handleProfile}
                sx={{
                  py: 1.5,
                  px: 2,
                  borderRadius: 1,
                  mx: 1,
                  mb: 0.5,
                  '&:hover': {
                    backgroundColor: 'background.default',
                  }
                }}
              >
                <ListItemText 
                  primary="Thông tin cá nhân" 
                  sx={{ 
                    '& .MuiTypography-root': { 
                      fontWeight: 500 
                    } 
                  }}
                />
              </MenuItem>
              
              <MenuItem 
                onClick={handleClose}
                sx={{
                  py: 1.5,
                  px: 2,
                  borderRadius: 1,
                  mx: 1,
                  mb: 0.5,
                  '&:hover': {
                    backgroundColor: 'background.default',
                  }
                }}
              >
                <ListItemText 
                  primary="Cài đặt" 
                  sx={{ 
                    '& .MuiTypography-root': { 
                      fontWeight: 500 
                    } 
                  }}
                />
              </MenuItem>
              
              <Divider />
              
              <Divider sx={{ my: 1 }} />
              
              <MenuItem 
                onClick={handleLogout}
                sx={{
                  py: 1.5,
                  px: 2,
                  borderRadius: 1,
                  mx: 1,
                  mb: 1,
                  color: 'error.main',
                  '&:hover': {
                    backgroundColor: 'error.light',
                    color: 'error.contrastText',
                  }
                }}
              >
                <ListItemText 
                  primary="Đăng xuất" 
                  sx={{ 
                    '& .MuiTypography-root': { 
                      fontWeight: 500 
                    } 
                  }}
                />
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
        aria-label="mailbox folders"
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth 
            },
          }}
        >
          <Sidebar onItemClick={() => setMobileOpen(false)} />
        </Drawer>

        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth 
            },
          }}
          open
        >
          <Sidebar />
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          minHeight: '100vh',
          backgroundColor: 'background.default',
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;