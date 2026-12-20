export type PurchaseStatus =
  | 'DRAFT'
  | 'SUBMITTED'
  | 'PARTIALLY_RECEIVED'
  | 'RECEIVED'
  | 'CLOSED'
  | 'CANCELLED';

export interface PurchaseLine {
  id?: string;
  productId: string;
  productName?: string;
  sku?: string;
  orderedQty: number;
  receivedQty?: number;
  unitPrice: number;
  lineTotal?: number;
}

export interface PurchaseReceipt {
  id: string;
  poId: string;
  receivedAt: string;
  receivedBy?: string;
  notes?: string;
  lines?: Array<{ productId: string; productName?: string; receivedQty: number }>;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  supplierName?: string;
  branchId: string;
  branchName?: string;
  status: PurchaseStatus;
  totalAmount: number;
  currencyCode?: string;
  createdAt: string;
  lines: PurchaseLine[];
  receipts?: PurchaseReceipt[];
}