import type { RouteObject } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import RouteGuard from '../app/RouteGuard';
import ExternalLayout from '../portals/external/ExternalLayout';
import SupplierPortalDashboard from '../portals/supplier/SupplierPortalDashboard';
import SupplierPurchaseOrdersPage from '../portals/supplier/SupplierPurchaseOrdersPage';
import SupplierPODetailPage from '../portals/supplier/SupplierPODetailPage';
import SupplierInvoicesPage from '../portals/supplier/SupplierInvoicesPage';
import SupplierProfilePage from '../portals/supplier/SupplierProfilePage';
import SupplierNotificationsPage from '../portals/supplier/SupplierNotificationsPage';

const supplierPortalRoutes: RouteObject = {
  path: '/supplier',
  element: (
    <RouteGuard allowedPortal="SUPPLIER_PORTAL">
      <ExternalLayout />
    </RouteGuard>
  ),
  children: [
    { index: true, element: <Navigate to="dashboard" replace /> },
    { path: 'dashboard', element: <SupplierPortalDashboard /> },
    { path: 'purchase-orders', element: <SupplierPurchaseOrdersPage /> },
    { path: 'purchase-orders/:id', element: <SupplierPODetailPage /> },
    { path: 'invoices', element: <SupplierInvoicesPage /> },
    { path: 'invoices/upload', element: <SupplierInvoicesPage /> },
    { path: 'profile', element: <SupplierProfilePage /> },
    { path: 'notifications', element: <SupplierNotificationsPage /> },
  ],
};

export default supplierPortalRoutes;