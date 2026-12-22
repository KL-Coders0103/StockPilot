import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import ErrorState from '../../components/ui/ErrorState';
import { useStockMovements } from '../inventory/useInventory';
import type { StockMovement } from '../inventory/types';

export default function ProductMovementsTab({ productId }: { productId: string }) {
  const { movements, loading, error, refetch } = useStockMovements({
    page: 0,
    size: 50,
    productId,
  });

  const columns: Column<StockMovement>[] = [
    { key: 'createdAt', header: 'Date', render: (m) => new Date(m.createdAt).toLocaleString() },
    { key: 'branchName', header: 'Branch', render: (m) => m.branchName || m.branchId },
    { key: 'type', header: 'Type', render: (m) => <Badge variant="info">{m.type}</Badge> },
    {
      key: 'quantity',
      header: 'Qty',
      align: 'right',
      render: (m) => (
        <span className={m.quantity >= 0 ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
          {m.quantity >= 0 ? `+${m.quantity}` : m.quantity}
        </span>
      ),
    },
    { key: 'reference', header: 'Reference', render: (m) => m.reference || m.reason || '—' },
  ];

  if (!loading && error) return <ErrorState description={error} onRetry={refetch} />;

  return (
    <DataTable
      columns={columns}
      data={movements}
      rowKey={(m) => m.id}
      loading={loading}
      emptyTitle="No stock movements"
      emptyDescription="Inventory ledger movements for this product will appear here."
    />
  );
}
