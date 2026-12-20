export interface GstConfig {
  gstin?: string;
  taxInclusive: boolean;
}

export interface EInvoiceRecord {
  id: string;
  saleId: string;
  irn: string;
  ackNumber: string;
  status: string;
  createdAt: string;
}