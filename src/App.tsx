import { useState } from 'react';

import {
  Box,
  Typography,
  Button,
} from '@mui/material';

import PortalLayout from './layouts/PortalLayout';

import type { PortalRole } from './types/portal';

function App() {
  const [role, setRole] = useState<PortalRole>('admin');

  return (
    <PortalLayout role={role}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h1" gutterBottom>
            Panel de control
          </Typography>

          <Typography color="text.secondary">
            {role === 'admin'
              ? 'Resumen general de la plataforma.'
              : 'Seguimiento y validación de avistamientos.'}
          </Typography>
        </Box>

        <Button
          variant="outlined"
          onClick={() =>
            setRole(
              role === 'admin' ? 'researcher' : 'admin'
            )
          }
        >
          {role === 'admin'
            ? 'Ver investigador'
            : 'Ver administrador'}
        </Button>
      </Box>
    </PortalLayout>
  );
}

export default App;