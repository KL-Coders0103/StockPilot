import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import ProductSearchInput from '../../components/ui/ProductSearchInput';
import StockIndicator from '../../components/ui/StockIndicator';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import type { Product } from '../products/types';

export default function ProductLookupPage() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <div className="sp-page">
      <PageHeader title="Product Lookup" subtitle="Quickly check price, SKU, barcode and stock availability" />

      <Card padding="lg">
        <CardBody>
          <ProductSearchInput label="Scan barcode or search product" onChange={(product) => setSelected(product)} />
        </CardBody>
      </Card>

      {selected && (
        <Card padding="lg">
          <CardHeader
            title={selected.name}
            subtitle={`SKU: ${selected.sku}${selected.barcode ? ` · Barcode: ${selected.barcode}` : ''}`}
            action={<StockIndicator onHandQty={selected.onHandQty ?? 0} reorderLevel={selected.reorderLevel ?? 0} />}
          />
          <CardBody className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-(--color-text-muted)">Selling Price</div>
              <div className="text-xl font-bold mt-1">
                <MoneyDisplay amount={selected.sellingPrice} currencyCode={selected.currencyCode || 'INR'} />
              </div>
            </div>
            <div>
              <div className="text-(--color-text-muted)">On-hand Quantity</div>
              <div className="text-xl font-bold mt-1">{selected.onHandQty ?? 0} {selected.unitName ?? ''}</div>
            </div>
            <div>
              <div className="text-(--color-text-muted)">Reorder Level</div>
              <div className="text-xl font-bold mt-1">{selected.reorderLevel ?? 0}</div>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
