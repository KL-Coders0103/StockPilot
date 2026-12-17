
export type MovementType =
  | 'STOCK_IN'
  | 'STOCK_OUT'
  | 'ADJUSTMENT'
  | 'TRANSFER_OUT'
  | 'TRANSFER_IN'
  | 'SALE'
  | 'SALE_RETURN'
  | 'PURCHASE_RECEIPT'
  | 'DAMAGED'
  | 'COUNT_RECONCILE';

export interface StockMovement {
  id: string;
  productId: string;
  productName?: string;
  sku?: string;
  branchId: string;
  branchName?: string;
  type: MovementType;
  quantity: number;          // signed: + for in, - for out
  reference?: string;        // PO number, sale invoice, adjustment reason, etc.
  reason?: string;
  actorId?: string;
  actorName?: string;
  createdAt: string;         // ISO timestamp
}

export interface InventoryBalance {
  productId: string;
  productName: string;
  sku: string;
  unitName?: string;
  onHand: number;
  reserved: number;
  available: number;
}

export interface StockCountLine {
  productId: string;
  productName: string;
  sku: string;
  systemQty: number;
  countedQty: number;
  difference: number;
}

export interface StockCount {
  id: string;
  branchId: string;
  branchName?: string;
  status: 'DRAFT' | 'SUBMITTED' | 'RECONCILED';
  createdAt: string;
  lines: StockCountLine[];
}