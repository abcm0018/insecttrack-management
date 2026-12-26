import {
  Box,
  Button,
  Card,
  Typography,
} from '@mui/material';

import ArrowForwardOutlinedIcon
  from '@mui/icons-material/ArrowForwardOutlined';

import { Link as RouterLink } from 'react-router-dom';

import { PORTAL_PATHS } from '../../routes/paths';

import type { SightingSummary } from '../../types/sighting';
import SightingsTable from './SightingsTable';

interface RecentSightingsTableProps {
  sightings: readonly SightingSummary[];
}

export default function RecentSightingsTable({
  sightings,
}: RecentSightingsTableProps) {
  return (
    <Card>
      <Box
        sx={{
          p: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Typography variant="h2">
          Últimos avistamientos
        </Typography>

        <Button
          component={RouterLink}
          to={PORTAL_PATHS.researcher.sightings}
          endIcon={<ArrowForwardOutlinedIcon />}
        >
          Ver todos
        </Button>
      </Box>

      <SightingsTable sightings={sightings} />
    </Card>
  );
}