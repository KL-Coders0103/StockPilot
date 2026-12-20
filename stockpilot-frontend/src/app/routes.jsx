import { useRoutes, Navigate } from 'react-router-dom';
import publicRoutes from '../routes/PublicRoutes';
import businessRoutes from '../routes/BusinessRoutes';
import supplierPortalRoutes from '../routes/SupplierPortalRoutes';
import customerPortalRoutes from '../routes/CustomerPortalRoutes';

export default function AppRoutes() {
  return useRoutes([
    ...publicRoutes,
    ...businessRoutes,
    supplierPortalRoutes,
    customerPortalRoutes,
    { path: '*', element: <Navigate to="/403" replace /> },
  ]);
}