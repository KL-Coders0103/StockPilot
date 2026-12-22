// frontend/src/routes/index.tsx
import { useRoutes, Navigate } from 'react-router-dom';
import publicRoutes from './PublicRoutes';
import businessRoutes from './BusinessRoutes';
import supplierPortalRoutes from './SupplierPortalRoutes';
import adminRoutes from './AdminRoutes';

export default function AppRoutes() {
  return useRoutes([
    ...publicRoutes,
    ...businessRoutes,
    adminRoutes,
    supplierPortalRoutes,
    { path: '*', element: <Navigate to="/403" replace /> },
    { path: '*', element: <Navigate to="/404" replace /> },
  ]);
}