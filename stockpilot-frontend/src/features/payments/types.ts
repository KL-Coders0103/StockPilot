export interface PaymentRecord {
  id: string;
  saleId?: string | null;
  invoiceNumber?: string | null;
  method: 'CASH' | 'ONLINE_GATEWAY' | 'SPLIT';
  status: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  amount: number;
  currencyCode?: string;
  fxRate?: number;
  provider?: string | null;
  providerEventId?: string | null;
  paidAt?: string | null;
  createdAt: string;
}