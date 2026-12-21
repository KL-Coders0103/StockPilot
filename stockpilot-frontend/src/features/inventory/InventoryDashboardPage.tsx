import { Boxes, AlertTriangle, ArrowLeftRight, ClipboardCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import KPIWidget from '../../components/ui/KPIWidget';
import DataTable, { type Column } from '../../components/ui/DataTable';
import StockIndicator from '../../components/ui/StockIndicator';
import Button from '../../components/ui/Button';
import ErrorState from '../../components/ui/ErrorState';
import { useInventoryBalances, useStockCounts } from './useInventory';
import type { InventoryBalance } from './types';

export default function InventoryDashboardPage() {
  const { balances, loading, error, refetch } = useInventoryBalances();
  const { counts } = useStockCounts();

  const lowStock = balances.filter((b) => b.available <= 5);
  const outOfStock = balances.filter((b) => b.available <= 0).length;
  const openCounts = counts.filter((c) => c.status !== 'RECONCILED').length;

  const columns: Column<InventoryBalance>[] = [
    { key: 'productName', header: 'Product' },
    { key: 'sku', header: 'SKU' },
    { key: 'onHand', header: 'On Hand', align: 'right' },
    {
      key: 'status',
      header: 'Stock Status',
      render: (b) => <StockIndicator onHandQty={b.onHand} reserved={b.reserved} reorderLevel={5} />,
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Inventory Dashboard"
        subtitle="Stock levels, low-stock alerts and quick actions"
        actions={
          <div className="flex gap-2">
            <Link to="../stock-in"><Button variant="secondary">Stock In</Button></Link>
            <Link to="../transfers"><Button>Transfers</Button></Link>
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPIWidget title="Tracked SKUs" value={balances.length} icon={<Boxes size={18} />} />
        <KPIWidget
          title="Low Stock"
          value={lowStock.length}
          delta={lowStock.length > 0 ? 'Attention' : 'Healthy'}
          deltaVariant={lowStock.length > 0 ? 'warning' : 'success'}
          icon={<AlertTriangle size={18} />}
        />
        <KPIWidget
          title="Out of Stock"
          value={outOfStock}
          deltaVariant={outOfStock > 0 ? 'danger' : 'success'}
          icon={<ArrowLeftRight size={18} />}
        />
        <KPIWidget title="Open Stock Counts" value={openCounts} icon={<ClipboardCheck size={18} />} />
      </div>

      {!loading && error ? (
        <ErrorState description={error} onRetry={refetch} />
      ) : (
        <DataTable
          columns={columns}
          data={lowStock}
          rowKey={(b) => b.productId}
          loading={loading}
          emptyTitle="All stock levels healthy"
          emptyDescription="Products running low on available stock will appear here."
        />
      )}
    </div>
  );
}
