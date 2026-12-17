export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode?: string;
  hsnCode?: string;
  categoryId: string;
  categoryName?: string;
  unitId: string;
  unitName?: string;
  sellingPrice: number;
  purchasePrice?: number;
  taxRate?: number;
  isArchived: boolean;
  onHandQty?: number;
}