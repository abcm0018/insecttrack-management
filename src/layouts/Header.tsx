import {
  Avatar,
  Box,
  Button,
  Typography,
} from '@mui/material';

import { Link as RouterLink } from 'react-router-dom';
import { PORTAL_PATHS } from '../routes/paths';

import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';

import type { PortalRole } from '../types/portal';

interface HeaderProps {
  role: PortalRole;
}

export default function Header({ role }: HeaderProps) {
  return (
    <Box
      component="header"
      sx={{
        minHeight: 76,
        px: 4,
        py: 2,
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {/* Área actual */}
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ fontWeight: 500 }}
      >
        {role === 'admin'
          ? 'Área de administración'
          : 'Área de investigación'}
      </Typography>

      {/* Información del perfil */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
        }}
      >
        <Button
            component={RouterLink}
            to={
              role === 'admin'
                ? PORTAL_PATHS.researcher.dashboard
                : PORTAL_PATHS.admin.dashboard
            }
            variant="outlined"
            size="small"
          >
            {role === 'admin'
              ? 'Ver investigador'
              : 'Ver administrador'}
        </Button>
        <Avatar
          sx={{
            bgcolor: 'primary.light',
            color: 'primary.main',
            width: 42,
            height: 42,
          }}
        >
          <PersonOutlineOutlinedIcon />
        </Avatar>

        <Box>
          <Typography
            variant="body2"
            sx={{ fontWeight: 600 }}
          >
            {role === 'admin'
              ? 'Administrador'
              : 'Investigador'}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}