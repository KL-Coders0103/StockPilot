import type { RouteObject } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import RouteGuard from '../components/RouteGuard';
import ExternalLayout from '../portals/external/ExternalLayout';
import PagePlaceholder from '../components/UI/PagePlaceholder';

const customerPortalRoutes: RouteObject = {
  path: '/customer',
  element: (
    <RouteGuard allowedPortal="CUSTOMER_PORTAL">
      <ExternalLayout />
    </RouteGuard>
  ),
  children: [
    { index: true, element: <Navigate to="dashboard" replace /> },
    { path: 'dashboard', element: <PagePlaceholder title="Customer Dashboard" /> },
    { path: 'orders', element: <PagePlaceholder title="My Orders" /> },
    { path: 'loyalty', element: <PagePlaceholder title="Loyalty Points" /> },
    { path: 'profile', element: <PagePlaceholder title="Profile" /> },
  ],
};

export default customerPortalRoutes;