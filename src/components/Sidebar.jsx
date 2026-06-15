import AssessmentIcon from '@mui/icons-material/Assessment';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ExploreIcon from '@mui/icons-material/Explore';
import InsightsIcon from '@mui/icons-material/Insights';
import LeaderboardIcon from '@mui/icons-material/Leaderboard';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import MapIcon from '@mui/icons-material/Map';
import RecommendIcon from '@mui/icons-material/Recommend';
import { Box, Divider, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import { NavLink } from 'react-router-dom';

export const drawerWidth = 286;

const navigation = [
  { label: 'Dashboard Home', path: '/', icon: <DashboardIcon /> },
  { label: 'Smart City Profile', path: '/district-profile', icon: <MapIcon /> },
  { label: 'Smart Cities Mission', path: '/smart-cities', icon: <LocationCityIcon /> },
  { label: 'India Scheme Explorer', path: '/schemes', icon: <AssessmentIcon /> },
  { label: 'Indicator Explorer', path: '/indicators', icon: <ExploreIcon /> },
  { label: 'Ranking', path: '/rankings', icon: <LeaderboardIcon /> },
  { label: 'Policy and Recommendation', path: '/recommendations', icon: <RecommendIcon /> },
];

function DrawerContent() {
  return (
    <Box sx={{ height: '100%', bgcolor: '#0b3b75', color: 'white' }}>
      <Box sx={{ p: 3 }}>
        <Box
          sx={{
            width: 50,
            height: 50,
            borderRadius: 3,
            bgcolor: '#2e7d32',
            display: 'grid',
            placeItems: 'center',
            mb: 2,
          }}
        >
          <InsightsIcon />
        </Box>
        <Typography variant="h6">MP Rural QoL</Typography>
        <Typography variant="body2" sx={{ color: '#cbdcf3' }}>
          Government scheme analytics
        </Typography>
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.14)' }} />
      <List sx={{ px: 2, py: 2 }}>
        {navigation.map((item) => (
          <ListItemButton
            key={item.path}
            component={NavLink}
            to={item.path}
            sx={{
              mb: 0.75,
              borderRadius: 3,
              color: '#dbe8f7',
              '&.active': {
                bgcolor: 'rgba(255,255,255,0.16)',
                color: 'white',
              },
              '&:hover': {
                bgcolor: 'rgba(255,255,255,0.10)',
              },
            }}
          >
            <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 700, fontSize: 14 }} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}

export default function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { width: drawerWidth, border: 0 },
        }}
      >
        <DrawerContent />
      </Drawer>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: drawerWidth, border: 0 },
        }}
        open
      >
        <DrawerContent />
      </Drawer>
    </>
  );
}
