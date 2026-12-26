import { Box, Card, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';

import type { ReactNode } from 'react';

interface DashboardMetricCardProps {
  title: string;
  value: number;
  icon: ReactNode;
  color?: 'primary' | 'success' | 'warning' | 'error' | 'info';
}

export default function DashboardMetricCard({
  title,
  value,
  icon,
  color = 'primary',
}: DashboardMetricCardProps) {
  return (
    <Card
      sx={{
        p: 3,
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        minWidth: 0,
        height: '100%',
        boxSizing: 'border-box',
      }}
    >
      <Box
        sx={(theme) => ({
          width: 44,
          height: 44,
          borderRadius: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: alpha(theme.palette[color].main, 0.12),
          color: theme.palette[color].main,
        })}
      >
        {icon}
      </Box>

      <Typography variant="body2" color="text.secondary">
        {title}
      </Typography>

      <Typography
        variant="h2"
        component="p"
        sx={{ fontWeight: 700 }}
      >
        {value.toLocaleString('es-ES')}
      </Typography>
    </Card>
  );
}