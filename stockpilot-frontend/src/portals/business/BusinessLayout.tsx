import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import type { Role } from "../../store/authStore";
import Button from "../../components/UI/Button";
const menuItems: { label: string; path: string; roles: Role[] }[] = [
  {
    label: "Dashboard",
    path: "/owner/dashboard",
    roles: ["OWNER", "MANAGER", "INVENTORY_STAFF", "CASHIER"],
  },
  {
    label: "POS",
    path: "/pos/new-sale",
    roles: ["OWNER", "MANAGER", "CASHIER"],
  },
  {
    label: "Products",
    path: "/owner/products",
    roles: ["OWNER", "MANAGER", "INVENTORY_STAFF"],
  },
  {
    label: "Inventory",
    path: "/owner/inventory",
    roles: ["OWNER", "MANAGER", "INVENTORY_STAFF"],
  },
  { label: "Purchases", path: "/owner/purchases", roles: ["OWNER", "MANAGER"] },
  {
    label: "Sales",
    path: "/owner/sales",
    roles: ["OWNER", "MANAGER", "CASHIER"],
  },
  { label: "Suppliers", path: "/owner/suppliers", roles: ["OWNER", "MANAGER"] },
  { label: "Customers", path: "/owner/customers", roles: ["OWNER", "MANAGER"] },
  { label: "Reports", path: "/owner/reports", roles: ["OWNER", "MANAGER"] },
  { label: "Settings", path: "/owner/settings", roles: ["OWNER"] },
  {
    label: "Categories",
    path: "/owner/categories",
    roles: ["OWNER", "MANAGER", "INVENTORY_STAFF"],
  },
  { label: "Units", path: "/owner/units", roles: ["OWNER", "MANAGER"] },
  {
    label: "Stock Counts",
    path: "/owner/inventory/counts",
    roles: ["OWNER", "MANAGER", "INVENTORY_STAFF"],
  },
];

export default function BusinessLayout() {
  const { role, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen flex bg-(--color-bg)">
      <aside className="w-64 bg-espresso text-cream p-4">
        <h1 className="text-xl font-bold mb-6">StockPilot</h1>
        <nav className="space-y-1">
          {menuItems
            .filter((item) => role && item.roles.includes(role))
            .map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded ${
                    isActive ? "bg-orange text-white" : "hover:bg-brown"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
        </nav>
        <Button
          variant="primary"
          onClick={handleLogout}
          className="mt-6 w-full"
        >
          Logout
        </Button>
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
