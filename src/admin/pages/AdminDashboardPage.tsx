import { Box, Typography } from '@mui/material';

export default function AdminDashboardPage() {
  return (
    <Box>
      <Typography variant="h1" gutterBottom>
        Panel de control
      </Typography>

      <Typography color="text.secondary">
        Resumen general de la plataforma InsectTrack.
      </Typography>
    </Box>
  );
}