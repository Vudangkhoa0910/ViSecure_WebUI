import { createTheme } from '@mui/material/styles';

// ViSecure Professional Design System - Refined Color Palette
const viSecureColors = {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',     // Main Primary - Sky Blue
    600: '#0284c7',
    700: '#0369a1',     // Dark Primary
    800: '#075985',
    900: '#0c4a6e',
    main: '#0ea5e9',
    light: '#38bdf8',
    dark: '#0369a1',
    contrastText: '#ffffff',
  },
  secondary: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',     // Main Secondary - Slate
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    main: '#475569',
    light: '#64748b',
    dark: '#334155',
    contrastText: '#ffffff',
  },
  accent: {
    main: '#8b5cf6',     // Purple accent
    light: '#a78bfa',
    dark: '#7c3aed',
    contrastText: '#ffffff',
  },
  success: {
    main: '#10b981',     // Emerald
    light: '#34d399',
    dark: '#059669',
    contrastText: '#ffffff',
  },
  warning: {
    main: '#f59e0b',     // Amber
    light: '#fbbf24',
    dark: '#d97706',
    contrastText: '#ffffff',
  },
  error: {
    main: '#ef4444',     // Red
    light: '#f87171',
    dark: '#dc2626',
    contrastText: '#ffffff',
  },
  info: {
    main: '#3b82f6',     // Blue
    light: '#60a5fa',
    dark: '#2563eb',
    contrastText: '#ffffff',
  },
  background: {
    default: '#f8fafc',   // Slate 50
    paper: '#ffffff',
    dark: '#0f172a',      // Slate 900
    darkPaper: '#1e293b', // Slate 800
    subtle: '#f1f5f9',    // Slate 100
  },
  text: {
    primary: '#0f172a',   // Slate 900
    secondary: '#64748b', // Slate 500
    disabled: '#94a3b8',  // Slate 400
    white: '#ffffff',
  },
  divider: '#e2e8f0',     // Slate 200
  border: {
    light: '#e2e8f0',     // Slate 200
    main: '#cbd5e1',      // Slate 300
    dark: '#94a3b8',      // Slate 400
  },
};

