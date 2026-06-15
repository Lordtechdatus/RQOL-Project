import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1455a3',
      dark: '#0b3b75',
      light: '#dceafe',
    },
    secondary: {
      main: '#2e7d32',
      dark: '#1b5e20',
      light: '#e4f4e7',
    },
    background: {
      default: '#f5f8fc',
      paper: '#ffffff',
    },
    text: {
      primary: '#102033',
      secondary: '#607086',
    },
  },
  typography: {
    fontFamily: ['Inter', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'].join(','),
    h4: { fontWeight: 800 },
    h5: { fontWeight: 800 },
    h6: { fontWeight: 700 },
    subtitle1: { fontWeight: 700 },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #e4ebf5',
          boxShadow: '0 10px 30px rgba(16, 32, 51, 0.06)',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 800,
          color: '#102033',
          background: '#f1f6fd',
        },
      },
    },
  },
});
