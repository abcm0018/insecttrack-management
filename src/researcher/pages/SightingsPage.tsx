import { useState } from 'react';

import {
  Box,
  Card,
  Typography,
} from '@mui/material';

import SightingsFilters
  from '../components/SightingsFilters';

import SightingsTable
  from '../components/SightingsTable';

import useSightings
  from '../../hooks/useSightings';

import {
  filterSightings,
  countActiveFilters,
  INITIAL_FILTERS,
  type SightingFilterValues,
} from '../utils/sightingFilters';

import {
  sortSightings,
  INITIAL_SORT,
  type SightingSort,
  type SightingSortField,
} from '../utils/sightingSorting';

export default function SightingsPage() {
  const [filters, setFilters] =
    useState<SightingFilterValues>(INITIAL_FILTERS);

  const [sort, setSort] =
    useState<SightingSort>(INITIAL_SORT);

  const allSightings = useSightings();

  const sightings = sortSightings(
    filterSightings(allSightings, filters),
    sort,
  );

  const handleSortChange = (
    field: SightingSortField,
  ) => {
    setSort((previous) => ({
      field,
      direction:
        previous.field === field &&
        previous.direction === 'asc'
          ? 'desc'
          : 'asc',
    }));
  };

  return (
    <Box>
      {/* Encabezado */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h1" gutterBottom>
          Avistamientos
        </Typography>

        <Typography color="text.secondary">
          Consulta y revisión científica de los
          avistamientos recibidos.
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
        >
          Datos simulados
        </Typography>
      </Box>

      {/* Barra de herramientas */}
      <SightingsFilters
        resultCount={sightings.length}
        filters={filters}
        onFiltersChange={setFilters}
      />

      {/* Listado */}
      <Card>
        <SightingsTable
          sightings={sightings}
          sorting={{
            value: sort,
            onChange: handleSortChange,
          }}
          emptyMessage={
            countActiveFilters(filters) > 0
              ? 'No se han encontrado avistamientos con los filtros seleccionados.'
              : 'No hay avistamientos disponibles.'
          }
        />
      </Card>
    </Box>
  );
}