import {
  Box,
  Typography,
} from '@mui/material';

import ListAltOutlinedIcon
  from '@mui/icons-material/ListAltOutlined';

import ScheduleOutlinedIcon
  from '@mui/icons-material/ScheduleOutlined';

import CheckCircleOutlinedIcon
  from '@mui/icons-material/CheckCircleOutlined';

import ArchiveOutlinedIcon
  from '@mui/icons-material/ArchiveOutlined';

import DashboardMetricCard
  from '../../components/DashboardMetricCard';

import RecentSightingsTable
  from '../components/RecentSightingsTable';

import useSightings
  from '../../hooks/useSightings';

import {
  sortSightings,
  INITIAL_SORT,
} from '../utils/sightingSorting';

export default function ResearcherDashboardPage() {
  const sightings = useSightings();

  const metrics = {
    total: sightings.length,

    pendingReview: sightings.filter(
      (item) => item.reviewStatus === 'pending_review',
    ).length,

    validated: sightings.filter(
      (item) => item.reviewStatus === 'validated',
    ).length,

    discarded: sightings.filter(
      (item) => item.reviewStatus === 'marked_for_discard',
    ).length,
  };

  const recentSightings = sortSightings(
    sightings.filter(
      (item) =>
        item.reviewStatus !== 'marked_for_discard',
    ),
    INITIAL_SORT,
  ).slice(0, 5);

  return (
    <Box>
      {/* Encabezado */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h1" gutterBottom>
          Panel de control
        </Typography>

        <Typography color="text.secondary">
          Seguimiento, consulta y validación científica
          de avistamientos.
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
        >
          Datos simulados
        </Typography>
      </Box>

      {/* Indicadores */}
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
        <DashboardMetricCard
          title="Avistamientos recibidos"
          value={metrics.total}
          icon={<ListAltOutlinedIcon />}
          color="primary"
        />

        <DashboardMetricCard
          title="Pendientes de revisión"
          value={metrics.pendingReview}
          icon={<ScheduleOutlinedIcon />}
          color="warning"
        />

        <DashboardMetricCard
          title="Validados"
          value={metrics.validated}
          icon={<CheckCircleOutlinedIcon />}
          color="success"
        />

        <DashboardMetricCard
          title="Marcados para descarte"
          value={metrics.discarded}
          icon={<ArchiveOutlinedIcon />}
          color="error"
        />
      </Box>

      {/* Últimos avistamientos */}
      <Box sx={{ mt: 4 }}>
        <RecentSightingsTable
          sightings={recentSightings}
        />
      </Box>
    </Box>
  );
}