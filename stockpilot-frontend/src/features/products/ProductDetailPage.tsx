import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Tabs from '../../components/ui/Tabs';
import StockIndicator from '../../components/ui/StockIndicator';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { getProductDetail } from './useProducts';
import type { Product } from './types';
import ProductInventoryTab from './ProductInventoryTab';
import ProductSalesTab from './ProductSalesTab';
import ProductMovementsTab from './ProductMovementsTab';

function resolveTab(pathname: string): string {
  if (pathname.endsWith('/sales')) return 'sales';
  if (pathname.endsWith('/movements')) return 'movements';
  return 'inventory';
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<string>(() => resolveTab(location.pathname));

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const p = await getProductDetail(id);
        if (!cancelled) setProduct(p);
      } catch {
        if (!cancelled) setProduct(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="sp-page">
        <SkeletonLoader height="200px" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Product Details"
          backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        />
        <ErrorState title="Product not found" description="The requested product could not be found." />
      </div>
    );
  }

  const isArchived = product.status === 'ARCHIVED';

  return (
    <div className="sp-page">
      <PageHeader
        title={product.name}
        subtitle={`SKU: ${product.sku}`}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        actions={<Badge variant={isArchived ? 'danger' : 'success'} dot>{product.status}</Badge>}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card padding="md">
          <CardHeader title="Pricing" />
          <CardBody className="space-y-2 text-sm">
            <div>
              Selling Price:{' '}
              <b><MoneyDisplay amount={product.sellingPrice} currencyCode={product.currencyCode || 'INR'} /></b>
            </div>
            <div>
              Purchase Price:{' '}
              <MoneyDisplay amount={product.purchasePrice} currencyCode={product.currencyCode || 'INR'} />
            </div>
            <div>HSN Code: {product.hsnCode || '—'}</div>
            <div>Currency: {product.currencyCode || 'INR'}</div>
          </CardBody>
        </Card>
        <Card padding="md">
          <CardHeader title="Stock & Context" />
          <CardBody className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span>On-hand Quantity: <b>{product.onHandQty ?? 0} {product.unitName ?? ''}</b></span>
              <StockIndicator onHandQty={product.onHandQty ?? 0} reorderLevel={product.reorderLevel ?? 0} showCounts={false} />
            </div>
            <div>Category: {product.categoryName || '—'}</div>
            <div>Reorder Level: {product.reorderLevel ?? 0}</div>
            <div>Barcode: {product.barcode || '—'}</div>
          </CardBody>
        </Card>
      </div>

      <Card padding="lg">
        <Tabs
          activeKey={tab}
          onChange={setTab}
          items={[
            { key: 'inventory', label: 'Branch Inventory' },
            { key: 'sales', label: 'Sales History' },
            { key: 'movements', label: 'Movements' },
          ]}
        >
          {tab === 'inventory' && <ProductInventoryTab productId={product.id} />}
          {tab === 'sales' && <ProductSalesTab productId={product.id} />}
          {tab === 'movements' && <ProductMovementsTab productId={product.id} />}
        </Tabs>
      </Card>
    </div>
  );
}
