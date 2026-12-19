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

  // Inventory
  { path: "inventory", element: <StockMovementListPage /> },
  { path: "inventory/movements", element: <StockMovementListPage /> },
  { path: "inventory/counts", element: <StockCountPage /> },

  // Suppliers & Purchases
  { path: "suppliers", element: <SupplierListPage /> },
  { path: "purchases", element: <PurchaseListPage /> },

  // Remaining placeholders
  { path: "sales", element: <SalesListPage /> },
  { path: "customers", element: <PagePlaceholder title="Customers" /> },
  { path: "reports", element: <PagePlaceholder title="Reports" /> },
  { path: "settings", element: <PagePlaceholder title="Settings" /> },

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
