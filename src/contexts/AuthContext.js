import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { authService } from '../services/authService';
import toast from 'react-hot-toast';

// Demo mode configuration
const DEMO_MODE = false; // Set to true for testing without backend
const DEMO_USERS = {
  admin: {
    _id: 'demo-admin-1',
    username: 'admin',
    email: 'admin@visecure.com',
    fullName: 'Administrator ViSecure',
    role: 'admin',
    status: 'active',
    createdAt: new Date('2024-01-01'),
    avatar: null,
  },
  editor: {
    _id: 'demo-editor-1', 
    username: 'editor',
    email: 'editor@visecure.com',
    fullName: 'Biên tập viên ViSecure',
    role: 'editor',
    status: 'active',
    createdAt: new Date('2024-02-01'),
    avatar: null,
  },
  author: {
    _id: 'demo-author-1',
    username: 'author', 
    email: 'author@visecure.com',
    fullName: 'Tác giả ViSecure',
    role: 'author',
    status: 'active',
    createdAt: new Date('2024-03-01'),
    avatar: null,
  },
};

const AuthContext = createContext();

// Action types
const AUTH_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGOUT: 'LOGOUT',
  UPDATE_USER: 'UPDATE_USER',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

// Initial state
const initialState = {
  user: null,
  loading: true,
  error: null,
  isAuthenticated: false,
};

// Reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };
    
    case AUTH_ACTIONS.LOGIN_SUCCESS:
      return {
        ...state,
        user: action.payload,
        loading: false,
        error: null,
        isAuthenticated: true,
      };
    
    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        user: null,
        loading: false,
        error: null,
        isAuthenticated: false,
      };
    
    case AUTH_ACTIONS.UPDATE_USER:
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      };
    
    case AUTH_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    
    case AUTH_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };
    
    default:
      return state;
  }
};

// AuthProvider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check if user is logged in on app start
  useEffect(() => {
    const initAuth = async () => {
      try {
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
        
        const token = localStorage.getItem('token');
        if (!token) {
          dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
          return;
        }

        if (DEMO_MODE) {
          // Demo mode - check if token exists and find user
          if (token.startsWith('demo-token-')) {
            const username = token.split('-')[2];
            const user = DEMO_USERS[username];
            if (user) {
              dispatch({ 
                type: AUTH_ACTIONS.LOGIN_SUCCESS, 
                payload: user 
              });
              return;
            }
          }
          // Invalid demo token
          localStorage.removeItem('token');
          dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
        } else {
          // Real API - verify token and get user info
          const user = await authService.getCurrentUser();
          dispatch({ 
            type: AUTH_ACTIONS.LOGIN_SUCCESS, 
            payload: user 
          });
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        localStorage.removeItem('token');
        dispatch({ type: AUTH_ACTIONS.LOGOUT });
      }
    };

    initAuth();
  }, []);

  // Login function
  const login = async (credentials) => {
    try {
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
      dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
      
      if (DEMO_MODE) {
        // Demo mode login
        const { identifier, password } = credentials;
        
        // Find user by username or email
        const user = Object.values(DEMO_USERS).find(u => 
          u.username === identifier || u.email === identifier
        );
        
        if (!user || password !== '123456') {
          throw new Error('Invalid credentials');
        }
        
        // Mock token
        const mockToken = `demo-token-${user.username}-${Date.now()}`;
        localStorage.setItem('token', mockToken);
        
        dispatch({ 
          type: AUTH_ACTIONS.LOGIN_SUCCESS, 
          payload: user 
        });

        toast.success('Đăng nhập thành công! (Demo Mode)');
        return { user, token: mockToken };
      } else {
        // Real API login
        const response = await authService.login(credentials);
        
        // Store token
        localStorage.setItem('token', response.token);
        
        // Update state
        dispatch({ 
          type: AUTH_ACTIONS.LOGIN_SUCCESS, 
          payload: response.user 
        });

        toast.success('Đăng nhập thành công!');
        return response;
      }
    } catch (error) {
      const errorMessage = DEMO_MODE 
        ? 'Thông tin đăng nhập không đúng. Demo: admin/editor/author với mật khẩu 123456'
        : error.response?.data?.message || 'Đăng nhập thất bại';
      
      dispatch({ 
        type: AUTH_ACTIONS.SET_ERROR, 
        payload: errorMessage 
      });
      toast.error(errorMessage);
      throw error;
    }
  };  // Logout function
  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear token and state regardless of API call result
      localStorage.removeItem('token');
      dispatch({ type: AUTH_ACTIONS.LOGOUT });
      toast.success('Đã đăng xuất');
    }
  };

  // Update profile function
  const updateProfile = async (profileData) => {
    try {
      const updatedUser = await authService.updateProfile(profileData);
      dispatch({ 
        type: AUTH_ACTIONS.UPDATE_USER, 
        payload: updatedUser 
      });
      toast.success('Cập nhật thông tin thành công!');
      return updatedUser;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Cập nhật thất bại';
      toast.error(errorMessage);
      throw error;
    }
  };

  // Change password function
  const changePassword = async (passwordData) => {
    try {
      await authService.changePassword(passwordData);
      toast.success('Đổi mật khẩu thành công!');
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Đổi mật khẩu thất bại';
      toast.error(errorMessage);
      throw error;
    }
  };

  // Clear error function
  const clearError = () => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
  };

  // Check if user has permission
  const hasPermission = (permission) => {
    if (!state.user) return false;
    return state.user.permissions?.includes(permission) || false;
  };

  // Check if user has role
  const hasRole = (role) => {
    if (!state.user) return false;
    return state.user.role === role;
  };

  // Check if user can perform action
  const canPerform = (action) => {
    const { user } = state;
    if (!user) return false;

    switch (action) {
      case 'create_news':
        return hasPermission('create_news');
      case 'edit_news':
        return hasPermission('edit_news');
      case 'delete_news':
        return hasPermission('delete_news');
      case 'publish_news':
        return hasPermission('publish_news');
      case 'manage_users':
        return hasPermission('manage_users');
      case 'view_analytics':
        return hasPermission('view_analytics');
      default:
        return false;
    }
  };

  const value = {
    // State
    user: state.user,
    loading: state.loading,
    error: state.error,
    isAuthenticated: state.isAuthenticated,
    
    // Actions
    login,
    logout,
    updateProfile,
    changePassword,
    clearError,
    
    // Permissions
    hasPermission,
    hasRole,
    canPerform,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;