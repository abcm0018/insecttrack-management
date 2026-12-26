import { useState } from 'react';

import type {
  SxProps,
  Theme,
} from '@mui/material/styles';

import {
  Box,
  Button,
  Card,
  Collapse,
  InputAdornment,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';

import SearchOutlinedIcon
  from '@mui/icons-material/SearchOutlined';

import FilterListOutlinedIcon
  from '@mui/icons-material/FilterListOutlined';

import {
  INITIAL_FILTERS,
  countActiveFilters,
  type SightingFilterValues,
} from '../utils/sightingFilters';

interface SightingsFiltersProps {
  resultCount: number;
  filters: SightingFilterValues;
  onFiltersChange: (
    filters: SightingFilterValues
  ) => void;
}

function emptyDateStyles(
  value: string,
): SxProps<Theme> {
  if (value) {
    return {};
  }

  return {
    '& .MuiInputBase-root': {
      position: 'relative',
    },

    '& .MuiInputBase-root:not(:focus-within) input': {
      color: 'transparent',
      WebkitTextFillColor: 'transparent',
    },

    '& .MuiInputBase-root:not(:focus-within)::before': {
      content: '"dd/mm/aaaa"',
      position: 'absolute',
      left: 14,
      top: '50%',
      transform: 'translateY(-50%)',
      color: 'text.secondary',
      pointerEvents: 'none',
    },
  };
}

export default function SightingsFilters({
  resultCount,
  filters,
  onFiltersChange,
}: SightingsFiltersProps) {
  const [expanded, setExpanded] = useState(false);

  const [draftFilters, setDraftFilters] =
    useState<SightingFilterValues>(filters);

  const activeFilters = countActiveFilters(filters);

  const invalidDateRange = Boolean(
    draftFilters.dateFrom &&
    draftFilters.dateTo &&
    draftFilters.dateFrom > draftFilters.dateTo,
  );

  function updateFilter<
    K extends keyof SightingFilterValues
  >(
    field: K,
    value: SightingFilterValues[K],
  ) {
    setDraftFilters((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  const handleToggle = () => {
    if (!expanded) {
      setDraftFilters(filters);
    }

    setExpanded((previous) => !previous);
  };

  const handleApply = () => {
    if (invalidDateRange) return;

    onFiltersChange(draftFilters);
    setExpanded(false);
  };

  const handleClear = () => {
    setDraftFilters(INITIAL_FILTERS);
    onFiltersChange(INITIAL_FILTERS);
  };

  return (
    <Box sx={{ mb: 2 }}>
      {/* Barra de herramientas */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Typography
          variant="body2"
          color="text.secondary"
        >
          {resultCount}{' '}
          {resultCount === 1
            ? 'avistamiento encontrado'
            : 'avistamientos encontrados'}
        </Typography>

        <Button
          variant="outlined"
          startIcon={<FilterListOutlinedIcon />}
          onClick={handleToggle}
          aria-expanded={expanded}
          aria-controls="advanced-sighting-filters"
        >
          Filtros
          {activeFilters > 0
            ? ` (${activeFilters})`
            : ''}
        </Button>
      </Box>

      {/* Panel de filtros */}
      <Collapse in={expanded}>
        <Card
          id="advanced-sighting-filters"
          sx={{ mt: 2, p: 4 }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, minmax(0, 1fr))',
                lg: 'repeat(4, minmax(0, 1fr))',
              },
              rowGap: 3.5,
              columnGap: 3,
            }}
          >
            <TextField
              label="Referencia o ubicación"
              placeholder="Buscar avistamiento"
              value={draftFilters.search}
              size="medium"
              onChange={(event) =>
                updateFilter(
                  'search',
                  event.target.value,
                )
              }
              sx={{ gridColumn: '1 / -1' }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchOutlinedIcon />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              select
              label="Estado de revisión"
              value={draftFilters.reviewStatus}
              size="medium"
              onChange={(event) =>
                updateFilter(
                  'reviewStatus',
                  event.target.value as
                    SightingFilterValues['reviewStatus'],
                )
              }
            >
              <MenuItem value="all">
                Pendientes y validados
              </MenuItem>

              <MenuItem value="pending_review">
                Pendiente
              </MenuItem>

              <MenuItem value="validated">
                Validado
              </MenuItem>

              <MenuItem value="marked_for_discard">
                Marcado para descarte
              </MenuItem>
            </TextField>

            <TextField
              select
              label="Tipo de avistamiento"
              value={draftFilters.type}
              size="medium"
              onChange={(event) =>
                updateFilter(
                  'type',
                  event.target.value as
                    SightingFilterValues['type'],
                )
              }
            >
              <MenuItem value="all">
                Todos
              </MenuItem>

              <MenuItem value="individual">
                Individuo
              </MenuItem>

              <MenuItem value="nest">
                Nido
              </MenuItem>
            </TextField>

            <TextField
              type="date"
              label="Fecha desde"
              value={draftFilters.dateFrom}
              size="medium"
              sx={emptyDateStyles(draftFilters.dateFrom)}
              slotProps={{
                inputLabel: { shrink: true },
              }}
              onChange={(event) =>
                updateFilter(
                  'dateFrom',
                  event.target.value,
                )
              }
            />

            <TextField
              type="date"
              label="Fecha hasta"
              value={draftFilters.dateTo}
              size="medium"
              error={invalidDateRange}
              helperText={
                invalidDateRange
                  ? 'La fecha final debe ser igual o posterior a la inicial.'
                  : undefined
              }
              sx={emptyDateStyles(draftFilters.dateTo)}
              slotProps={{
                inputLabel: { shrink: true },
              }}
              onChange={(event) =>
                updateFilter(
                  'dateTo',
                  event.target.value,
                )
              }
            />
          </Box>

          {/* Acciones */}
          <Box
            sx={{
              mt: 4,
              display: 'flex',
              justifyContent: 'flex-end',
              flexWrap: 'wrap',
              gap: 2,
            }}
          >
            <Button onClick={handleClear}>
              Limpiar filtros
            </Button>

            <Button
              variant="contained"
              onClick={handleApply}
              disabled={invalidDateRange}
            >
              Aplicar filtros
            </Button>
          </Box>
        </Card>
      </Collapse>
    </Box>
  );
}