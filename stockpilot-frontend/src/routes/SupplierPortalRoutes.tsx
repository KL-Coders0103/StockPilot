// frontend/src/routes/SupplierPortalRoutes.tsx
import type { RouteObject } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import RouteGuard from '../components/RouteGuard';
import ExternalLayout from '../portals/external/ExternalLayout';
import PagePlaceholder from '../components/UI/PagePlaceholder';

const supplierPortalRoutes: RouteObject = {
  path: '/supplier',
  element: (
    <RouteGuard allowedPortal="SUPPLIER_PORTAL">
      <ExternalLayout />
    </RouteGuard>
  ),
  children: [
    { index: true, element: <Navigate to="dashboard" replace /> },
    { path: 'dashboard', element: <PagePlaceholder title="Supplier Dashboard" /> },
    { path: 'purchase-orders', element: <PagePlaceholder title="Purchase Orders" /> },
    { path: 'purchase-orders/:id', element: <PagePlaceholder title="PO Details" /> },
    { path: 'invoices', element: <PagePlaceholder title="Invoices" /> },
    { path: 'invoices/upload', element: <PagePlaceholder title="Invoice Upload" /> },
    { path: 'profile', element: <PagePlaceholder title="Profile" /> },
    { path: 'notifications', element: <PagePlaceholder title="Notifications" /> },
  ],
};

export default supplierPortalRoutes;