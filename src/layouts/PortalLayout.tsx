import { Box } from '@mui/material';

import type { ReactNode } from 'react';
import type { PortalRole } from '../types/portal';

import Sidebar from './Sidebar';
import Header from './Header';

interface PortalLayoutProps {
  role: PortalRole;
  children: ReactNode;
}

export default function PortalLayout({
  role,
  children,
}: PortalLayoutProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      {/* Menú lateral */}
      <Sidebar role={role} />

      {/* Área principal */}
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Encabezado superior */}
        <Header role={role} />

        {/* Contenido de la página */}
        <Box
          component="main"
          sx={{
            flex: 1,
            p: 4,
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}