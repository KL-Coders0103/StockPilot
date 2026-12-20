import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import type { Role } from "../../store/authStore";
import Button from "../../components/ui/Button";
import Topbar from "../../components/layouts/Topbar";

function getBasePath(role: Role | null): string {
  switch (role) {
    case "OWNER":
      return "/owner";
    case "MANAGER":
      return "/manager";
    case "INVENTORY_STAFF":
      return "/inventory";
    case "CASHIER":
      return "/pos";
    default:
      return "/owner";
  }
}

interface MenuItem {
  label: string;
  path: string;
  roles: Role[];
  end?: boolean;
}

export default function BusinessLayout() {
  const { role, logout } = useAuthStore();
  const navigate = useNavigate();
  const base = getBasePath(role);

  const menuItems: MenuItem[] = [
    {
      label: "Dashboard",
      path: `${base}/dashboard`,
      roles: ["OWNER", "MANAGER", "INVENTORY_STAFF", "CASHIER"],
    },
    {
      label: "POS",
      path: `${base}/pos/new-sale`,
      roles: ["OWNER", "MANAGER", "CASHIER"],
    },
    {
      label: "Products",
      path: `${base}/products`,
      roles: ["OWNER", "MANAGER", "INVENTORY_STAFF"],
      end: true,
    },
    {
      label: "Categories",
      path: `${base}/categories`,
      roles: ["OWNER", "MANAGER", "INVENTORY_STAFF"],
    },
    { label: "Units", path: `${base}/units`, roles: ["OWNER", "MANAGER"] },
    {
      label: "Customers",
      path: `${base}/customers`,
      roles: ["OWNER", "MANAGER", "CASHIER"],
    },
    {
      label: "Inventory",
      path: `${base}/inventory`,
      roles: ["OWNER", "MANAGER", "INVENTORY_STAFF"],
      end: true,
    },
    {
      label: "Batches",
      path: `${base}/batches`,
      roles: ["OWNER", "MANAGER", "INVENTORY_STAFF"],
    },
    {
      label: "Stock Counts",
      path: `${base}/inventory/counts`,
      roles: ["OWNER", "MANAGER", "INVENTORY_STAFF"],
    },
    {
      label: "Purchases",
      path: `${base}/purchases`,
      roles: ["OWNER", "MANAGER"],
    },
    {
      label: "Purchase Returns",
      path: `${base}/purchase-returns`,
      roles: ["OWNER", "MANAGER"],
    },
    {
      label: "Suppliers",
      path: `${base}/suppliers`,
      roles: ["OWNER", "MANAGER"],
    },
    {
      label: "Branches",
      path: `${base}/branches`,
      roles: ["OWNER", "MANAGER"],
    },
    {
      label: "Employees",
      path: `${base}/employees`,
      roles: ["OWNER", "MANAGER"],
    },
    {
      label: "Sales",
      path: `${base}/sales`,
      roles: ["OWNER", "MANAGER", "CASHIER"],
    },
    {
      label: "Sales Returns",
      path: `${base}/sales-returns`,
      roles: ["OWNER", "MANAGER"],
    },
    {
      label: "Expenses",
      path: `${base}/expenses`,
      roles: ["OWNER", "MANAGER"],
    },
    {
      label: "Loyalty",
      path: `${base}/loyalty/program`,
      roles: ["OWNER", "MANAGER"],
    },
    { label: "Tax / GST", path: `${base}/tax`, roles: ["OWNER"] },
    { label: "Currency", path: `${base}/currency`, roles: ["OWNER"] },
    {
      label: "Payments",
      path: `${base}/payments`,
      roles: ["OWNER", "MANAGER"],
    },
    { label: "Reports", path: `${base}/reports`, roles: ["OWNER", "MANAGER"] },
    {
      label: "Notifications",
      path: `${base}/notifications`,
      roles: ["OWNER", "MANAGER", "INVENTORY_STAFF", "CASHIER"],
    },
    {
      label: "Audit Logs",
      path: `${base}/audit-logs`,
      roles: ["OWNER", "MANAGER"],
    },
    { label: "Settings", path: `${base}/settings`, roles: ["OWNER"] },
  ];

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
                end={item.end}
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

      <main className="flex-1 flex flex-col">
        <Topbar />
        <div className="p-6 flex-1">
          <div className="mb-4 text-sm text-brown">
            Logged in as: <span className="font-semibold">{role}</span>
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
