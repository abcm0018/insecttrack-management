import { useState } from 'react';

import {
  Box,
  Button,
  Card,
  Collapse,
  InputAdornment,
  MenuItem,
  TextField,
} from '@mui/material';

import SearchOutlinedIcon
  from '@mui/icons-material/SearchOutlined';

import FilterListOutlinedIcon
  from '@mui/icons-material/FilterListOutlined';

import {
  INITIAL_FILTERS,
  type SightingFilterValues,
} from '../utils/sightingFilters';

interface SightingsFiltersProps {
  search: string;
  filters: SightingFilterValues;
  onSearchChange: (value: string) => void;
  onFiltersChange: (filters: SightingFilterValues) => void;
}

export default function SightingsFilters({
  search,
  filters,
  onSearchChange,
  onFiltersChange,
}: SightingsFiltersProps) {
  const [expanded, setExpanded] = useState(false);

  const [draftFilters, setDraftFilters] =
    useState<SightingFilterValues>(filters);

  const activeFilters =
    Number(filters.type !== 'all') +
    Number(filters.reviewStatus !== 'all') +
    Number(Boolean(filters.dateFrom)) +
    Number(Boolean(filters.dateTo));

  const invalidDateRange = Boolean(
    draftFilters.dateFrom &&
    draftFilters.dateTo &&
    draftFilters.dateFrom > draftFilters.dateTo
  );

  const handleToggle = () => {
    if (!expanded) {
      setDraftFilters(filters);
    }

    setExpanded(!expanded);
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
    <Card sx={{ p: 3 }}>
      {/* Buscador y botón de filtros */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          flexWrap: 'wrap',
        }}
      >
        <TextField
          placeholder="Buscar por referencia o ubicación..."
          value={search}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          sx={{ flex: 1, minWidth: 200 }}
          slotProps={{
            htmlInput: {
              'aria-label': 'Buscar avistamientos',
            },
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchOutlinedIcon />
                </InputAdornment>
              ),
            },
          }}
        />

        <Button
          variant="outlined"
          startIcon={<FilterListOutlinedIcon />}
          onClick={handleToggle}
          aria-expanded={expanded}
          aria-controls="advanced-sighting-filters"
        >
          Filtros
          {activeFilters > 0 ? ` (${activeFilters})` : ''}
        </Button>
      </Box>

      {/* Filtros avanzados */}
      <Collapse in={expanded}>
        <Box
          id="advanced-sighting-filters"
          sx={{ mt: 3 }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, minmax(0, 1fr))',
                lg: 'repeat(4, minmax(0, 1fr))',
              },
              gap: 2,
            }}
          >
            <TextField
              select
              label="Estado de revisión"
              value={draftFilters.reviewStatus}
              onChange={(event) =>
                setDraftFilters((previous) => ({
                  ...previous,
                  reviewStatus:
                    event.target.value as
                      SightingFilterValues['reviewStatus'],
                }))
              }
            >
              <MenuItem value="all">Todos</MenuItem>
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
              onChange={(event) =>
                setDraftFilters((previous) => ({
                  ...previous,
                  type:
                    event.target.value as
                      SightingFilterValues['type'],
                }))
              }
            >
              <MenuItem value="all">Todos</MenuItem>
              <MenuItem value="individual">
                Individuo
              </MenuItem>
              <MenuItem value="nest">Nido</MenuItem>
            </TextField>

            <TextField
              type="date"
              label="Fecha desde"
              value={draftFilters.dateFrom}
              slotProps={{
                inputLabel: { shrink: true },
              }}
              onChange={(event) =>
                setDraftFilters((previous) => ({
                  ...previous,
                  dateFrom: event.target.value,
                }))
              }
            />

            <TextField
              type="date"
              label="Fecha hasta"
              value={draftFilters.dateTo}
              error={invalidDateRange}
              helperText={
                invalidDateRange
                  ? 'La fecha final debe ser igual o posterior a la inicial.'
                  : undefined
              }
              slotProps={{
                inputLabel: { shrink: true },
              }}
              onChange={(event) =>
                setDraftFilters((previous) => ({
                  ...previous,
                  dateTo: event.target.value,
                }))
              }
            />
          </Box>

          {/* Acciones */}
          <Box
            sx={{
              mt: 3,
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
        </Box>
      </Collapse>
    </Card>
  );
}