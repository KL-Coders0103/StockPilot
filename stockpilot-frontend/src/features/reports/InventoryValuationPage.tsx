import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useInventoryValuation } from './useReports';
import type { InventoryValuationItem } from './types';

export default function InventoryValuationPage() {
  const { items, loading, error, refetch } = useInventoryValuation();

  const columns: Column<InventoryValuationItem>[] = [
    { key: 'productName', header: 'Product' },
    { key: 'sku', header: 'SKU' },
    { key: 'onHandQty', header: 'On Hand', align: 'right' },
    {
      key: 'unitCost',
      header: 'Unit Cost',
      align: 'right',
      render: (i) => `₹${Number(i.unitCost ?? 0).toFixed(2)}`,
    },
    {
      key: 'totalValue',
      header: 'Total Value',
      align: 'right',
      render: (i) => `₹${Number(i.totalValue ?? 0).toFixed(2)}`,
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Inventory Valuation"
        subtitle="Weighted average cost valuation (US-INV-08)"
      />
      {!loading && error ? (
        <EmptyState
          title="Could not load valuation"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={items}
          rowKey={(i) => i.productId}
          loading={loading}
          emptyTitle="No valuation data"
          emptyDescription="Valuation appears once stock movements exist."
        />
      )}
    </div>
  );
}