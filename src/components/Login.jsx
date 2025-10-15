import React, { useState, useContext } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
  Divider,
  Paper,
  Avatar,
  CircularProgress,
  Fade,
  Link
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Person as PersonIcon,
  Security as SecurityIcon,
  Lock as LockIcon,
  AdminPanelSettings as AdminIcon
} from '@mui/icons-material';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'https://web-production-4296c.up.railway.app/api';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isSetupMode, setIsSetupMode] = useState(false);
  const { login } = useContext(AuthContext);

  // Handle input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError('Vui lòng nhập đầy đủ thông tin');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await axios.post(`${API_BASE}/auth/login`, {
        email: formData.email.trim(),
        password: formData.password
      });

      if (response.data.success) {
        const { token, user } = response.data.data;
        
        // Check if user has admin role
        if (user.role !== 'admin') {
          setError('Bạn không có quyền truy cập vào hệ thống quản trị');
          return;
        }

        // Store auth data
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(user));
        
        // Update auth context
        login(token, user);
        
      } else {
        setError(response.data.message || 'Đăng nhập thất bại');
      }
    } catch (error) {
      console.error('Login error:', error);
      if (error.response?.status === 401) {
        setError('Email hoặc mật khẩu không đúng');
      } else if (error.response?.status === 404) {
        setError('Tài khoản không tồn tại');
      } else {
        setError('Lỗi kết nối. Vui lòng thử lại sau.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle admin setup
  const handleSetupAdmin = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError('Vui lòng nhập đầy đủ thông tin');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await axios.post(`${API_BASE}/auth/setup-admin`, {
        email: formData.email.trim(),
        password: formData.password,
        name: 'Admin ViSecure'
      });

      if (response.data.success) {
        setError('');
        setIsSetupMode(false);
        setFormData({ email: '', password: '' });
        
        // Show success message
        setTimeout(() => {
          setError('Tạo tài khoản admin thành công! Vui lòng đăng nhập.');
        }, 500);
      } else {
        setError(response.data.message || 'Tạo tài khoản thất bại');
      }
    } catch (error) {
      console.error('Setup error:', error);
      if (error.response?.status === 409) {
        setError('Tài khoản admin đã tồn tại');
      } else {
        setError('Lỗi khi tạo tài khoản admin. Vui lòng thử lại sau.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Check if this is first time setup
  const checkSetupNeeded = async () => {
    try {
      const response = await axios.get(`${API_BASE}/auth/check-admin`);
      if (!response.data.hasAdmin) {
        setIsSetupMode(true);
      }
    } catch (error) {
      console.error('Error checking admin setup:', error);
    }
  };

  // Check setup on component mount
  React.useEffect(() => {
    checkSetupNeeded();
  }, []);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        p: 2
      }}
    >
      <Fade in timeout={800}>
        <Paper
          elevation={24}
          sx={{
            width: '100%',
            maxWidth: 450,
            borderRadius: 4,
            overflow: 'hidden',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)'
          }}
        >
          {/* Header */}
          <Box
            sx={{
              background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
              color: 'white',
              p: 4,
              textAlign: 'center'
            }}
          >
            <Avatar
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.2)',
                width: 80,
                height: 80,
                mx: 'auto',
                mb: 2
              }}
            >
              {isSetupMode ? <AdminIcon sx={{ fontSize: 40 }} /> : <SecurityIcon sx={{ fontSize: 40 }} />}
            </Avatar>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
              {isSetupMode ? 'Thiết lập Admin' : 'ViSecure Admin'}
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              {isSetupMode 
                ? 'Tạo tài khoản quản trị viên đầu tiên' 
                : 'Hệ thống quản lý tin tức bảo mật'
              }
            </Typography>
          </Box>

          <CardContent sx={{ p: 4 }}>
            <form onSubmit={isSetupMode ? handleSetupAdmin : handleLogin}>
              {/* Error Alert */}
              {error && (
                <Alert 
                  severity={error.includes('thành công') ? 'success' : 'error'} 
                  sx={{ mb: 3 }}
                  onClose={() => setError('')}
                >
                  {error}
                </Alert>
              )}

              {/* Setup Mode Notice */}
              {isSetupMode && (
                <Alert severity="info" sx={{ mb: 3 }}>
                  <Typography variant="body2">
                    <strong>Lần đầu sử dụng:</strong> Vui lòng tạo tài khoản admin để bắt đầu.
                  </Typography>
                </Alert>
              )}

              {/* Email Field */}
              <TextField
                fullWidth
                label="Email Admin"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                disabled={loading}
                sx={{ mb: 3 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon color="primary" />
                    </InputAdornment>
                  ),
                }}
                placeholder="admin@visecure.com"
              />

              {/* Password Field */}
              <TextField
                fullWidth
                label="Mật khẩu"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                disabled={loading}
                sx={{ mb: 4 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon color="primary" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        disabled={loading}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              {/* Submit Button */}
              <Button
                fullWidth
                variant="contained"
                type="submit"
                size="large"
                disabled={loading || !formData.email || !formData.password}
                sx={{
                  background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  textTransform: 'none',
                  borderRadius: 2,
                  boxShadow: '0 4px 15px rgba(25, 118, 210, 0.3)',
                  '&:hover': {
                    boxShadow: '0 6px 20px rgba(25, 118, 210, 0.4)',
                  }
                }}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  isSetupMode ? 'Tạo tài khoản Admin' : 'Đăng nhập'
                )}
              </Button>
            </form>

            {/* Mode Toggle */}
            {!loading && (
              <Box sx={{ mt: 3, textAlign: 'center' }}>
                <Divider sx={{ my: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    hoặc
                  </Typography>
                </Divider>
                
                <Link
                  component="button"
                  type="button"
                  variant="body2"
                  onClick={() => {
                    setIsSetupMode(!isSetupMode);
                    setError('');
                    setFormData({ email: '', password: '' });
                  }}
                  sx={{ 
                    textDecoration: 'none',
                    color: '#1976d2',
                    '&:hover': { textDecoration: 'underline' }
                  }}
                >
                  {isSetupMode 
                    ? 'Đã có tài khoản admin? Đăng nhập ngay' 
                    : 'Cần tạo tài khoản admin mới?'
                  }
                </Link>
              </Box>
            )}

            {/* Footer Info */}
            <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid #e0e0e0' }}>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center' }}>
                ViSecure Admin Panel v1.0
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', mt: 0.5 }}>
                Quản lý tin tức bảo mật một cách an toàn và hiệu quả
              </Typography>
            </Box>
          </CardContent>
        </Paper>
      </Fade>
    </Box>
  );
};

export default Login;