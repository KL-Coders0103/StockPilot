// frontend/src/routes/index.tsx
import { useRoutes, Navigate } from 'react-router-dom';
import publicRoutes from './PublicRoutes';
import businessRoutes from './BusinessRoutes';
import supplierPortalRoutes from './SupplierPortalRoutes';
import customerPortalRoutes from './CustomerPortalRoutes';

export default function AppRoutes() {
  return useRoutes([
    ...publicRoutes,
    ...businessRoutes,   // ← spread since it's an array now
    supplierPortalRoutes,
    customerPortalRoutes,
    { path: '*', element: <Navigate to="/403" replace /> },
  ]);
}