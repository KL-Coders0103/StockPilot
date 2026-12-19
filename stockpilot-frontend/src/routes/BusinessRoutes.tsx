// frontend/src/routes/BusinessRoutes.tsx
import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import RouteGuard from "../components/RouteGuard";
import BusinessLayout from "../portals/business/BusinessLayout";
import PagePlaceholder from "../components/UI/PagePlaceholder";
import ProductListPage from "../features/products/ProductListPage";
import ProductDetailPage from "../features/products/ProductDetailPage";
import CategoryListPage from "../features/categories/CategoryListPage";
import UnitListPage from "../features/units/UnitListPage";
import StockMovementListPage from "../features/inventory/StockMovementListPage";
import StockCountPage from "../features/inventory/StockCountPage";
import BranchListPage from "../features/businesses/BranchListPage";
import EmployeeListPage from "../features/businesses/EmployeeListPage";
import SupplierListPage from "../features/suppliers/SupplierListPage";
import PurchaseListPage from "../features/purchases/PurchaseListPage";
import PosSalePage from "../features/sales/PosSalePage";
import SalesListPage from "../features/sales/SalesListPage";

const businessChildren = [
  { index: true, element: <Navigate to="dashboard" replace /> },
  { path: "dashboard", element: <PagePlaceholder title="Dashboard" /> },

  // Business setup
  { path: "branches", element: <BranchListPage /> },
  { path: "employees", element: <EmployeeListPage /> },

  // Catalog
  { path: "products", element: <ProductListPage /> },
  { path: "products/:id", element: <ProductDetailPage /> },
  { path: "categories", element: <CategoryListPage /> },
  { path: "units", element: <UnitListPage /> },

  // Customers
  { path: "customers", element: <PagePlaceholder title="Customers" /> },
  { path: "customers/:id", element: <PagePlaceholder title="Customer Form" /> },
  { path: "customers/:id/sales", element: <PagePlaceholder title="Customer Purchase History" /> },

  // Inventory
  { path: "inventory", element: <StockMovementListPage /> },
  { path: "inventory/movements", element: <StockMovementListPage /> },
  { path: "inventory/counts", element: <StockCountPage /> },
  { path: "inventory/stock-in", element: <PagePlaceholder title="Stock In" /> },
  { path: "inventory/stock-out", element: <PagePlaceholder title="Stock Out" /> },
  { path: "inventory/adjustments", element: <PagePlaceholder title="Stock Adjustments" /> },
  { path: "inventory/damaged", element: <PagePlaceholder title="Damaged Stock" /> },
  { path: "inventory/transfers", element: <PagePlaceholder title="Stock Transfers" /> },
  { path: "inventory/valuation", element: <PagePlaceholder title="Inventory Valuation" /> },
  { path: "batches", element: <PagePlaceholder title="Batches" /> },
  { path: "batches/:id", element: <PagePlaceholder title="Batch Form" /> },
  { path: "batches/:id/stock", element: <PagePlaceholder title="Batch-wise Stock" /> },

  // Suppliers & Purchases
  { path: "suppliers", element: <SupplierListPage /> },
  { path: "suppliers/:id", element: <PagePlaceholder title="Supplier Form" /> },
  { path: "suppliers/:id/purchases", element: <PagePlaceholder title="Supplier Purchase History" /> },
  { path: "suppliers/:id/payments", element: <PagePlaceholder title="Supplier Payments" /> },
  { path: "suppliers/:id/products", element: <PagePlaceholder title="Supplier Products" /> },
  { path: "suppliers/:id/performance", element: <PagePlaceholder title="Supplier Performance" /> },
  { path: "suppliers/compare", element: <PagePlaceholder title="Supplier Comparison" /> },
  { path: "purchases", element: <PurchaseListPage /> },
  { path: "purchases/:id", element: <PagePlaceholder title="Purchase Order Details" /> },
  { path: "purchases/:id/receipts", element: <PagePlaceholder title="Goods Receipt History" /> },
  { path: "purchase-returns", element: <PagePlaceholder title="Purchase Returns" /> },
  { path: "purchase-returns/:id", element: <PagePlaceholder title="Purchase Return Form" /> },

  // Sales
  { path: "sales", element: <SalesListPage /> },
  { path: "sales/:id", element: <PagePlaceholder title="Sale Details" /> },
  { path: "sales-returns", element: <PagePlaceholder title="Sales Returns" /> },
  { path: "sales-returns/:id", element: <PagePlaceholder title="Sales Return Form" /> },

  // Expenses & Payments
  { path: "expenses", element: <PagePlaceholder title="Expenses" /> },
  { path: "expenses/:id", element: <PagePlaceholder title="Expense Form" /> },
  { path: "payments", element: <PagePlaceholder title="Payments" /> },
  { path: "payments/:id", element: <PagePlaceholder title="Payment Details" /> },
  { path: "payments/settings", element: <PagePlaceholder title="Payment Gateway Settings" /> },

  // Reports & Analytics
  { path: "reports", element: <PagePlaceholder title="Reports Dashboard" /> },
  { path: "reports/sales", element: <PagePlaceholder title="Sales Analytics" /> },
  { path: "reports/profit", element: <PagePlaceholder title="Profit Analytics" /> },
  { path: "reports/inventory", element: <PagePlaceholder title="Inventory Analytics" /> },
  { path: "reports/branch", element: <PagePlaceholder title="Branch Analytics" /> },
  { path: "reports/expenses", element: <PagePlaceholder title="Expense Analysis" /> },
  { path: "reports/products", element: <PagePlaceholder title="Product Performance" /> },
  { path: "reports/reorder", element: <PagePlaceholder title="Reorder Recommendations" /> },
  { path: "reports/reorder/:productId", element: <PagePlaceholder title="Reorder Details" /> },
  { path: "reports/risk", element: <PagePlaceholder title="Inventory Risk" /> },
  { path: "reports/risk/:productId", element: <PagePlaceholder title="Inventory Risk Details" /> },

  // Notifications & Audit
  { path: "notifications", element: <PagePlaceholder title="Notifications" /> },
  { path: "notifications/preferences", element: <PagePlaceholder title="Notification Preferences" /> },
  { path: "audit-logs", element: <PagePlaceholder title="Audit Logs" /> },
  { path: "audit-logs/:id", element: <PagePlaceholder title="Audit Log Details" /> },

  // Settings
  { path: "settings", element: <PagePlaceholder title="Settings" /> },
  { path: "search", element: <PagePlaceholder title="Global Search" /> },

  // POS nested under role base
  { path: "pos", element: <Navigate to="new-sale" replace /> },
  { path: "pos/new-sale", element: <PosSalePage /> },
  { path: "pos/sales", element: <SalesListPage /> },
  { path: "pos/returns", element: <PagePlaceholder title="Returns" /> },
];

const businessRoutes: RouteObject[] = [
  {
    path: "/owner",
    element: (
      <RouteGuard allowedPortal="BUSINESS_MEMBER" allowedRoles={["OWNER"]}>
        <BusinessLayout />
      </RouteGuard>
    ),
    children: businessChildren,
  },
  {
    path: "/manager",
    element: (
      <RouteGuard
        allowedPortal="BUSINESS_MEMBER"
        allowedRoles={["OWNER", "MANAGER"]}
      >
        <BusinessLayout />
      </RouteGuard>
    ),
    children: businessChildren,
  },
  {
    path: "/inventory",
    element: (
      <RouteGuard
        allowedPortal="BUSINESS_MEMBER"
        allowedRoles={["OWNER", "MANAGER", "INVENTORY_STAFF"]}
      >
        <BusinessLayout />
      </RouteGuard>
    ),
    children: businessChildren,
  },
  {
    path: "/pos",
    element: (
      <RouteGuard
        allowedPortal="BUSINESS_MEMBER"
        allowedRoles={["OWNER", "MANAGER", "CASHIER"]}
      >
        <BusinessLayout />
      </RouteGuard>
    ),
    children: businessChildren,
  },
];

export default businessRoutes;