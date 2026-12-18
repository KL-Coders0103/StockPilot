export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode?: string | null;
  hsnCode?: string | null;
  categoryId?: string | null;
  categoryName?: string | null;
  unitId?: string | null;
  unitName?: string | null;
  purchasePrice: number;
  sellingPrice: number;
  currencyCode?: string;
  reorderLevel?: number;
  onHandQty?: number;
  status: 'ACTIVE' | 'ARCHIVED';
}