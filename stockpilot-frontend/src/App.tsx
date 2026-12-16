// frontend/src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';
import PortalLoginPage from './features/auth/PortalLoginPage';
import RouteGuard from './components/RouteGuard';
import BusinessLayout from './portals/business/BusinessLayout';
import ExternalLayout from './portals/external/ExternalLayout';
import { ToastProvider } from './components/UI/Toast';

// Temporary placeholder until you build the real pages
const Placeholder = ({ title }: { title: string }) => (
  <div className="text-center py-20">
    <h2 className="text-2xl font-bold">{title}</h2>
    <p className="text-gray-500 mt-2">Coming soon...</p>
  </div>
);

const ForbiddenPage = () => (
  <div className="text-center py-20">
    <h2 className="text-2xl font-bold">403 — Access Denied</h2>
    <p className="text-gray-500 mt-2">You don't have permission to view this page.</p>
  </div>
);

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/portal/login" element={<PortalLoginPage />} />
          <Route path="/403" element={<ForbiddenPage />} />

          {/* Business Member Portal (all business roles share /owner/* base) */}
          <Route
            path="/owner"
            element={
              <RouteGuard
                allowedPortal="BUSINESS_MEMBER"
                allowedRoles={['OWNER', 'MANAGER', 'INVENTORY_STAFF', 'CASHIER']}
              >
                <BusinessLayout />
              </RouteGuard>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Placeholder title="Dashboard" />} />
            <Route path="products" element={<Placeholder title="Products" />} />
            <Route path="inventory" element={<Placeholder title="Inventory" />} />
            <Route path="purchases" element={<Placeholder title="Purchases" />} />
            <Route path="sales" element={<Placeholder title="Sales" />} />
            <Route path="suppliers" element={<Placeholder title="Suppliers" />} />
            <Route path="customers" element={<Placeholder title="Customers" />} />
            <Route path="reports" element={<Placeholder title="Reports" />} />
            <Route path="settings" element={<Placeholder title="Settings" />} />
          </Route>

          {/* POS (cashier-heavy) */}
          <Route
            path="/pos"
            element={
              <RouteGuard
                allowedPortal="BUSINESS_MEMBER"
                allowedRoles={['OWNER', 'MANAGER', 'CASHIER']}
              >
                <BusinessLayout />
              </RouteGuard>
            }
          >
            <Route index element={<Navigate to="new-sale" replace />} />
            <Route path="new-sale" element={<Placeholder title="New Sale" />} />
            <Route path="sales" element={<Placeholder title="Sales History" />} />
            <Route path="returns" element={<Placeholder title="Returns" />} />
          </Route>

          {/* Supplier Portal */}
          <Route
            path="/supplier"
            element={
              <RouteGuard allowedPortal="SUPPLIER_PORTAL">
                <ExternalLayout />
              </RouteGuard>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Placeholder title="Supplier Dashboard" />} />
            <Route path="purchase-orders" element={<Placeholder title="Purchase Orders" />} />
            <Route path="invoices" element={<Placeholder title="Invoices" />} />
            <Route path="profile" element={<Placeholder title="Profile" />} />
          </Route>

          {/* Customer Portal */}
          <Route
            path="/customer"
            element={
              <RouteGuard allowedPortal="CUSTOMER_PORTAL">
                <ExternalLayout />
              </RouteGuard>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Placeholder title="Customer Dashboard" />} />
            <Route path="orders" element={<Placeholder title="My Orders" />} />
            <Route path="loyalty" element={<Placeholder title="Loyalty Points" />} />
            <Route path="profile" element={<Placeholder title="Profile" />} />
          </Route>

          {/* Fallbacks */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}