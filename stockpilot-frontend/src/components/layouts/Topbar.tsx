import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { useNotifications } from "../../features/notifications/useNotifications";
import Badge from "../ui/Badge";
import ThemeToggle from "../ui/ThemeToggle";

export default function Topbar() {
  const navigate = useNavigate();
  const { role, principalType, logout } = useAuthStore();
  const { items: notifications } = useNotifications();
  const [menuOpen, setMenuOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [search, setSearch] = useState("");

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`search?q=${encodeURIComponent(search.trim())}`);
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const handlePortalLogout = () => {
    logout();
    navigate("/portal/login", { replace: true });
  };

  const isPortal = principalType === "SUPPLIER_PORTAL";

  return (
    <header className="bg-(--color-surface) border-b border-(--color-border) px-6 py-3 flex items-center justify-between gap-4">
      {/* Global Search */}
      <form onSubmit={onSearch} className="flex-1 max-w-md">
        <input
          type="text"
          placeholder="Global search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sp-input"
        />
      </form>

      <div className="flex items-center gap-3">
        {/* Theme toggle */}
        <ThemeToggle />

        {/* Notification Bell */}
        {!isPortal && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setBellOpen((o) => !o)}
              className="relative p-2 rounded-lg hover:bg-(--color-surface-2) cursor-pointer"
              aria-label="Notifications"
            >
              🔔
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1">
                  <Badge variant="danger">{unreadCount}</Badge>
                </span>
              )}
            </button>

            {bellOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-(--color-surface) text-(--color-text) border border-(--color-border) rounded-xl shadow-lg z-50 p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-sm">Notifications</span>
                  <Link
                    to="notifications"
                    onClick={() => setBellOpen(false)}
                    className="text-xs text-(--color-primary) hover:underline"
                  >
                    View all
                  </Link>
                </div>
                {notifications.length === 0 ? (
                  <p className="text-xs text-(--color-text-muted)">No notifications</p>
                ) : (
                  <ul className="space-y-2 max-h-64 overflow-y-auto">
                    {notifications.slice(0, 5).map((n) => (
                      <li key={n.id} className="text-xs border-b border-(--color-border) pb-1">
                        <div className="font-medium">{n.title}</div>
                        <div className="text-(--color-text-muted)">{n.message}</div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}

        {/* User Avatar Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-(--color-surface-2) cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full bg-(--color-primary) text-white flex items-center justify-center text-sm font-bold">
              {(role || principalType || "U").slice(0, 1)}
            </span>
            <span className="text-xs font-medium hidden sm:inline">
              {role || principalType}
            </span>
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-(--color-surface) text-(--color-text) border border-(--color-border) rounded-xl shadow-lg z-50 py-1">
              <Link
                to={isPortal ? "profile" : "settings"}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 text-sm hover:bg-(--color-surface-2)"
              >
                Profile / Settings
              </Link>
              <button
                type="button"
                onClick={isPortal ? handlePortalLogout : handleLogout}
                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-(--color-surface-2) cursor-pointer"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
