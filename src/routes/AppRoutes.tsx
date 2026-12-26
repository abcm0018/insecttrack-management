import {
  Routes,
  Route,
  Navigate,
  Outlet,
} from 'react-router-dom';

import PortalLayout
  from '../layouts/PortalLayout';

import SectionPlaceholder
  from '../components/SectionPlaceHolder';

import AdminDashboardPage
  from '../admin/pages/AdminDashboardPage';

import ResearcherDashboardPage
  from '../researcher/pages/ResearcherDashboardPage';

import SightingsPage
  from '../researcher/pages/SightingsPage';

import { PORTAL_PATHS } from './paths';
import SightingDetailPage from '../researcher/pages/SightingDetailPage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Ruta inicial provisional */}
      <Route
        path="/"
        element={
          <Navigate
            to={PORTAL_PATHS.admin.dashboard}
            replace
          />
        }
      />

      {/* Área de administración */}
      <Route
        path={PORTAL_PATHS.admin.dashboard}
        element={
          <PortalLayout role="admin">
            <Outlet />
          </PortalLayout>
        }
      >
        <Route
          index
          element={<AdminDashboardPage />}
        />

        <Route
          path={PORTAL_PATHS.admin.users}
          element={
            <SectionPlaceholder
              title="Gestión de usuarios"
            />
          }
        />

        <Route
          path={PORTAL_PATHS.admin.discarded}
          element={
            <SectionPlaceholder
              title="Registros descartados"
            />
          }
        />

        <Route
          path={PORTAL_PATHS.admin.activity}
          element={
            <SectionPlaceholder
              title="Registro de actividad"
            />
          }
        />
      </Route>

      {/* Área de investigación */}
      <Route
        path={PORTAL_PATHS.researcher.dashboard}
        element={
          <PortalLayout role="researcher">
            <Outlet />
          </PortalLayout>
        }
      >
        <Route
          index
          element={<ResearcherDashboardPage />}
        />

        <Route
          path={PORTAL_PATHS.researcher.sightings}
          element={<SightingsPage />}
        />

        <Route
          path={PORTAL_PATHS.researcher.sightingDetail}
          element={<SightingDetailPage />}
        />

        <Route
          path={PORTAL_PATHS.researcher.map}
          element={
            <SectionPlaceholder
              title="Mapa de seguimiento"
            />
          }
        />

        <Route
          path={PORTAL_PATHS.researcher.traps}
          element={
            <SectionPlaceholder
              title="Trampas"
            />
          }
        />

        <Route
          path={PORTAL_PATHS.researcher.statistics}
          element={
            <SectionPlaceholder
              title="Estadísticas"
            />
          }
        />

        <Route
          path={
            PORTAL_PATHS.researcher.scientificManagement
          }
          element={
            <SectionPlaceholder
              title="Gestión científica"
            />
          }
        />
      </Route>

      {/* Ruta no encontrada */}
      <Route
        path="*"
        element={<p>Página no encontrada.</p>}
      />
    </Routes>
  );
}