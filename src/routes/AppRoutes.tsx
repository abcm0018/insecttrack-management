import {
  Routes,
  Route,
  Navigate,
  Outlet,
} from 'react-router-dom';

import PortalLayout from '../layouts/PortalLayout';

import AdminDashboardPage
  from '../admin/pages/AdminDashboardPage';

import ResearcherDashboardPage
  from '../researcher/pages/ResearcherDashboardPage';

export default function AppRoutes() {
  return (
    <Routes>

      {/* Ruta inicial provisional */}
      <Route
        path="/"
        element={<Navigate to="/admin" replace />}
      />

      {/* Área de administración */}
      <Route
        path="/admin"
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
      </Route>

      {/* Área de investigación */}
      <Route
        path="/researcher"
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
      </Route>

      {/* Ruta no encontrada */}
      <Route
        path="*"
        element={<p>Página no encontrada.</p>}
      />

    </Routes>
  );
}