import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';

import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';

import type { PortalRole } from '../types/portal';

interface SidebarProps {
  role: PortalRole;
}

export default function Sidebar({ role }: SidebarProps) {
  return (
    <Box
      component="aside"
      sx={{
        width: 260,
        flexShrink: 0,
        minHeight: '100vh',
        bgcolor: 'background.paper',
        borderRight: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Identidad de InsectTrack */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          p: 3,
        }}
      >
        <Box
          sx={{
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 42,
            height: 42,
          }}
        >
          <BugReportOutlinedIcon />
        </Box>

        <Typography
          variant="h3"
          color="primary.main"
        >
          InsectTrack
        </Typography>
      </Box>

      <Divider />

      {/* Perfil */}
      <Box sx={{ px: 3, pt: 3, pb: 1 }}>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ fontWeight: 600 }}
        >
          {role === 'admin'
            ? 'Administración'
            : 'Investigación'}
        </Typography>
      </Box>

      {/* Menú de navegación */}
      <List sx={{ px: 2 }}>
        <ListItemButton
          selected
          sx={{
            borderRadius: 2,
            color: 'primary.main',
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 40,
              color: 'primary.main',
            }}
          >
            <DashboardOutlinedIcon />
          </ListItemIcon>

          <ListItemText primary="Panel de control" />
        </ListItemButton>
      </List>
    </Box>
  );
}