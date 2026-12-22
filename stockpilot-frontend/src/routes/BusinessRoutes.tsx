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
import BranchDetailPage from "../features/businesses/BranchDetailPage";
import EmployeeListPage from "../features/businesses/EmployeeListPage";
import EmployeeDetailPage from "../features/businesses/EmployeeDetailPage";
import EmployeeActivityPage from "../features/businesses/EmployeeActivityPage";
import SupplierListPage from "../features/suppliers/SupplierListPage";
import SupplierDetailPage from "../features/suppliers/SupplierDetailPage";
import SupplierComparePage from "../features/suppliers/SupplierComparePage";
import CustomerListPage from "../features/customers/CustomerListPage";
import CustomerDetailPage from "../features/customers/CustomerDetailPage";
import BusinessSettingsPage from "../features/businesses/BusinessSettingsPage";

// Inventory
import InventoryDashboardPage from "../features/inventory/InventoryDashboardPage";
import InventoryOverviewPage from "../features/inventory/InventoryOverviewPage";
import ProductLookupPage from "../features/inventory/ProductLookupPage";
import StockMovementListPage from "../features/inventory/StockMovementListPage";
import StockCountPage from "../features/inventory/StockCountPage";
import StockCountDetailPage from "../features/inventory/StockCountDetailPage";
import StockInPage from "../features/inventory/StockInPage";
import StockOutPage from "../features/inventory/StockOutPage";
import StockAdjustmentListPage from "../features/inventory/StockAdjustmentListPage";
import DamagedStockPage from "../features/inventory/DamagedStockPage";
import StockTransferListPage from "../features/inventory/StockTransferListPage";
import StockTransferDetailPage from "../features/inventory/StockTransferDetailPage";

// Purchases & Sales
import PurchaseListPage from "../features/purchases/PurchaseListPage";
import PurchaseDetailPage from "../features/purchases/PurchaseDetailPage";
import PurchaseInvoicesTab from "../features/purchases/PurchaseInvoicesTab";
import ReceiptDetailPage from "../features/purchases/ReceiptDetailPage";
import PurchaseReturnListPage from "../features/purchases/PurchaseReturnListPage";
import PurchaseReturnDetailPage from "../features/purchases/PurchaseReturnDetailPage";
import PosDashboardPage from "../features/sales/PosDashboardPage";
import PosSalePage from "../features/sales/PosSalePage";
import SalesListPage from "../features/sales/SalesListPage";
import SaleDetailPage from "../features/sales/SaleDetailPage";
import SaleReturnListPage from "../features/sales/SaleReturnListPage";
import SaleReturnDetailPage from "../features/sales/SaleReturnDetailPage";

// Other modules
import DashboardPage from "../features/dashboard/DashboardPage";
import ExpenseListPage from "../features/expenses/ExpenseListPage";
import ExpenseDetailPage from "../features/expenses/ExpenseDetailPage";
import BatchListPage from "../features/batches/BatchListPage";
import BatchDetailPage from "../features/batches/BatchDetailPage";
import BatchStockPage from "../features/batches/BatchStockPage";
import ReportsHomePage from "../features/reports/ReportsHomePage";
import SalesReportPage from "../features/reports/SalesReportPage";
import InventoryValuationPage from "../features/reports/InventoryValuationPage";
import ProductPerformancePage from "../features/reports/ProductPerformancePage";
import BranchReportPage from "../features/reports/BranchReportPage";
import ExpenseReportPage from "../features/reports/ExpenseReportPage";
import ReorderReportPage from "../features/reports/ReorderReportPage";
import ReorderDetailPage from "../features/reports/ReorderDetailPage";
import InventoryRiskPage from "../features/reports/InventoryRiskPage";
import RiskDetailPage from "../features/reports/RiskDetailPage";
import NotificationListPage from "../features/notifications/NotificationListPage";
import NotificationPreferencesPage from "../features/notifications/NotificationPreferencesPage";
import PaymentListPage from "../features/payments/PaymentListPage";
import PaymentDetailPage from "../features/payments/PaymentDetailPage";
import PaymentGatewaySettingsPage from "../features/payments/PaymentGatewaySettingsPage";
import AuditLogListPage from "../features/audit/AuditLogListPage";
import AuditLogDetailPage from "../features/audit/AuditLogDetailPage";
import GlobalSearchPage from "../features/search/GlobalSearchPage";

