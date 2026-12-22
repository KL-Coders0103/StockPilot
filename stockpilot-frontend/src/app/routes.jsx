import { useRoutes, Navigate } from 'react-router-dom';
import publicRoutes from '../routes/PublicRoutes';
import businessRoutes from '../routes/BusinessRoutes';
import supplierPortalRoutes from '../routes/SupplierPortalRoutes';

export default function AppRoutes() {
  return useRoutes([
    ...publicRoutes,
    ...businessRoutes,
    supplierPortalRoutes,
    { path: '*', element: <Navigate to="/403" replace /> },
  ]);
}