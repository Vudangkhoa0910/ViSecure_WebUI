import React from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
} from '@mui/material';
import {
  Error as ErrorIcon,
  Home,
  ArrowBack,
} from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';
import { useNavigate, useLocation } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleGoHome = () => {
    navigate('/');
  };

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <Helmet>
        <title>Trang không tìm thấy - ViSecure Admin</title>
      </Helmet>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          textAlign: 'center',
          px: 3,
        }}
      >
        <Paper
          sx={{
            p: 6,
            maxWidth: 500,
            width: '100%',
            textAlign: 'center',
          }}
        >
          <ErrorIcon
            sx={{
              fontSize: 100,
              color: 'error.main',
              mb: 3,
            }}
          />
          
          <Typography
            variant="h1"
            sx={{
              fontSize: '4rem',
              fontWeight: 700,
              color: 'error.main',
              mb: 2,
            }}
          >
            404
          </Typography>
          
          <Typography
            variant="h4"
            sx={{
              fontWeight: 600,
              mb: 2,
              color: 'text.primary',
            }}
          >
            Trang không tìm thấy
          </Typography>
          
          <Typography
            variant="body1"
            color="textSecondary"
            sx={{ mb: 4, lineHeight: 1.6 }}
          >
            Xin lỗi, trang bạn đang tìm kiếm không tồn tại hoặc đã được chuyển đến địa chỉ khác.
            {location.pathname && (
              <>
                <br />
                <Typography
                  variant="body2"
                  sx={{
                    mt: 1,
                    fontFamily: 'monospace',
                    bgcolor: 'grey.100',
                    p: 1,
                    borderRadius: 1,
                    display: 'inline-block',
                  }}
                >
                  {location.pathname}
                </Typography>
              </>
            )}
          </Typography>
          
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Button
              variant="contained"
              startIcon={<Home />}
              onClick={handleGoHome}
              size="large"
            >
              Về trang chủ
            </Button>
            
            <Button
              variant="outlined"
              startIcon={<ArrowBack />}
              onClick={handleGoBack}
              size="large"
            >
              Quay lại
            </Button>
          </Box>

          {/* Additional helpful links */}
          <Box sx={{ mt: 4, pt: 4, borderTop: 1, borderColor: 'divider' }}>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
              Bạn có thể thử:
            </Typography>
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Button
                variant="text"
                size="small"
                onClick={() => navigate('/dashboard')}
              >
                Dashboard
              </Button>
              <Button
                variant="text"
                size="small"
                onClick={() => navigate('/news')}
              >
                Quản lý tin tức
              </Button>
              <Button
                variant="text"
                size="small"
                onClick={() => navigate('/profile')}
              >
                Thông tin cá nhân
              </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </>
  );
};

export default NotFoundPage;