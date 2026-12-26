import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import BlockOutlinedIcon from '@mui/icons-material/BlockOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';

import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import ListAltOutlinedIcon from '@mui/icons-material/ListAltOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';

import type { PortalRole } from '../types/portal';
import { PORTAL_PATHS } from '../routes/paths';

interface NavigationItem {
  label: string;
  path: string;
  icon: typeof DashboardOutlinedIcon;
}

export const PORTAL_NAVIGATION: Record<PortalRole, NavigationItem[]> = {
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
    label: 'Bloqueos',
    path: PORTAL_PATHS.admin.blocks,
    icon: BlockOutlinedIcon,
  },
  {
    label: 'Gestión de trampas',
    path: PORTAL_PATHS.admin.traps,
    icon: PlaceOutlinedIcon,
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
      label: 'Mapa de avistamientos',
      path: PORTAL_PATHS.researcher.map,
      icon: MapOutlinedIcon,
    },
    {
      label: 'Categorías y etiquetas',
      path: PORTAL_PATHS.researcher.categories,
      icon: LocalOfferOutlinedIcon,
    },
    {
      label: 'Estadísticas',
      path: PORTAL_PATHS.researcher.statistics,
      icon: BarChartOutlinedIcon,
    },
    {
      label: 'Exportación de datos',
      path: PORTAL_PATHS.researcher.export,
      icon: FileDownloadOutlinedIcon,
    },
  ],
};