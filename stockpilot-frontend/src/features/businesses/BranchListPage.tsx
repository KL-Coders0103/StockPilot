import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useBranches } from './useBranches';
import BranchFormModal from './BranchFormModal';
import type { Branch } from './types';
import { exportToCsv } from '../../utils/csvExport';

export default function BranchListPage() {
  const { branches, loading, error, refetch } = useBranches();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Branch | null>(null);

  const columns: Column<Branch>[] = [
    { key: 'name', header: 'Branch Name', sortable: true },
    { key: 'code', header: 'Code' },
    { key: 'address', header: 'Address', render: (b) => b.address || '—' },
    { key: 'phone', header: 'Phone', render: (b) => b.phone || '—' },
    {
      key: 'status',
      header: 'Status',
      render: (b) => (
        <Badge variant={b.status === 'ACTIVE' ? 'success' : 'danger'} dot>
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

  const handleExport = () => {
    exportToCsv('branches', branches, [
      { key: 'name', header: 'Branch Name' },
      { key: 'code', header: 'Code' },
      { key: 'address', header: 'Address' },
      { key: 'phone', header: 'Phone' },
      { key: 'status', header: 'Status' },
    ]);
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="Branches"
        subtitle="Manage store locations and warehouses (US-BR-01)"
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={handleExport}>
              Export CSV
            </Button>
            <Button
              onClick={() => {
                setEditing(null);
                setModalOpen(true);
              }}
            >
              Add Branch
            </Button>
          </div>
        }
      />

      {!loading && error ? (
        <EmptyState
          title="Could not load branches"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={branches}
          rowKey={(b) => b.id}
          loading={loading}
          emptyTitle="No branches yet"
          emptyDescription="Create your first branch to start tracking stock by location."
        />
      )}

      {modalOpen && (
        <BranchFormModal
          key={editing?.id ?? 'new'}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSaved={refetch}
          branch={editing}
        />
      )}
    </div>
  );
}