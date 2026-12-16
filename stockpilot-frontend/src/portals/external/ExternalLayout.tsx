// frontend/src/portals/external/ExternalLayout.tsx
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import type { PrincipalType } from '../../store/authStore';

interface MenuItem {
  label: string;
  path: string;
  portal: PrincipalType;
}

const menuItems: MenuItem[] = [
  { label: 'Dashboard', path: '/supplier/dashboard', portal: 'SUPPLIER_PORTAL' },
  { label: 'Purchase Orders', path: '/supplier/purchase-orders', portal: 'SUPPLIER_PORTAL' },
  { label: 'Invoices', path: '/supplier/invoices', portal: 'SUPPLIER_PORTAL' },
  { label: 'Profile', path: '/supplier/profile', portal: 'SUPPLIER_PORTAL' },

  { label: 'Dashboard', path: '/customer/dashboard', portal: 'CUSTOMER_PORTAL' },
  { label: 'My Orders', path: '/customer/orders', portal: 'CUSTOMER_PORTAL' },
  { label: 'Loyalty', path: '/customer/loyalty', portal: 'CUSTOMER_PORTAL' },
  { label: 'Profile', path: '/customer/profile', portal: 'CUSTOMER_PORTAL' },
];

export default function ExternalLayout() {
  const { principalType, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/portal/login', { replace: true });
  };

  const visible = menuItems.filter((item) => item.portal === principalType);

  return (
    <div className="min-h-screen bg-(--color-bg)">
      <header className="bg-espresso text-cream">
        <div className="p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">StockPilot Portal</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm">{principalType}</span>
            <button
              onClick={handleLogout}
              className="px-3 py-1 bg-orange text-white rounded text-sm"
            >
              Logout
            </button>
          </div>
        </div>

        <nav className="px-4 pb-3 flex gap-2 border-t border-white/10 pt-3">
          {visible.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `px-3 py-1 rounded text-sm ${
                  isActive ? 'bg-orange text-white' : 'hover:bg-brown'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}