import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import EmptyState from '../../components/ui/EmptyState';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import { usePayments } from './usePayments';
import type { PaymentRecord } from './types';

const STATUS_VARIANT: Record<PaymentRecord['status'], 'success' | 'warning' | 'danger' | 'neutral'> = {
  PAID: 'success',
  PENDING: 'warning',
  FAILED: 'danger',
  REFUNDED: 'neutral',
};

export default function PaymentListPage() {
  const navigate = useNavigate();
  const { payments, loading, error, refetch } = usePayments();
  const [statusFilter, setStatusFilter] = useState('');

  const filtered = statusFilter
    ? payments.filter((p) => p.status === statusFilter)
    : payments;

  const columns: Column<PaymentRecord>[] = [
    {
      key: 'invoiceNumber',
      header: 'Invoice',
      render: (p) => p.invoiceNumber || p.saleId || '—',
    },
    {
      key: 'method',
      header: 'Method',
      render: (p) => <Badge variant="info">{p.method.replace('_', ' ')}</Badge>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (p) => (
        <Badge variant={STATUS_VARIANT[p.status]} dot>
          {p.status}
        </Badge>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (p) => (
        <MoneyDisplay amount={p.amount} currencyCode={p.currencyCode} fxRate={p.fxRate} />
      ),
    },
    {
      key: 'createdAt',
      header: 'Date',
      render: (p) => new Date(p.createdAt).toLocaleString(),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Payments"
        subtitle="Payment transaction history and gateway status (FR-PAY-008)"
        actions={
          <Link to="settings">
            <Button variant="secondary">Gateway Settings</Button>
          </Link>
        }
      />

      <div className="mb-4 max-w-xs">
        <Select
          label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          options={[
            { value: '', label: 'All statuses' },
            { value: 'PAID', label: 'Paid' },
            { value: 'PENDING', label: 'Pending' },
            { value: 'FAILED', label: 'Failed' },
            { value: 'REFUNDED', label: 'Refunded' },
          ]}
        />
      </div>

      {!loading && error ? (
        <EmptyState
          title="Could not load payments"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={filtered}
          rowKey={(p) => p.id}
          loading={loading}
          onRowClick={(p) => navigate(`payments/${p.id}`)}
          emptyTitle="No payments recorded"
          emptyDescription="Payments from POS sales and subscription billing appear here."
        />
      )}
    </div>
  );
}