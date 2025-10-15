import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Container,
  Alert,
  InputAdornment,
  IconButton,
  CircularProgress,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Security,
  Email,
  Lock,
} from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';

import { useAuth } from '../../contexts/AuthContext';
import ViSecureLogo from '../../components/Logo/ViSecureLogo';

// Validation schema
const schema = yup.object({
  identifier: yup
    .string()
    .required('Email hoặc username là bắt buộc')
    .min(3, 'Tối thiểu 3 ký tự'),
  password: yup
    .string()
    .required('Mật khẩu là bắt buộc')
    .min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
});

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, loading, error } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    try {
      await login(data);
      navigate('/dashboard');
    } catch (error) {
      // Error is handled by AuthContext and shown via toast
      console.error('Login error:', error);
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      <Helmet>
        <title>Đăng nhập - ViSecure Admin</title>
      </Helmet>
      
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2,
        }}
      >
        <Container maxWidth="sm">
          <Paper
            elevation={10}
            sx={{
              p: 4,
              borderRadius: 2,
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
            }}
          >
            {/* Header */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <ViSecureLogo size="xlarge" color="primary" />
              <Typography 
                variant="h4" 
                sx={{ 
                  fontWeight: 600, 
                  color: 'primary.main',
                  mt: 2,
                  mb: 1 
                }}
              >
                Admin Panel
              </Typography>
              <Typography variant="body1" color="textSecondary">
                Đăng nhập vào hệ thống quản lý tin tức bảo mật
              </Typography>
            </Box>

            {/* Error Alert */}
            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            {/* Login Form */}
            <Box
              component="form"
              onSubmit={handleSubmit(onSubmit)}
              sx={{ mt: 2 }}
            >
              <TextField
                {...register('identifier')}
                fullWidth
                label="Email hoặc Username"
                margin="normal"
                autoComplete="username"
                autoFocus
                error={!!errors.identifier}
                helperText={errors.identifier?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 2 }}
              />

              <TextField
                {...register('password')}
                fullWidth
                label="Mật khẩu"
                type={showPassword ? 'text' : 'password'}
                margin="normal"
                autoComplete="current-password"
                error={!!errors.password}
                helperText={errors.password?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 3 }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={isSubmitting || loading}
                sx={{
                  mt: 2,
                  mb: 2,
                  py: 1.5,
                  fontSize: 16,
                  fontWeight: 600,
                  background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #115293 30%, #1976d2 90%)',
                  },
                }}
              >
                {isSubmitting || loading ? (
                  <>
                    <CircularProgress size={20} sx={{ mr: 1 }} />
                    Đang đăng nhập...
                  </>
                ) : (
                  'Đăng nhập'
                )}
              </Button>
            </Box>

            {/* Footer */}
            <Box sx={{ mt: 4, textAlign: 'center' }}>
              <Typography variant="body2" color="textSecondary">
                Chỉ dành cho quản trị viên được ủy quyền
              </Typography>
              <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
                ViSecure News Management System v1.0
              </Typography>
            </Box>
          </Paper>

          {/* Demo Credentials */}
          <Paper 
            sx={{ 
              mt: 2, 
              p: 2, 
              bgcolor: 'rgba(255, 255, 255, 0.9)',
              textAlign: 'center' 
            }}
          >
            <Typography variant="caption" color="textSecondary" gutterBottom display="block">
              <strong>Demo credentials:</strong>
            </Typography>
            <Typography variant="caption" color="textSecondary">
              Email: admin@visecure.com | Password: admin123456
            </Typography>
          </Paper>
        </Container>
      </Box>
    </>
  );
};

export default LoginPage;