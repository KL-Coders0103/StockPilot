import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import ErrorState from '../../components/ui/ErrorState';
import { useStockMovements } from './useInventory';
import StockAdjustModal from './StockAdjustModal';
import type { StockMovement } from './types';

export default function StockAdjustmentListPage() {
  const { movements, loading, error, refetch } = useStockMovements({
    page: 0,
    size: 50,
    type: 'ADJUSTMENT',
  });
  const [modalOpen, setModalOpen] = useState(false);

  const columns: Column<StockMovement>[] = [
    { key: 'createdAt', header: 'Date', render: (m) => new Date(m.createdAt).toLocaleString() },
    { key: 'productName', header: 'Product', render: (m) => m.productName || m.productId },
    { key: 'branchName', header: 'Branch', render: (m) => m.branchName || m.branchId },
    {
      key: 'quantity',
      header: 'Qty Delta',
      align: 'right',
      render: (m) => (
        <Badge variant={m.quantity >= 0 ? 'success' : 'danger'}>
          {m.quantity >= 0 ? `+${m.quantity}` : m.quantity}
        </Badge>
      ),
    },
    { key: 'reason', header: 'Reason', render: (m) => m.reason || m.reference || '—' },
    { key: 'actorName', header: 'By', render: (m) => m.actorName || '—' },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Stock Adjustments"
        subtitle="Audit log of manual stock quantity adjustments"
        actions={<Button onClick={() => setModalOpen(true)}>New Adjustment</Button>}
      />

      {!loading && error ? (
        <ErrorState description={error} onRetry={refetch} />
      ) : (
        <DataTable
          columns={columns}
          data={movements}
          rowKey={(m) => m.id}
          loading={loading}
          emptyTitle="No adjustments recorded"
          emptyDescription="Manual stock adjustments will appear here."
        />
      )}

      {modalOpen && (
        <StockAdjustModal open={modalOpen} onClose={() => setModalOpen(false)} onSaved={refetch} />
      )}
    </div>
  );
}
