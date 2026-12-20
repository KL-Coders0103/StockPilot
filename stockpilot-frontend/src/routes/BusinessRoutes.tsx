import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";
import RouteGuard from "../app/RouteGuard";
import BusinessLayout from "../portals/business/BusinessLayout";
import PagePlaceholder from "../components/ui/PagePlaceholder";

// Catalog
import ProductListPage from "../features/products/ProductListPage";
import ProductDetailPage from "../features/products/ProductDetailPage";
import CategoryListPage from "../features/categories/CategoryListPage";
import UnitListPage from "../features/units/UnitListPage";

// Business setup
import BranchListPage from "../features/businesses/BranchListPage";
import EmployeeListPage from "../features/businesses/EmployeeListPage";
import SupplierListPage from "../features/suppliers/SupplierListPage";
import CustomerListPage from "../features/customers/CustomerListPage";
import SupplierDetailPage from "../features/suppliers/SupplierDetailPage";
import CustomerDetailPage from "../features/customers/CustomerDetailPage";
import BusinessSettingsPage from "../features/businesses/BusinessSettingsPage";

// Inventory
import InventoryOverviewPage from "../features/inventory/InventoryOverviewPage";
import StockMovementListPage from "../features/inventory/StockMovementListPage";
import StockCountPage from "../features/inventory/StockCountPage";
import StockInPage from "../features/inventory/StockInPage";
import StockOutPage from "../features/inventory/StockOutPage";

// Purchases & Sales
import PurchaseListPage from "../features/purchases/PurchaseListPage";
import PosSalePage from "../features/sales/PosSalePage";
import SalesListPage from "../features/sales/SalesListPage";
import SaleDetailPage from "../features/sales/SaleDetailPage";
import SaleReturnListPage from "../features/sales/SaleReturnListPage";
import PurchaseDetailPage from "../features/purchases/PurchaseDetailPage";
import PurchaseReturnListPage from "../features/purchases/PurchaseReturnListPage";

// Other modules
import DashboardPage from "../features/dashboard/DashboardPage";
import ExpenseListPage from "../features/expenses/ExpenseListPage";
import BatchListPage from "../features/batches/BatchListPage";
import ReportsHomePage from "../features/reports/ReportsHomePage";
import SalesReportPage from "../features/reports/SalesReportPage";
import InventoryValuationPage from "../features/reports/InventoryValuationPage";
import ProductPerformancePage from "../features/reports/ProductPerformancePage";
import NotificationListPage from "../features/notifications/NotificationListPage";
import NotificationPreferencesPage from "../features/notifications/NotificationPreferencesPage";
import LoyaltyProgramPage from "../features/loyalty/LoyaltyProgramPage";
import LoyaltyTransactionsPage from "../features/loyalty/LoyaltyTransactionsPage";
import GstConfigPage from "../features/tax/GstConfigPage";
import EInvoicePage from "../features/tax/EInvoicePage";
import FxRateHistoryPage from "../features/currency/FxRateHistoryPage";

import PaymentListPage from "../features/payments/PaymentListPage";
import PaymentDetailPage from "../features/payments/PaymentDetailPage";
import PaymentGatewaySettingsPage from "../features/payments/PaymentGatewaySettingsPage";
import AuditLogListPage from "../features/audit/AuditLogListPage";
import GlobalSearchPage from "../features/search/GlobalSearchPage";
import SubscriptionsPage from "../features/subscriptions/SubscriptionsPage";
import IntegrationsPage from "../features/integrations/IntegrationsPage";
import AiAssistantPage from "../features/ai-assistants/AiAssistantPage";

