import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import Button from '../../components/ui/Button';

const MENU = [
  { label: 'Dashboard', path: '/platform-admin/dashboard' },
  { label: 'Businesses', path: '/platform-admin/businesses' },
  { label: 'Subscriptions', path: '/platform-admin/subscriptions' },
  { label: 'Billing', path: '/platform-admin/billing' },
  { label: 'Integrations', path: '/platform-admin/integrations' },
  { label: 'Analytics', path: '/platform-admin/analytics' },
  { label: 'Settings', path: '/platform-admin/settings' },
];

export default function SuperAdminLayout() {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen flex bg-(--color-bg)">
      <aside className="w-64 bg-espresso text-cream p-4">
        <h1 className="text-xl font-bold mb-6">StockPilot Admin</h1>
        <nav className="space-y-1">
          {MENU.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `block px-3 py-2 rounded ${isActive ? 'bg-orange text-white' : 'hover:bg-brown'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Button variant="primary" onClick={handleLogout} className="mt-6 w-full">
          Logout
        </Button>
      </aside>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}