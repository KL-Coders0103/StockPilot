import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

const menuItems = [
  { label: 'Dashboard', path: '/app/dashboard', roles: ['OWNER', 'MANAGER', 'INVENTORY_STAFF', 'CASHIER'] },
  { label: 'POS', path: '/app/pos', roles: ['OWNER', 'MANAGER', 'CASHIER'] },
  { label: 'Products', path: '/app/products', roles: ['OWNER', 'MANAGER', 'INVENTORY_STAFF'] },
  { label: 'Inventory', path: '/app/inventory', roles: ['OWNER', 'MANAGER', 'INVENTORY_STAFF'] },
  { label: 'Purchases', path: '/app/purchases', roles: ['OWNER', 'MANAGER'] },
  { label: 'Sales', path: '/app/sales', roles: ['OWNER', 'MANAGER', 'CASHIER'] },
  { label: 'Reports', path: '/app/reports', roles: ['OWNER', 'MANAGER'] },
  { label: 'Settings', path: '/app/settings', roles: ['OWNER'] },
];

export default function BusinessLayout() {
  const { role, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-(--color-bg)">
      <aside className="w-64 bg-espresso text-cream p-4">
        <h1 className="text-xl font-bold mb-6">StockPilot</h1>
        <nav className="space-y-2">
          {menuItems
            .filter(item => role && item.roles.includes(role))
            .map(item => (
              <Link key={item.path} to={item.path}
                className="block px-3 py-2 rounded hover:bg-brown">
                {item.label}
              </Link>
            ))}
        </nav>
        <button onClick={handleLogout}
          className="mt-6 w-full px-3 py-2 bg-orange text-white rounded">
          Logout
        </button>
      </aside>
      <main className="flex-1 p-6">
        <div className="mb-4 text-sm text-brown">
          Logged in as: <span className="font-semibold">{role}</span>
        </div>
        <Outlet />
      </main>
    </div>
  );
}