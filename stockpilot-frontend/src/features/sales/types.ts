export interface SaleLine {
  id?: string;
  productId: string;
  productName?: string;
  sku?: string;
  quantity: number;
  unitPrice: number;
  taxRate?: number;
  lineTotal?: number;
}

export interface SalePayment {
  id: string;
  method: 'CASH' | 'ONLINE_GATEWAY' | 'SPLIT';
  status: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  amount: number;
  currencyCode?: string;
  fxRate?: number;
  paidAt?: string | null;
}

export interface Sale {
  id: string;
  invoiceNumber: string;
  customerId?: string | null;
  customerName?: string | null;
  branchId?: string | null;
  branchName?: string | null;
  cashierName?: string | null;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentMethod: 'CASH' | 'ONLINE_GATEWAY' | 'SPLIT';
  paymentStatus: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  currencyCode?: string;
  fxRate?: number;
  createdAt: string;
  lines: SaleLine[];
  payments?: SalePayment[];
}