const businessChildren: RouteObject[] = [
  { index: true, element: <Navigate to="dashboard" replace /> },
  { path: "dashboard", element: <DashboardPage /> },

  // Business setup
  { path: "branches", element: <BranchListPage /> },
  { path: "employees", element: <EmployeeListPage /> },

  // Catalog
  { path: "products", element: <ProductListPage /> },
  { path: "products/:id", element: <ProductDetailPage /> },
  { path: "categories", element: <CategoryListPage /> },
  { path: "units", element: <UnitListPage /> },

  // Customers
  { path: "customers", element: <CustomerListPage /> },
  { path: "customers/:id", element: <CustomerDetailPage /> },
  { path: "customers/:id/sales", element: <CustomerDetailPage /> },

  // Expenses
  { path: "expenses", element: <ExpenseListPage /> },
  { path: "expenses/:id", element: <PagePlaceholder title="Expense Form" /> },

  // Batches
  { path: "batches", element: <BatchListPage /> },
  { path: "batches/:id", element: <PagePlaceholder title="Batch Form" /> },
  {
    path: "batches/:id/stock",
    element: <PagePlaceholder title="Batch-wise Stock" />,
  },

  // Inventory
  { path: "inventory", element: <InventoryOverviewPage /> },
  { path: "inventory/movements", element: <StockMovementListPage /> },
  { path: "inventory/counts", element: <StockCountPage /> },
  { path: "inventory/stock-in", element: <StockInPage /> },
  { path: "inventory/stock-out", element: <StockOutPage /> },
  {
    path: "inventory/adjustments",
    element: <PagePlaceholder title="Stock Adjustments" />,
  },
  {
    path: "inventory/damaged",
    element: <PagePlaceholder title="Damaged Stock" />,
  },
  {
    path: "inventory/transfers",
    element: <PagePlaceholder title="Stock Transfers" />,
  },
  { path: "inventory/valuation", element: <InventoryValuationPage /> },
  // Suppliers
  { path: "suppliers", element: <SupplierListPage /> },
  { path: "suppliers/:id", element: <SupplierDetailPage /> },
  { path: "suppliers/:id/purchases", element: <SupplierDetailPage /> },
  { path: "suppliers/:id/payments", element: <SupplierDetailPage /> },
  { path: "suppliers/:id/products", element: <SupplierDetailPage /> },
  { path: "suppliers/:id/performance", element: <SupplierDetailPage /> },
  {
    path: "suppliers/compare",
    element: <PagePlaceholder title="Supplier Comparison" />,
  },
  { path: "purchases", element: <PurchaseListPage /> },
  { path: "purchases/:id", element: <PurchaseDetailPage /> },
  { path: "purchases/:id/receipts", element: <PurchaseDetailPage /> },
  { path: "purchase-returns", element: <PurchaseReturnListPage /> },
  {
    path: "purchase-returns/:id",
    element: <PagePlaceholder title="Purchase Return Form" />,
  },

  // Sales
  { path: "sales", element: <SalesListPage /> },
  { path: "sales/:id", element: <SaleDetailPage /> },
  { path: "sales-returns", element: <SaleReturnListPage /> },
  { path: "pos/returns", element: <SaleReturnListPage /> },

  // Payments
  { path: "payments", element: <PaymentListPage /> },
  { path: "payments/:id", element: <PaymentDetailPage /> },
  { path: "payments/settings", element: <PaymentGatewaySettingsPage /> },

  // Reports
  { path: "reports", element: <ReportsHomePage /> },
  { path: "reports/sales", element: <SalesReportPage /> },
  {
    path: "reports/profit",
    element: <PagePlaceholder title="Profit Analytics" />,
  },
  { path: "reports/inventory", element: <InventoryValuationPage /> },
  {
    path: "reports/branch",
    element: <PagePlaceholder title="Branch Analytics" />,
  },
  {
    path: "reports/expenses",
    element: <PagePlaceholder title="Expense Analysis" />,
  },
  { path: "reports/products", element: <ProductPerformancePage /> },
  {
    path: "reports/reorder",
    element: <PagePlaceholder title="Reorder Recommendations" />,
  },
  {
    path: "reports/reorder/:productId",
    element: <PagePlaceholder title="Reorder Details" />,
  },
  { path: "reports/risk", element: <PagePlaceholder title="Inventory Risk" /> },
  {
    path: "reports/risk/:productId",
    element: <PagePlaceholder title="Inventory Risk Details" />,
  },

  // Loyalty
  { path: "loyalty/program", element: <LoyaltyProgramPage /> },
  { path: "loyalty/transactions", element: <LoyaltyTransactionsPage /> },

  // Tax / GST
  { path: "tax", element: <GstConfigPage /> },
  { path: "tax/e-invoices", element: <EInvoicePage /> },

  // Currency
  { path: "currency", element: <FxRateHistoryPage /> },

  // Notifications & Audit
  { path: "notifications", element: <NotificationListPage /> },
  {
    path: "notifications/preferences",
    element: <NotificationPreferencesPage />,
  },
  // Audit
  { path: "audit-logs", element: <AuditLogListPage /> },
  {
    path: "audit-logs/:id",
    element: <PagePlaceholder title="Audit Log Details" />,
  },
  // Settings
  { path: "settings", element: <BusinessSettingsPage /> },
  // Search
  { path: "search", element: <GlobalSearchPage /> },

  // POS nested under role base
  { path: "pos", element: <Navigate to="new-sale" replace /> },
  { path: "pos/new-sale", element: <PosSalePage /> },
  { path: "pos/sales", element: <SalesListPage /> },
  { path: "pos/returns", element: <PagePlaceholder title="Returns" /> },

  // Subscriptions / Integrations / AI
  { path: "subscriptions", element: <SubscriptionsPage /> },
  { path: "integrations", element: <IntegrationsPage /> },
  { path: "ai-assistant", element: <AiAssistantPage /> },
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
