import {
  Chip,
  Link,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from '@mui/material';

import { Link as RouterLink } from 'react-router-dom';

import {
  getSightingDetailPath,
} from '../../routes/paths';

import type {
  SightingSummary,
} from '../../types/sighting';

import {
  SIGHTING_TYPE_LABELS,
  SIGHTING_STATUS_CONFIG,
} from '../utils/sightingLabels';

import type {
  SightingSort,
  SightingSortField,
} from '../utils/sightingSorting';

interface SightingsTableProps {
  sightings: readonly SightingSummary[];

  sorting?: {
    value: SightingSort;
    onChange: (field: SightingSortField) => void;
  };

  emptyMessage?: string;
}

const columns: {
  field: SightingSortField;
  label: string;
}[] = [
  {
    field: 'id',
    label: 'Referencia',
  },
  {
    field: 'receivedAt',
    label: 'Fecha de recepción',
  },
  {
    field: 'type',
    label: 'Tipo',
  },
  {
    field: 'location',
    label: 'Ubicación',
  },
  {
    field: 'reviewStatus',
    label: 'Estado',
  },
];

const dateFormatter = new Intl.DateTimeFormat(
  'es-ES',
  {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Europe/Madrid',
  },
);

export default function SightingsTable({
  sightings,
  sorting,
  emptyMessage = 'No hay avistamientos disponibles.',
}: SightingsTableProps) {
  return (
    <TableContainer>
      <Table
        aria-label="Listado de avistamientos"
        sx={{ minWidth: 650 }}
      >
        <TableHead>
          <TableRow>
            {columns.map((column) => {
              const active =
                sorting?.value.field === column.field;

              return (
                <TableCell
                  key={column.field}
                  sortDirection={
                    sorting && active
                      ? sorting.value.direction
                      : false
                  }
                >
                  {sorting ? (
                    <TableSortLabel
                      active={active}
                      direction={
                        active
                          ? sorting.value.direction
                          : 'asc'
                      }
                      hideSortIcon={false}
                      onClick={() =>
                        sorting.onChange(column.field)
                      }
                    >
                      {column.label}
                    </TableSortLabel>
                  ) : (
                    column.label
                  )}
                </TableCell>
              );
            })}
          </TableRow>
        </TableHead>

        <TableBody>
          {sightings.map((sighting) => {
            const status =
              SIGHTING_STATUS_CONFIG[
                sighting.reviewStatus
              ];

            return (
              <TableRow key={sighting.id} hover>
              <TableCell>
                <Link
                  component={RouterLink}
                  to={getSightingDetailPath(sighting.id)}
                  underline="hover"
                  sx={{ fontWeight: 600 }}
                >
                  {sighting.id}
                </Link>
              </TableCell>

                <TableCell>
                  {dateFormatter.format(
                    new Date(sighting.receivedAt),
                  )}
                </TableCell>

                <TableCell>
                  {SIGHTING_TYPE_LABELS[sighting.type]}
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
              <TableCell
                colSpan={columns.length}
                align="center"
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}