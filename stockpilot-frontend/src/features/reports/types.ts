export interface SalesReportSummary {
  totalSales: number;
  totalOrders: number;
  averageOrderValue: number;
}

export interface InventoryValuationItem {
  productId: string;
  productName: string;
  sku: string;
  onHandQty: number;
  unitCost: number;
  totalValue: number;
}

export interface ProductPerformanceItem {
  productId: string;
  productName: string;
  sku: string;
  quantitySold: number;
  revenue: number;
}