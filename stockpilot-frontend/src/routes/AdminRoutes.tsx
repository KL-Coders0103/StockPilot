import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import RouteGuard from "../app/RouteGuard";
import SuperAdminLayout from "../portals/super-admin/SuperAdminLayout";
import SuperAdminDashboardPage from "../portals/super-admin/SuperAdminDashboardPage";
import AdminBusinessListPage from "../portals/super-admin/AdminBusinessListPage";
import AdminSubscriptionsPage from "../portals/super-admin/AdminSubscriptionsPage";
import AdminBillingPage from "../portals/super-admin/AdminBillingPage";
import AdminIntegrationsPage from "../portals/super-admin/AdminIntegrationsPage";
import AdminAnalyticsPage from "../portals/super-admin/AdminAnalyticsPage";
import AdminSettingsPage from "../portals/super-admin/AdminSettingsPage";

const adminRoutes: RouteObject = {
  path: "/platform-admin",
  element: (
    <RouteGuard allowedPortal="BUSINESS_MEMBER" allowedRoles={["SUPER ADMIN"]}>
      <SuperAdminLayout />
    </RouteGuard>
  ),
  children: [
    { index: true, element: <Navigate to="dashboard" replace /> },
    { path: "dashboard", element: <SuperAdminDashboardPage /> },
    { path: "businesses", element: <AdminBusinessListPage /> },
    { path: "subscriptions", element: <AdminSubscriptionsPage /> },
    { path: "billing", element: <AdminBillingPage /> },
    { path: "integrations", element: <AdminIntegrationsPage /> },
    { path: "analytics", element: <AdminAnalyticsPage /> },
    { path: "settings", element: <AdminSettingsPage /> },
  ],
};

export default adminRoutes;
