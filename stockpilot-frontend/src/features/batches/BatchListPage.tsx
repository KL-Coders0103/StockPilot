// frontend/src/features/batches/BatchListPage.tsx
import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import EmptyState from '../../components/ui/EmptyState';
import { useBatches } from './useBatches';
import BatchFormModal from './BatchFormModal';
import type { Batch } from './types';

const STATUS_VARIANT: Record<Batch['status'], 'success' | 'warning' | 'danger'> = {
  ACTIVE: 'success',
  QUARANTINED: 'warning',
  EXPIRED: 'danger',
};

export default function BatchListPage() {
  const [filter, setFilter] = useState<'all' | 'expiring' | 'expired'>('all');
  const { batches, loading, error, refetch } = useBatches({ filter });
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Batch | null>(null);

  const columns: Column<Batch>[] = [
    {
      key: 'batchNumber',
      header: 'Batch #',
      render: (b) => <span className="font-semibold">{b.batchNumber}</span>,
    },
    {
      key: 'productName',
      header: 'Product',
      render: (b) => b.productName || b.productId,
    },
    {
      key: 'manufacturingDate',
      header: 'Mfg Date',
      render: (b) =>
        b.manufacturingDate ? new Date(b.manufacturingDate).toLocaleDateString() : '—',
    },
    {
      key: 'expiryDate',
      header: 'Expiry Date',
      render: (b) =>
        b.expiryDate ? new Date(b.expiryDate).toLocaleDateString() : '—',
    },
    {
      key: 'quantity',
      header: 'Qty',
      align: 'right',
    },
    {
      key: 'status',
      header: 'Status',
      render: (b) => (
        <Badge variant={STATUS_VARIANT[b.status]} dot>
          {b.status}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: '',
      render: (b) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setEditing(b);
            setModalOpen(true);
          }}
        >
          Edit
        </Button>
      ),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Batches & Expiry"
        subtitle="Track batches, expiry dates and FEFO (US-BATCH-01)"
        actions={
          <Button
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
          >
            Add Batch
          </Button>
        }
      />

      <div className="mb-4 max-w-xs">
        <Select
          label="Filter"
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value as 'all' | 'expiring' | 'expired')
          }
          options={[
            { value: 'all', label: 'All batches' },
            { value: 'expiring', label: 'Expiring soon' },
            { value: 'expired', label: 'Expired' },
          ]}
        />
      </div>

      {!loading && error ? (
        <EmptyState
          title="Could not load batches"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={batches}
          rowKey={(b) => b.id}
          loading={loading}
          emptyTitle="No batches found"
          emptyDescription="Add batches to track manufacturing and expiry dates."
        />
      )}

      {modalOpen && (
        <BatchFormModal
          key={editing?.id ?? 'new'}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSaved={refetch}
          batch={editing}
        />
      )}
    </div>
  );
}