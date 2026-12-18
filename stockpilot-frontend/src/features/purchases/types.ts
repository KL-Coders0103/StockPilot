// frontend/src/features/purchases/types.ts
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
  createdAt: string;
  lines: PurchaseLine[];
}