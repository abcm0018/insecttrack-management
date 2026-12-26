import DashboardOutlinedIcon
  from '@mui/icons-material/DashboardOutlined';

import GroupOutlinedIcon
  from '@mui/icons-material/GroupOutlined';

import DeleteOutlinedIcon
  from '@mui/icons-material/DeleteOutlined';

import HistoryOutlinedIcon
  from '@mui/icons-material/HistoryOutlined';

import ListAltOutlinedIcon
  from '@mui/icons-material/ListAltOutlined';

import MapOutlinedIcon
  from '@mui/icons-material/MapOutlined';

import PlaceOutlinedIcon
  from '@mui/icons-material/PlaceOutlined';

import BarChartOutlinedIcon
  from '@mui/icons-material/BarChartOutlined';

import LocalOfferOutlinedIcon
  from '@mui/icons-material/LocalOfferOutlined';

import type { PortalRole } from '../types/portal';
import { PORTAL_PATHS } from '../routes/paths';

interface NavigationItem {
  label: string;
  path: string;
  icon: typeof DashboardOutlinedIcon;
}

export const PORTAL_NAVIGATION: Record<
  PortalRole,
  NavigationItem[]
> = {
  admin: [
    {
      label: 'Panel de control',
      path: PORTAL_PATHS.admin.dashboard,
      icon: DashboardOutlinedIcon,
    },
    {
      label: 'Gestión de usuarios',
      path: PORTAL_PATHS.admin.users,
      icon: GroupOutlinedIcon,
    },
    {
      label: 'Registros descartados',
      path: PORTAL_PATHS.admin.discarded,
      icon: DeleteOutlinedIcon,
    },
    {
      label: 'Registro de actividad',
      path: PORTAL_PATHS.admin.activity,
      icon: HistoryOutlinedIcon,
    },
  ],

  researcher: [
    {
      label: 'Panel de control',
      path: PORTAL_PATHS.researcher.dashboard,
      icon: DashboardOutlinedIcon,
    },
    {
      label: 'Avistamientos',
      path: PORTAL_PATHS.researcher.sightings,
      icon: ListAltOutlinedIcon,
    },
    {
      label: 'Mapa de seguimiento',
      path: PORTAL_PATHS.researcher.map,
      icon: MapOutlinedIcon,
    },
    {
      label: 'Trampas',
      path: PORTAL_PATHS.researcher.traps,
      icon: PlaceOutlinedIcon,
    },
    {
      label: 'Estadísticas',
      path: PORTAL_PATHS.researcher.statistics,
      icon: BarChartOutlinedIcon,
    },
    {
      label: 'Gestión científica',
      path: PORTAL_PATHS.researcher.scientificManagement,
      icon: LocalOfferOutlinedIcon,
    },
  ],
};