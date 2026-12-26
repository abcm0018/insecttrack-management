import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',

    primary: {
      main: '#2E7D32',
      light: '#E5EFE6',
      dark: '#1B5E20',
      contrastText: '#FFFFFF',
    },

    secondary: {
      main: '#607D62',
    },

    background: {
      default: '#F5F7F5',
      paper: '#FFFFFF',
    },

    text: {
      primary: '#1B1B1B',
      secondary: '#666666',
    },

    divider: '#E0E7E1',

    success: {
      main: '#2E7D32',
    },

    warning: {
      main: '#E59425',
      contrastText: '#1B1B1B',
    },

    error: {
      main: '#D32F2F',
    },

    info: {
      main: '#2476B9',
    },
  },

  typography: {
    fontFamily: '"Inter", Arial, sans-serif',

    h1: {
      fontSize: '2rem',
      fontWeight: 700,
    },

    h2: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },

    h3: {
      fontSize: '1.25rem',
      fontWeight: 600,
    },

    h4: {
      fontSize: '1.125rem',
      fontWeight: 600,
    },

    body1: {
      fontSize: '0.95rem',
    },

    body2: {
      fontSize: '0.875rem',
    },

    button: {
      fontWeight: 600,
      textTransform: 'none',
    },
  },

  shape: {
    borderRadius: 10,
  },

  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },

      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 20px',
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #E0E7E1',
          borderRadius: 12,
          boxShadow: 'none',
        },
      },
    },

    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
    },

    MuiTextField: {
      defaultProps: {
        size: 'small',
        variant: 'outlined',
      },
    },

    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 600,
          backgroundColor: '#F5F7F5',
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },

    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
        },
      },
    },
  },
});

export default theme;