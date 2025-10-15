import React, { useState, useContext } from 'react';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Menu,
  MenuItem,
  Badge,
  Tooltip,
  useTheme,
  useMediaQuery,
  Chip,
  Alert,
  Collapse
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Article as ArticleIcon,
  Category as CategoryIcon,
  People as PeopleIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Notifications as NotificationsIcon,
  AccountCircle as AccountCircleIcon,
  ChevronLeft as ChevronLeftIcon,
  Security as SecurityIcon,
  Analytics as AnalyticsIcon,
  AdminPanelSettings as AdminIcon,
  ExpandLess,
  ExpandMore,
  TrendingUp as TrendingUpIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon
} from '@mui/icons-material';
import { AuthContext } from '../context/AuthContext';

const drawerWidth = 280;

const Layout = ({ children, currentPage, onPageChange }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { user, logout } = useContext(AuthContext);
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [newsMenuOpen, setNewsMenuOpen] = useState(false);

  // Navigation items
  const navigationItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: DashboardIcon,
      color: '#1976d2'
    },
    {
      id: 'news',
      label: 'Quản lý Tin tức',
      icon: ArticleIcon,
      color: '#388e3c',
      hasSubmenu: true,
      submenu: [
        { id: 'news-list', label: 'Danh sách tin tức', icon: ArticleIcon },
        { id: 'news-create', label: 'Tạo tin mới', icon: ArticleIcon },
        { id: 'news-categories', label: 'Danh mục', icon: CategoryIcon },
      ]
    },
    {
      id: 'analytics',
      label: 'Phân tích & Báo cáo',
      icon: AnalyticsIcon,
      color: '#f57c00'
    },
    {
      id: 'users',
      label: 'Quản lý Người dùng',
      icon: PeopleIcon,
      color: '#7b1fa2'
    },
    {
      id: 'settings',
      label: 'Cài đặt',
      icon: SettingsIcon,
      color: '#455a64'
    }
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleProfileMenuClose();
  };

  const handleNavItemClick = (itemId) => {
    if (itemId === 'news') {
      setNewsMenuOpen(!newsMenuOpen);
    } else {
      onPageChange(itemId);
      if (isMobile) {
        setMobileOpen(false);
      }
    }
  };

  const renderNavItem = (item) => {
    const isActive = currentPage === item.id || 
                    (item.submenu && item.submenu.some(subItem => subItem.id === currentPage));

    return (
      <React.Fragment key={item.id}>
        <ListItem disablePadding>
          <ListItemButton
            onClick={() => handleNavItemClick(item.id)}
            sx={{
              minHeight: 48,
              px: 2.5,
              bgcolor: isActive ? `${item.color}15` : 'transparent',
              borderRight: isActive ? `3px solid ${item.color}` : 'none',
              '&:hover': {
                bgcolor: `${item.color}10`
              }
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: 3,
                justifyContent: 'center',
                color: isActive ? item.color : 'inherit'
              }}
            >
              <item.icon />
            </ListItemIcon>
            <ListItemText 
              primary={item.label}
              sx={{
                color: isActive ? item.color : 'inherit',
                '& .MuiListItemText-primary': {
                  fontWeight: isActive ? 600 : 400
                }
              }}
            />
            {item.hasSubmenu && (
              newsMenuOpen ? <ExpandLess /> : <ExpandMore />
            )}
          </ListItemButton>
        </ListItem>
        
        {/* Submenu for news */}
        {item.hasSubmenu && (
          <Collapse in={newsMenuOpen} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.submenu.map((subItem) => (
                <ListItem key={subItem.id} disablePadding>
                  <ListItemButton
                    sx={{ 
                      pl: 6,
                      py: 1,
                      bgcolor: currentPage === subItem.id ? `${item.color}10` : 'transparent',
                      '&:hover': {
                        bgcolor: `${item.color}08`
                      }
                    }}
                    onClick={() => {
                      onPageChange(subItem.id);
                      if (isMobile) setMobileOpen(false);
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 0, mr: 2 }}>
                      <subItem.icon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText 
                      primary={subItem.label}
                      sx={{
                        '& .MuiListItemText-primary': {
                          fontSize: '0.875rem',
                          fontWeight: currentPage === subItem.id ? 600 : 400,
                          color: currentPage === subItem.id ? item.color : 'inherit'
                        }
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Collapse>
        )}
      </React.Fragment>
    );
  };

  const drawer = (
    <div>
      {/* Logo/Header */}
      <Box sx={{ p: 3, textAlign: 'center', bgcolor: '#1976d2', color: 'white' }}>
        <Avatar
          sx={{
            bgcolor: 'rgba(255, 255, 255, 0.2)',
            width: 56,
            height: 56,
            mx: 'auto',
            mb: 1
          }}
        >
          <SecurityIcon sx={{ fontSize: 32 }} />
        </Avatar>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          ViSecure Admin
        </Typography>
        <Typography variant="caption" sx={{ opacity: 0.8 }}>
          Quản lý tin tức bảo mật
        </Typography>
      </Box>

      {/* System Status */}
      <Box sx={{ p: 2 }}>
        <Alert 
          severity="success" 
          sx={{ 
            fontSize: '0.75rem',
            '& .MuiAlert-icon': { fontSize: 16 }
          }}
          icon={<CheckCircleIcon fontSize="inherit" />}
        >
          Hệ thống hoạt động bình thường
        </Alert>
      </Box>

      <Divider />

      {/* Navigation */}
      <List sx={{ px: 1, py: 2 }}>
        {navigationItems.map((item) => renderNavItem(item))}
      </List>

      <Divider sx={{ mx: 2 }} />

      {/* User Info Section */}
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar 
            sx={{ 
              bgcolor: '#1976d2',
              width: 32,
              height: 32
            }}
          >
            <AdminIcon fontSize="small" />
          </Avatar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {user?.name || 'Admin'}
            </Typography>
            <Chip 
              label="Administrator" 
              size="small" 
              color="primary" 
              sx={{ fontSize: '0.7rem', height: 20 }}
            />
          </Box>
        </Box>
      </Box>
    </div>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          bgcolor: 'white',
          color: 'text.primary',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          borderBottom: '1px solid #e0e0e0'
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          
          {/* Page Title */}
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            {navigationItems.find(item => item.id === currentPage)?.label || 
             navigationItems.find(item => item.submenu?.some(sub => sub.id === currentPage))?.submenu?.find(sub => sub.id === currentPage)?.label ||
             'Dashboard'}
          </Typography>

          {/* Quick Stats */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 2 }}>
            <Tooltip title="Tin nóng đang hoạt động">
              <Chip 
                icon={<TrendingUpIcon />}
                label="2 Tin nóng"
                size="small"
                color="warning"
                variant="outlined"
              />
            </Tooltip>
          </Box>

          {/* Notifications */}
          <Tooltip title="Thông báo">
            <IconButton color="inherit" sx={{ mr: 1 }}>
              <Badge badgeContent={3} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Profile Menu */}
          <Tooltip title="Tài khoản">
            <IconButton
              size="large"
              edge="end"
              aria-label="account of current user"
              aria-haspopup="true"
              onClick={handleProfileMenuOpen}
              color="inherit"
            >
              <Avatar 
                sx={{ 
                  bgcolor: '#1976d2',
                  width: 32,
                  height: 32
                }}
              >
                <AdminIcon fontSize="small" />
              </Avatar>
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleProfileMenuClose}
        onClick={handleProfileMenuClose}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: 'visible',
            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
            mt: 1.5,
            '& .MuiAvatar-root': {
              width: 32,
              height: 32,
              ml: -0.5,
              mr: 1,
            },
            '&:before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem>
          <Avatar sx={{ bgcolor: '#1976d2' }}>
            <AccountCircleIcon fontSize="small" />
          </Avatar>
          Thông tin tài khoản
        </MenuItem>
        <MenuItem onClick={() => onPageChange('settings')}>
          <Avatar sx={{ bgcolor: '#757575' }}>
            <SettingsIcon fontSize="small" />
          </Avatar>
          Cài đặt
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <Avatar sx={{ bgcolor: '#f44336' }}>
            <LogoutIcon fontSize="small" />
          </Avatar>
          Đăng xuất
        </MenuItem>
      </Menu>

      {/* Drawer */}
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
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          bgcolor: '#f5f5f5',
          minHeight: '100vh'
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};

export default Layout;