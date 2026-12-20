import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import RouteGuard from "../app/RouteGuard";
import ExternalLayout from "../portals/external/ExternalLayout";
import CustomerDashboardPage from "../portals/customer/CustomerPortalDashboard";
import CustomerOrdersPage from "../portals/customer/CustomerOrdersPage";
import CustomerLoyaltyPage from "../portals/customer/CustomerLoyaltyPage";
import CustomerProfilePage from "../portals/customer/CustomerProfilePage";
import CustomerNotificationsPage from '../portals/customer/CustomerNotificationsPage';
const customerPortalRoutes: RouteObject = {
  path: "/customer",
  element: (
    <RouteGuard allowedPortal="CUSTOMER_PORTAL">
      <ExternalLayout />
    </RouteGuard>
  ),
  children: [
    { index: true, element: <Navigate to="dashboard" replace /> },
    { path: "dashboard", element: <CustomerDashboardPage /> },
    { path: "orders", element: <CustomerOrdersPage /> },
    { path: "loyalty", element: <CustomerLoyaltyPage /> },
    { path: "profile", element: <CustomerProfilePage /> },
    { path: 'notifications', element: <CustomerNotificationsPage /> },
  ],
};

export default customerPortalRoutes;
