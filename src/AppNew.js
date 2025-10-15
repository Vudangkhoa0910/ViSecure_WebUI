import React, { useState, useContext } from 'react';
import { ThemeProvider, createTheme, CssBaseline, CircularProgress, Box } from '@mui/material';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Login from './components/Login';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import NewsManagement from './components/NewsManagement';

// Create Material-UI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: [
      'Inter',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif'
    ].join(','),
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        },
      },
    },
  },
});

// Loading component
const LoadingScreen = () => (
  <Box 
    sx={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}
  >
    <CircularProgress size={60} sx={{ color: 'white' }} />
  </Box>
);

// Main App Component
const AppContent = () => {
  const { isAuthenticated, loading } = useContext(AuthContext);
  const [currentPage, setCurrentPage] = useState('dashboard');

  // Show loading screen while checking authentication
  if (loading) {
    return <LoadingScreen />;
  }

  // Show login if not authenticated
  if (!isAuthenticated) {
    return <Login />;
  }

  // Render page content based on current page
  const renderPageContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'news-list':
      case 'news':
        return <NewsManagement />;
      case 'news-create':
        return <NewsManagement />;
      case 'news-categories':
        return (
          <Box sx={{ p: 3 }}>
            <div>Categories management - Coming soon!</div>
          </Box>
        );
      case 'analytics':
        return (
          <Box sx={{ p: 3 }}>
            <div>Analytics - Coming soon!</div>
          </Box>
        );
      case 'users':
        return (
          <Box sx={{ p: 3 }}>
            <div>User management - Coming soon!</div>
          </Box>
        );
      case 'settings':
        return (
          <Box sx={{ p: 3 }}>
            <div>Settings - Coming soon!</div>
          </Box>
        );
      default:
        return <Dashboard />;
    }
  };

  // Render authenticated app with layout
  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPageContent()}
    </Layout>
  );
};

// Main App with Providers
function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;