import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useProductPerformance } from './useReports';
import type { ProductPerformanceItem } from './types';

export default function ProductPerformancePage() {
  const { items, loading, error, refetch } = useProductPerformance();

  const columns: Column<ProductPerformanceItem>[] = [
    { key: 'productName', header: 'Product' },
    { key: 'sku', header: 'SKU' },
    { key: 'quantitySold', header: 'Qty Sold', align: 'right' },
    {
      key: 'revenue',
      header: 'Revenue',
      align: 'right',
      render: (i) => `₹${Number(i.revenue ?? 0).toFixed(2)}`,
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Product Performance"
        subtitle="Top-selling and slow-moving products (US-AN-02)"
      />
      {!loading && error ? (
        <EmptyState
          title="Could not load product performance"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={items}
          rowKey={(i) => i.productId}
          loading={loading}
          emptyTitle="No performance data"
          emptyDescription="Product metrics appear after sales are recorded."
        />
      )}
    </div>
  );
}