import { useState } from 'react';

import { Box, Card, Typography } from '@mui/material';


import SightingsFilters
  from '../components/SightingsFilters';

import { mockSightings }
  from '../../mocks/sightings.mock';

import {
  filterSightings,
  INITIAL_FILTERS,
  type SightingFilterValues,
} from '../utils/sightingFilters';
import SightingsTable from '../components/SightingsTable';

export default function SightingsPage() {
  const [search, setSearch] = useState('');

  const [filters, setFilters] =
    useState<SightingFilterValues>(INITIAL_FILTERS);

  const sightings = filterSightings(
    mockSightings,
    search,
    filters
  );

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

      {/* Buscador y filtros */}
      <SightingsFilters
        search={search}
        filters={filters}
        onSearchChange={setSearch}
        onFiltersChange={setFilters}
      />

      {/* Número de resultados */}
      <Box sx={{ mt: 3, mb: 2 }}>
        <Typography
          variant="body2"
          color="text.secondary"
        >
          {sightings.length}{' '}
          {sightings.length === 1
            ? 'avistamiento encontrado'
            : 'avistamientos encontrados'}
        </Typography>
      </Box>

      {/* Listado */}
      <Card>
        <SightingsTable sightings={sightings} />
      </Card>
    </Box>
  );
}