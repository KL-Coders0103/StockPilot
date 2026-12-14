import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';
import PortalLoginPage from './features/auth/PortalLoginPage';
import RouteGuard from './components/RouteGuard';
import BusinessLayout from './portals/business/BusinessLayout';
import ExternalLayout from './portals/external/ExternalLayout';

const Placeholder = ({ title }: { title: string }) => (
  <div className="text-center py-20">
    <h2 className="text-2xl font-bold">{title}</h2>
    <p className="text-gray-500 mt-2">Coming soon...</p>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/portal/login" element={<PortalLoginPage />} />

        {/* Business Portal */}
        <Route path="/app" element={
          <RouteGuard allowedPortal="BUSINESS_MEMBER">
            <BusinessLayout />
          </RouteGuard>
        }>
          <Route path="dashboard" element={<Placeholder title="Dashboard" />} />
          <Route path="pos" element={<Placeholder title="POS" />} />
          <Route path="products" element={<Placeholder title="Products" />} />
          <Route path="inventory" element={<Placeholder title="Inventory" />} />
          <Route path="purchases" element={<Placeholder title="Purchases" />} />
          <Route path="sales" element={<Placeholder title="Sales" />} />
          <Route path="reports" element={<Placeholder title="Reports" />} />
          <Route path="settings" element={<Placeholder title="Settings" />} />
        </Route>

        {/* External Portal */}
        <Route path="/portal" element={
          <RouteGuard allowedPortal="SUPPLIER_PORTAL">
            <ExternalLayout />
          </RouteGuard>
        }>
          <Route path="supplier/dashboard" element={<Placeholder title="Supplier Dashboard" />} />
          <Route path="supplier/purchase-orders" element={<Placeholder title="Supplier POs" />} />
        </Route>

        {/* Default */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}