import {
  Box,
  Button,
  Card,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

import ArrowForwardOutlinedIcon
  from '@mui/icons-material/ArrowForwardOutlined';

import { Link as RouterLink } from 'react-router-dom';

import { PORTAL_PATHS } from '../../routes/paths';

import type {
  SightingSummary,
  SightingType,
  SightingReviewStatus,
} from '../../types/sighting';

interface RecentSightingsTableProps {
  sightings: readonly SightingSummary[];
}

const typeLabels: Record<SightingType, string> = {
  individual: 'Individuo',
  nest: 'Nido',
};

const reviewStatusConfig: Record<
  SightingReviewStatus,
  {
    label: string;
    color: 'warning' | 'success' | 'error';
  }
> = {
  pending_review: {
    label: 'Pendiente',
    color: 'warning',
  },
  validated: {
    label: 'Validado',
    color: 'success',
  },
  marked_for_discard: {
    label: 'Marcado para descarte',
    color: 'error',
  },
};

const dateFormatter = new Intl.DateTimeFormat('es-ES', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'Europe/Madrid',
});

export default function RecentSightingsTable({
  sightings,
}: RecentSightingsTableProps) {
  return (
    <Card>
      {/* Encabezado de la tabla */}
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

      {/* Tabla de avistamientos */}
      <TableContainer>
        <Table
          aria-label="Últimos avistamientos"
          sx={{ minWidth: 650 }}
        >
          <TableHead>
            <TableRow>
              <TableCell>Referencia</TableCell>
              <TableCell>Fecha de recepción</TableCell>
              <TableCell>Tipo</TableCell>
              <TableCell>Ubicación</TableCell>
              <TableCell>Estado</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {sightings.map((sighting) => {
              const status =
                reviewStatusConfig[sighting.reviewStatus];

              return (
                <TableRow key={sighting.id} hover>
                  <TableCell>
                    {sighting.id}
                  </TableCell>

                  <TableCell>
                    {dateFormatter.format(
                      new Date(sighting.receivedAt)
                    )}
                  </TableCell>

                  <TableCell>
                    {typeLabels[sighting.type]}
                  </TableCell>

                  <TableCell>
                    {sighting.location}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={status.label}
                      color={status.color}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                </TableRow>
              );
            })}

            {sightings.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No hay avistamientos disponibles.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Card>
  );
}