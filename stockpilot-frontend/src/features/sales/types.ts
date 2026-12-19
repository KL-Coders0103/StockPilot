// frontend/src/features/sales/types.ts

export interface SaleLine {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  taxRate?: number;
  total: number;
}

export interface Sale {
  id: string;
  invoiceNumber: string;
  customerName?: string | null;
  branchName?: string | null;
  cashierName?: string | null;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentMethod: 'CASH' | 'ONLINE_GATEWAY' | 'SPLIT';
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  currencyCode: string;
  fxRate?: number;
  createdAt: string;
  lines: SaleLine[];
}