const businessChildren: RouteObject[] = [
  { index: true, element: <Navigate to="dashboard" replace /> },
  { path: "dashboard", element: <DashboardPage /> },

  // Business setup
  { path: "branches", element: <BranchListPage /> },
  { path: "branches/:id", element: <BranchDetailPage /> },
  { path: "employees", element: <EmployeeListPage /> },
  { path: "employees/:id", element: <EmployeeDetailPage /> },
  { path: "employees/:id/activity", element: <EmployeeActivityPage /> },

  // Catalog
  { path: "products", element: <ProductListPage /> },
  { path: "products/:id", element: <ProductDetailPage /> },
  { path: "products/:id/inventory", element: <ProductDetailPage /> },
  { path: "products/:id/sales", element: <ProductDetailPage /> },
  { path: "products/:id/movements", element: <ProductDetailPage /> },
  { path: "categories", element: <CategoryListPage /> },
  { path: "units", element: <UnitListPage /> },

  // Customers (business-scoped records only; no customer portal)
  { path: "customers", element: <CustomerListPage /> },
  { path: "customers/:id", element: <CustomerDetailPage /> },
  { path: "customers/:id/sales", element: <CustomerDetailPage /> },

  // Expenses
  { path: "expenses", element: <ExpenseListPage /> },
  { path: "expenses/:id", element: <ExpenseDetailPage /> },

  // Batches
  { path: "batches", element: <BatchListPage /> },
  { path: "batches/:id", element: <BatchDetailPage /> },
  { path: "batches/:id/stock", element: <BatchStockPage /> },

  // Inventory
  { path: "inventory", element: <InventoryOverviewPage /> },
  { path: "inventory/dashboard", element: <InventoryDashboardPage /> },
  { path: "inventory/lookup", element: <ProductLookupPage /> },
  { path: "inventory/movements", element: <StockMovementListPage /> },
  { path: "inventory/counts", element: <StockCountPage /> },
  { path: "inventory/stock-counts/:id", element: <StockCountDetailPage /> },
  { path: "inventory/stock-in", element: <StockInPage /> },
  { path: "inventory/stock-out", element: <StockOutPage /> },
  { path: "inventory/adjustments", element: <StockAdjustmentListPage /> },
  { path: "inventory/damaged", element: <DamagedStockPage /> },
  { path: "inventory/transfers", element: <StockTransferListPage /> },
  { path: "inventory/transfers/:id", element: <StockTransferDetailPage /> },
  { path: "inventory/valuation", element: <InventoryValuationPage /> },

  // Suppliers
  { path: "suppliers", element: <SupplierListPage /> },
  { path: "suppliers/compare", element: <SupplierComparePage /> },
  { path: "suppliers/:id", element: <SupplierDetailPage /> },
  { path: "suppliers/:id/purchases", element: <SupplierDetailPage /> },
  { path: "suppliers/:id/payments", element: <SupplierDetailPage /> },
  { path: "suppliers/:id/products", element: <SupplierDetailPage /> },
  { path: "suppliers/:id/performance", element: <SupplierDetailPage /> },

  // Purchases
  { path: "purchases", element: <PurchaseListPage /> },
  { path: "purchases/:id", element: <PurchaseDetailPage /> },
  { path: "purchases/:id/receipts", element: <PurchaseDetailPage /> },
  { path: "purchase-orders/:id/invoices", element: <PurchaseInvoicesTab /> },
  { path: "receipts/:id", element: <ReceiptDetailPage /> },
  { path: "purchase-returns", element: <PurchaseReturnListPage /> },
  { path: "purchase-returns/:id", element: <PurchaseReturnDetailPage /> },

  // Sales
  { path: "sales", element: <SalesListPage /> },
  { path: "sales/:id", element: <SaleDetailPage /> },
  { path: "sales-returns", element: <SaleReturnListPage /> },
  { path: "sales-returns/:id", element: <SaleReturnDetailPage /> },

  // Payments
  { path: "payments", element: <PaymentListPage /> },
  { path: "payments/:id", element: <PaymentDetailPage /> },
  { path: "payments/settings", element: <PaymentGatewaySettingsPage /> },

  // Reports
  { path: "reports", element: <ReportsHomePage /> },
  { path: "reports/sales", element: <SalesReportPage /> },
  { path: "reports/profit", element: <PagePlaceholder title="Profit Analytics" /> },
  { path: "reports/inventory", element: <InventoryValuationPage /> },
  { path: "reports/branch", element: <BranchReportPage /> },
  { path: "reports/expenses", element: <ExpenseReportPage /> },
  { path: "reports/products", element: <ProductPerformancePage /> },
  { path: "reports/reorder", element: <ReorderReportPage /> },
  { path: "reports/reorder/:productId", element: <ReorderDetailPage /> },
  { path: "reports/risk", element: <InventoryRiskPage /> },
  { path: "reports/risk/:productId", element: <RiskDetailPage /> },

  // Notifications & Audit
  { path: "notifications", element: <NotificationListPage /> },
  { path: "notifications/preferences", element: <NotificationPreferencesPage /> },
  { path: "audit-logs", element: <AuditLogListPage /> },
  { path: "audit-logs/:id", element: <AuditLogDetailPage /> },

  // Settings & Search
  { path: "settings", element: <BusinessSettingsPage /> },
  { path: "search", element: <GlobalSearchPage /> },
{ path: "units", element: <UnitListPage /> },
{ path: "notifications", element: <NotificationListPage /> },
{ path: "notifications/preferences", element: <NotificationPreferencesPage /> },
{ path: "payments", element: <PaymentListPage /> },
{ path: "payments/:id", element: <PaymentDetailPage /> },
{ path: "payments/settings", element: <PaymentGatewaySettingsPage /> },
{ path: "audit-logs", element: <AuditLogListPage /> },
  { path: "audit-logs/:id", element: <PagePlaceholder title="Audit Log Details" /> },

  // POS nested under role base
  { path: "pos", element: <PosDashboardPage /> },
  { path: "pos/new-sale", element: <PosSalePage /> },
  { path: "pos/sales", element: <SalesListPage /> },
  { path: "pos/returns", element: <SaleReturnListPage /> },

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
      <RouteGuard allowedPortal="BUSINESS_MEMBER" allowedRoles={["OWNER", "MANAGER"]}>
        <BusinessLayout />
      </RouteGuard>
    ),
    children: businessChildren,
  },
  {
    path: "/inventory",
    element: (
      <RouteGuard allowedPortal="BUSINESS_MEMBER" allowedRoles={["OWNER", "MANAGER", "INVENTORY_STAFF"]}>
        <BusinessLayout />
      </RouteGuard>
    ),
    children: businessChildren,
  },
  {
    path: "/pos",
    element: (
      <RouteGuard allowedPortal="BUSINESS_MEMBER" allowedRoles={["OWNER", "MANAGER", "CASHIER"]}>
        <BusinessLayout />
      </RouteGuard>
    ),
    children: businessChildren,
  },
];

export default businessRoutes;
