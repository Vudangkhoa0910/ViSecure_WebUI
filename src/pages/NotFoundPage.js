import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { Home, ArrowBack } from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Không tìm thấy trang - ViSecure Admin</title>
      </Helmet>

      <Container maxWidth="sm">
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '60vh',
            textAlign: 'center',
            py: 4,
          }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: '6rem',
              fontWeight: 700,
              color: 'primary.main',
              mb: 2,
            }}
          >
            404
          </Typography>

          <Typography variant="h4" sx={{ fontWeight: 600, mb: 2 }}>
            Không tìm thấy trang
          </Typography>

          <Typography variant="body1" color="textSecondary" sx={{ mb: 4, maxWidth: 400 }}>
            Trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển. 
            Vui lòng kiểm tra lại URL hoặc quay về trang chủ.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Button
              variant="contained"
              startIcon={<Home />}
              onClick={() => navigate('/')}
              size="large"
            >
              Về trang chủ
            </Button>

            <Button
              variant="outlined"
              startIcon={<ArrowBack />}
              onClick={() => navigate(-1)}
              size="large"
            >
              Quay lại
            </Button>
          </Box>

          <Typography variant="body2" color="textSecondary" sx={{ mt: 4 }}>
            Nếu bạn cho rằng đây là lỗi, vui lòng liên hệ với quản trị viên.
          </Typography>
        </Box>
      </Container>
    </>
  );
};

export default NotFoundPage;