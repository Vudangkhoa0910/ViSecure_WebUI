import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  Divider,
  Chip,
  Button,
} from '@mui/material';

import { useAuth } from '../../contexts/AuthContext';
import ViSecureLogo from '../Logo/ViSecureLogo';

const Sidebar = ({ onItemClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, canPerform } = useAuth();

  const handleNavigation = (path) => {
    navigate(path);
    if (onItemClick) {
      onItemClick();
    }
  };

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      path: '/dashboard',
      permission: null, // Always accessible
    },
    {
      id: 'news',
      label: 'Quản lý tin tức',
      path: '/news',
      permission: 'create_news',
      children: [
        {
          id: 'news-create',
          label: 'Tạo tin tức mới',
          path: '/news/create',
          permission: 'create_news',
        },
      ],
    },
    {
      id: 'users',
      label: 'Quản lý người dùng',
      path: '/users',
      permission: 'manage_users',
    },
    {
      id: 'analytics',
      label: 'Thống kê & Phân tích',
      path: '/analytics',
      permission: 'view_analytics',
    },
  ];

  const isActive = (path) => {
    return location.pathname === path || 
           (path !== '/dashboard' && location.pathname.startsWith(path));
  };

  const hasPermission = (permission) => {
    if (!permission) return true;
    return canPerform(permission);
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header with Logo */}
      <Box sx={{ 
        p: 3, 
        textAlign: 'center',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}>
        <ViSecureLogo size="medium" color="primary" />
        <Typography 
          variant="caption" 
          sx={{ 
            display: 'block', 
            mt: 1.5,
            color: 'text.secondary',
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          Admin Dashboard
        </Typography>
      </Box>

      {/* User Info */}
      <Box sx={{ 
        p: 3, 
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}>
        <Typography 
          variant="subtitle1" 
          sx={{ 
            fontWeight: 600,
            color: 'text.primary',
            mb: 1,
          }}
        >
          {user?.fullName || user?.username}
        </Typography>
        <Chip 
          label={user?.role || 'User'} 
          size="small" 
          color="primary"
          sx={{ 
            fontWeight: 600,
            fontSize: '0.75rem',
          }}
        />
      </Box>

      {/* Navigation Menu */}
      <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
        <List sx={{ pt: 0 }}>
          {menuItems.map((item) => {
            if (!hasPermission(item.permission)) {
              return null;
            }

            return (
              <React.Fragment key={item.id}>
                <ListItem disablePadding sx={{ mb: 0.5 }}>
                  <ListItemButton
                    selected={isActive(item.path)}
                    onClick={() => handleNavigation(item.path)}
                  >
                    <ListItemText 
                      primary={item.label}
                      primaryTypographyProps={{
                        fontSize: '0.875rem',
                        fontWeight: isActive(item.path) ? 600 : 500,
                      }}
                    />
                  </ListItemButton>
                </ListItem>

                {/* Sub-menu items */}
                {item.children && item.children.map((child) => {
                  if (!hasPermission(child.permission)) {
                    return null;
                  }

                  return (
                    <ListItem key={child.id} disablePadding sx={{ mb: 0.5, ml: 2 }}>
                      <ListItemButton
                        selected={isActive(child.path)}
                        onClick={() => handleNavigation(child.path)}
                        sx={{ borderRadius: 1 }}
                      >
                        <ListItemText 
                          primary={child.label}
                          primaryTypographyProps={{
                            fontSize: '0.8125rem',
                            fontWeight: isActive(child.path) ? 600 : 400,
                          }}
                        />
                      </ListItemButton>
                    </ListItem>
                  );
                })}
              </React.Fragment>
            );
          })}
        </List>
      </Box>

      {/* Footer */}
      <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
        <Typography variant="caption" color="textSecondary" align="center" display="block">
          ViSecure Admin v1.0
        </Typography>
        <Typography variant="caption" color="textSecondary" align="center" display="block">
          © 2025 ViSecure Team
        </Typography>
      </Box>
    </Box>
  );
};

export default Sidebar;