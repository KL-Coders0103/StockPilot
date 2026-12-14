import { Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

export default function ExternalLayout() {
  const { role, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/portal/login');
  };

  return (
    <div className="min-h-screen bg-(--color-bg)">
      <header className="bg-espresso text-cream p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">StockPilot Portal</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm">{role}</span>
          <button onClick={handleLogout}
            className="px-3 py-1 bg-orange text-white rounded text-sm">
            Logout
          </button>
        </div>
      </header>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}