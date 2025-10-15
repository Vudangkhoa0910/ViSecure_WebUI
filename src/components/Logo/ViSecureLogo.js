import React from 'react';
import { Box, Typography } from '@mui/material';

const ViSecureLogo = ({ 
  size = 'medium', 
  color = 'primary', 
  showText = true, 
  variant = 'full' 
}) => {
  const sizeMap = {
    small: {
      icon: 24,
      text: '1.2rem',
      spacing: 1,
    },
    medium: {
      icon: 32,
      text: '1.5rem',
      spacing: 1.5,
    },
    large: {
      icon: 48,
      text: '2rem',
      spacing: 2,
    },
    xlarge: {
      icon: 64,
      text: '2.5rem',
      spacing: 2.5,
    },
  };

  const currentSize = sizeMap[size];

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: currentSize.spacing,
      }}
    >
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: currentSize.icon,
          height: currentSize.icon,
          backgroundColor: color === 'white' ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
          borderRadius: '50%',
        }}
      >
        <Typography
          sx={{
            fontSize: currentSize.icon * 0.6,
            fontWeight: 900,
            color: color === 'white' ? 'white' : (color === 'inherit' ? 'inherit' : `${color}.main`),
            fontFamily: '"Inter", sans-serif',
            lineHeight: 1,
          }}
        >
          V
        </Typography>
      </Box>
      
      {showText && (
        <Typography
          variant="h6"
          sx={{
            fontSize: currentSize.text,
            fontWeight: 800,
            color: color === 'white' ? 'white' : (color === 'inherit' ? 'inherit' : `${color}.main`),
            fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
        >
          Vi
          <Box 
            component="span" 
            sx={{ 
              color: color === 'white' ? 'rgba(255, 255, 255, 0.8)' : (color === 'inherit' ? 'inherit' : `${color}.dark`),
              fontWeight: 700,
            }}
          >
            Secure
          </Box>
        </Typography>
      )}
    </Box>
  );
};

export default ViSecureLogo;