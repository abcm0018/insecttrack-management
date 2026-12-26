import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';

import { Link as RouterLink, useLocation } from 'react-router-dom';

import logoInsectTrack from '../assets/images/avispa-white.png';

import { PORTAL_NAVIGATION } from '../config/navigation';
import { PORTAL_PATHS } from '../routes/paths';

import type { PortalRole } from '../types/portal';

interface SidebarProps {
  role: PortalRole;
}

export default function Sidebar({ role }: SidebarProps) {
  const { pathname } = useLocation();

  const menuItems = PORTAL_NAVIGATION[role];
  const dashboardPath = PORTAL_PATHS[role].dashboard;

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
          <Box
            component="img"
            src={logoInsectTrack}
            alt=""
            sx={{
              width: 26,
              height: 26,
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </Box>

        <Typography variant="h3" color="primary.main">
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
          {role === 'admin' ? 'Administración' : 'Investigación'}
        </Typography>
      </Box>

      {/* Menú de navegación */}
      <List sx={{ px: 2 }}>
        {menuItems.map(({ label, path, icon: Icon }) => (
          <ListItemButton
            key={path}
            component={RouterLink}
            to={path}
            selected={
              pathname === path ||
              (path !== dashboardPath &&
                pathname.startsWith(`${path}/`))
            }
            aria-current={pathname === path ? 'page' : undefined}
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
              <Icon />
            </ListItemIcon>

            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}