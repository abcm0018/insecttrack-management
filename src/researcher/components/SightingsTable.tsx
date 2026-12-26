import {
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

import type {
  SightingSummary,
  SightingType,
  SightingReviewStatus,
} from '../../types/sighting';

interface SightingsTableProps {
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

export default function SightingsTable({
  sightings,
}: SightingsTableProps) {
  return (
    <TableContainer>
      <Table
        aria-label="Listado de avistamientos"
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
  );
}