export interface Batch {
  id: string;
  productId: string;
  productName?: string;
  batchNumber: string;
  manufacturingDate?: string | null;
  expiryDate?: string | null;
  quantity: number;
  status: 'ACTIVE' | 'QUARANTINED' | 'EXPIRED';
}