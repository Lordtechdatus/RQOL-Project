import MenuIcon from '@mui/icons-material/Menu';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import { AppBar, Box, IconButton, Stack, Toolbar, Typography, useTheme } from '@mui/material';

export default function Header({ onMenuClick }) {
  const theme = useTheme();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'background.paper',
        borderBottom: '1px solid #e4ebf5',
        color: 'text.primary',
      }}
    >
      <Toolbar sx={{ minHeight: 72 }}>
        <IconButton onClick={onMenuClick} sx={{ display: { md: 'none' }, mr: 1 }}>
          <MenuIcon />
        </IconButton>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" sx={{ color: theme.palette.primary.dark }}>
            Madhya Pradesh Rural Quality of Life & Government Scheme Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Rural development intelligence, quality-of-life indicators, and scheme alignment
          </Typography>
        </Box>
        <Stack direction="row" alignItems="center" spacing={1}>
          <IconButton>
            <NotificationsNoneIcon />
          </IconButton>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
