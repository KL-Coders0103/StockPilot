import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useSuppliers } from './useSuppliers';
import SupplierFormModal from './SupplierFormModal';
import type { Supplier } from './types';
import { exportToCsv } from '../../utils/csvExport';
import { useNavigate } from 'react-router-dom';

export default function SupplierListPage() {
  const navigate = useNavigate();
  const { suppliers, loading, error, refetch } = useSuppliers();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Supplier | null>(null);

  const columns: Column<Supplier>[] = [
    {
      key: 'name',
      header: 'Supplier',
      render: (s) => (
        <div>
          <div className="font-medium">{s.name}</div>
          <div className="text-xs text-gray-500">{s.contactPerson || '—'}</div>
        </div>
      ),
    },
    { key: 'email', header: 'Email', render: (s) => s.email || '—' },
    { key: 'phone', header: 'Phone', render: (s) => s.phone || '—' },
    { key: 'gstin', header: 'GSTIN', render: (s) => s.gstin || '—' },
    {
      key: 'status',
      header: 'Status',
      render: (s) => (
        <Badge variant={s.status === 'ACTIVE' ? 'success' : 'danger'} dot>
          {s.status}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: '',
      render: (s) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setEditing(s);
            setModalOpen(true);
          }}
        >
          Edit
        </Button>
      ),
    },
  ];

  const handleExport = () => {
    exportToCsv('suppliers', suppliers, [
      { key: 'name', header: 'Name' },
      { key: 'email', header: 'Email' },
      { key: 'phone', header: 'Phone' },
      { key: 'gstin', header: 'GSTIN' },
      { key: 'status', header: 'Status' },
    ]);
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="Suppliers"
        subtitle="Manage supplier profiles and contacts (US-SUP-01)"
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={handleExport}>Export CSV</Button>
            <Button
              onClick={() => {
                setEditing(null);
                setModalOpen(true);
              }}
            >
              Add Supplier
            </Button>
          </div>
        }
      />

      {!loading && error ? (
        <EmptyState
          title="Could not load suppliers"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={suppliers}
          rowKey={(s) => s.id}
            loading={loading}
            onRowClick={(s) => navigate(`suppliers/${s.id}`)}
          emptyTitle="No suppliers yet"
          emptyDescription="Add suppliers to start creating purchase orders."
        />
      )}

      {modalOpen && (
        <SupplierFormModal
          key={editing?.id ?? 'new'}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSaved={refetch}
          supplier={editing}
        />
      )}
    </div>
  );
}