const theme = createTheme({
  palette: {
    mode: 'light',
    ...viSecureColors,
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", sans-serif',
    // Display - For hero sections
    h1: {
      fontWeight: 800,
      fontSize: '3.75rem',      // 60px
      lineHeight: 1.1,
      letterSpacing: '-0.025em',
      color: viSecureColors.text.primary,
    },
    // Page title
    h2: {
      fontWeight: 700,
      fontSize: '3rem',         // 48px
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
      color: viSecureColors.text.primary,
    },
    // Section title
    h3: {
      fontWeight: 700,
      fontSize: '2.25rem',      // 36px
      lineHeight: 1.25,
      letterSpacing: '-0.015em',
      color: viSecureColors.text.primary,
    },
    // Card title
    h4: {
      fontWeight: 600,
      fontSize: '1.875rem',     // 30px
      lineHeight: 1.3,
      letterSpacing: '-0.01em',
      color: viSecureColors.text.primary,
    },
    // Subsection title
    h5: {
      fontWeight: 600,
      fontSize: '1.5rem',       // 24px
      lineHeight: 1.4,
      color: viSecureColors.text.primary,
    },
    // Small heading
    h6: {
      fontWeight: 600,
      fontSize: '1.25rem',      // 20px
      lineHeight: 1.5,
      color: viSecureColors.text.primary,
    },
    // Body text - large
    body1: {
      fontSize: '1rem',         // 16px
      lineHeight: 1.75,
      color: viSecureColors.text.primary,
      fontWeight: 400,
    },
    // Body text - small
    body2: {
      fontSize: '0.875rem',     // 14px
      lineHeight: 1.65,
      color: viSecureColors.text.secondary,
      fontWeight: 400,
    },
    // Captions
    caption: {
      fontSize: '0.75rem',      // 12px
      lineHeight: 1.5,
      color: viSecureColors.text.secondary,
      fontWeight: 400,
    },
    // Overline labels
    overline: {
      fontSize: '0.75rem',      // 12px
      lineHeight: 2,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      fontWeight: 600,
      color: viSecureColors.text.secondary,
    },
    // Button text
    button: {
      textTransform: 'none',
      fontWeight: 600,
      fontSize: '0.875rem',     // 14px
      letterSpacing: '0.01em',
    },
    // Subtitle
    subtitle1: {
      fontSize: '1rem',         // 16px
      lineHeight: 1.75,
      fontWeight: 500,
      color: viSecureColors.text.primary,
    },
    subtitle2: {
      fontSize: '0.875rem',     // 14px
      lineHeight: 1.65,
      fontWeight: 500,
      color: viSecureColors.text.secondary,
    },
  },
  shape: {
    borderRadius: 12,
  },
  spacing: 8, // Base spacing unit (8px)
  // Custom spacing values for consistency
  // Usage: theme.spacing(1) = 8px, theme.spacing(2) = 16px, etc.
  shadows: [
    'none',
    '0 1px 2px 0 rgba(0, 0, 0, 0.05)',                                    // 1
    '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',  // 2
    '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)', // 3
    '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)', // 4
    '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)', // 5
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 6
    '0 1px 2px 0 rgba(0, 0, 0, 0.05)',                                    // 7 (duplicate of 1)
    '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)', // 8
    '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)', // 9
    '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)', // 10
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 11
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 12
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 13
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 14
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 15
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 16
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 17
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 18
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 19
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 20
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 21
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 22
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 23
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',                              // 24
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.875rem',
          padding: '10px 20px',
          boxShadow: 'none',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: 'none',
          },
        },
        sizeLarge: {
          padding: '12px 28px',
          fontSize: '1rem',
          borderRadius: 12,
        },
        sizeSmall: {
          padding: '6px 16px',
          fontSize: '0.8125rem',
          borderRadius: 8,
        },
        contained: {
          backgroundColor: viSecureColors.primary.main,
          color: viSecureColors.primary.contrastText,
          '&:hover': {
            backgroundColor: viSecureColors.primary.dark,
            transform: 'translateY(-2px)',
            boxShadow: '0 10px 25px -5px rgba(14, 165, 233, 0.25)',
          },
          '&:active': {
            transform: 'translateY(-1px)',
            boxShadow: '0 5px 15px -3px rgba(14, 165, 233, 0.25)',
          },
        },
        containedSecondary: {
          backgroundColor: viSecureColors.secondary.main,
          '&:hover': {
            backgroundColor: viSecureColors.secondary.dark,
            boxShadow: '0 10px 25px -5px rgba(71, 85, 105, 0.25)',
          },
        },
        outlined: {
          borderColor: viSecureColors.border.main,
          borderWidth: '1.5px',
          color: viSecureColors.text.primary,
          '&:hover': {
            backgroundColor: viSecureColors.background.subtle,
            borderColor: viSecureColors.primary.main,
            borderWidth: '1.5px',
            color: viSecureColors.primary.main,
          },
        },
        text: {
          color: viSecureColors.text.primary,
          '&:hover': {
            backgroundColor: viSecureColors.background.subtle,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
          border: `1px solid ${viSecureColors.border.light}`,
          backgroundColor: viSecureColors.background.paper,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
            transform: 'translateY(-4px)',
            borderColor: viSecureColors.primary.light,
          },
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '24px',
          '&:last-child': {
            paddingBottom: '24px',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: viSecureColors.background.paper,
        },
        outlined: {
          border: `1px solid ${viSecureColors.border.light}`,
        },
        elevation0: {
          boxShadow: 'none',
        },
        elevation1: {
          boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        },
        elevation2: {
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
        },
        elevation4: {
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
        },
        elevation8: {
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: viSecureColors.background.paper,
          color: viSecureColors.text.primary,
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
          borderBottom: `1px solid ${viSecureColors.border.light}`,
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: '64px !important',
          '@media (min-width: 600px)': {
            minHeight: '72px !important',
          },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: viSecureColors.background.paper,
          borderRight: `1px solid ${viSecureColors.border.light}`,
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
          fontSize: '0.8125rem',
          height: '28px',
        },
        colorPrimary: {
          backgroundColor: viSecureColors.primary[100],
          color: viSecureColors.primary[700],
          '&:hover': {
            backgroundColor: viSecureColors.primary[200],
          },
        },
        colorSecondary: {
          backgroundColor: viSecureColors.secondary[100],
          color: viSecureColors.secondary[700],
          '&:hover': {
            backgroundColor: viSecureColors.secondary[200],
          },
        },
        outlined: {
          borderWidth: '1.5px',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            backgroundColor: viSecureColors.background.paper,
            transition: 'all 0.2s ease-in-out',
            '& fieldset': {
              borderColor: viSecureColors.border.light,
              borderWidth: '1.5px',
            },
            '&:hover fieldset': {
              borderColor: viSecureColors.border.main,
            },
            '&.Mui-focused fieldset': {
              borderColor: viSecureColors.primary.main,
              borderWidth: '2px',
            },
            '&.Mui-error fieldset': {
              borderColor: viSecureColors.error.main,
            },
          },
          '& .MuiInputLabel-root': {
            color: viSecureColors.text.secondary,
            fontWeight: 500,
            '&.Mui-focused': {
              color: viSecureColors.primary.main,
            },
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 10,
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          marginBottom: '8px',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: viSecureColors.background.subtle,
          '& .MuiTableCell-head': {
            fontWeight: 600,
            color: viSecureColors.text.primary,
            fontSize: '0.875rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            padding: '16px',
            borderBottom: `2px solid ${viSecureColors.border.light}`,
          },
        },
      },
    },
    MuiTableBody: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-body': {
            padding: '16px',
            fontSize: '0.875rem',
            color: viSecureColors.text.primary,
          },
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: viSecureColors.background.subtle,
          },
          '&:last-child td': {
            borderBottom: 0,
          },
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          margin: '4px 12px',
          padding: '10px 16px',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '&.Mui-selected': {
            backgroundColor: viSecureColors.primary.main,
            color: viSecureColors.primary.contrastText,
            fontWeight: 600,
            '&:hover': {
              backgroundColor: viSecureColors.primary.dark,
            },
          },
          '&:hover': {
            backgroundColor: viSecureColors.background.subtle,
            transform: 'translateX(4px)',
          },
        },
      },
    },
    MuiListItemText: {
      styleOverrides: {
        primary: {
          fontWeight: 500,
          fontSize: '0.875rem',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: viSecureColors.border.light,
        },
      },
    },
  },
});

export default theme;