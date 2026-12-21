import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import ErrorState from '../../components/ui/ErrorState';
import { useStockMovements } from './useInventory';
import StockTransferModal from './StockTransferModal';
import type { StockMovement } from './types';

export default function StockTransferListPage() {
  const navigate = useNavigate();
  const { movements, loading, error, refetch } = useStockMovements({
    page: 0,
    size: 50,
    type: 'TRANSFER_OUT',
  });
  const [modalOpen, setModalOpen] = useState(false);

  const columns: Column<StockMovement>[] = [
    { key: 'createdAt', header: 'Date', render: (m) => new Date(m.createdAt).toLocaleString() },
    { key: 'productName', header: 'Product', render: (m) => m.productName || m.productId },
    { key: 'branchName', header: 'From Branch', render: (m) => m.branchName || m.branchId },
    { key: 'quantity', header: 'Qty', align: 'right', render: (m) => <Badge variant="info">{Math.abs(m.quantity)}</Badge> },
    { key: 'reference', header: 'Reference', render: (m) => m.reference || '—' },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Stock Transfers"
        subtitle="Inter-branch stock transfers with paired ledger movements"
        actions={<Button onClick={() => setModalOpen(true)}>New Transfer</Button>}
      />

      {!loading && error ? (
        <ErrorState description={error} onRetry={refetch} />
      ) : (
        <DataTable
          columns={columns}
          data={movements}
          rowKey={(m) => m.id}
          loading={loading}
          onRowClick={(m) => navigate(m.id)}
          emptyTitle="No transfers recorded"
          emptyDescription="Transfers between branches will appear here."
        />
      )}

      {modalOpen && (
        <StockTransferModal open={modalOpen} onClose={() => setModalOpen(false)} onSaved={refetch} />
      )}
    </div>
  );
}
