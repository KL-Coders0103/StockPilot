import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useCustomers } from './useCustomers';
import CustomerFormModal from './CustomerFormModal';
import type { Customer } from './types';
import { exportToCsv } from '../../utils/csvExport';
import { useNavigate } from 'react-router-dom';

export default function CustomerListPage() {
  const navigate = useNavigate();
  const { customers, loading, error, refetch } = useCustomers();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Customer | null>(null);

  const columns: Column<Customer>[] = [
    {
      key: 'name',
      header: 'Customer',
      render: (c) => <span className="font-medium">{c.name}</span>,
    },
    { key: 'email', header: 'Email', render: (c) => c.email || '—' },
    { key: 'phone', header: 'Phone', render: (c) => c.phone || '—' },
    { key: 'gstin', header: 'GSTIN', render: (c) => c.gstin || '—' },
    {
      key: 'status',
      header: 'Status',
      render: (c) => (
        <Badge variant={c.status === 'ACTIVE' ? 'success' : 'danger'} dot>
          {c.status}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: '',
      render: (c) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setEditing(c);
            setModalOpen(true);
          }}
        >
          Edit
        </Button>
      ),
    },
  ];

  const handleExport = () => {
    exportToCsv('customers', customers, [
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
        title="Customers"
        subtitle="Manage customer records (US-CUST-01)"
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={handleExport}>Export CSV</Button>
            <Button
              onClick={() => {
                setEditing(null);
                setModalOpen(true);
              }}
            >
              Add Customer
            </Button>
          </div>
        }
      />

      {!loading && error ? (
        <EmptyState
          title="Could not load customers"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={customers}
          rowKey={(c) => c.id}
            loading={loading}
            onRowClick={(c) => navigate(`customers/${c.id}`)}
          emptyTitle="No customers yet"
          emptyDescription="Add customers to start tracking purchases and loyalty."
        />
      )}

      {modalOpen && (
        <CustomerFormModal
          key={editing?.id ?? 'new'}
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSaved={refetch}
          customer={editing}
        />
      )}
    </div>
  );
}