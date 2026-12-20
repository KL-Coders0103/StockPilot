import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useEInvoices } from './useTax';
import type { EInvoiceRecord } from './types';

export default function EInvoicePage() {
  const { items, loading, error, refetch } = useEInvoices();

  const columns: Column<EInvoiceRecord>[] = [
    { key: 'saleId', header: 'Sale ID' },
    { key: 'irn', header: 'IRN' },
    { key: 'ackNumber', header: 'Ack Number' },
    {
      key: 'status',
      header: 'Status',
      render: (i) => <Badge variant={i.status === 'GENERATED' ? 'success' : 'warning'}>{i.status}</Badge>,
    },
    {
      key: 'createdAt',
      header: 'Date',
      render: (i) => new Date(i.createdAt).toLocaleString(),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader title="E-Invoices (IRN)" subtitle="Immutable e-invoice records (US-GST-02)" />
      {!loading && error ? (
        <EmptyState title="Could not load e-invoices" description={error} action={<Button onClick={refetch}>Retry</Button>} />
      ) : (
        <DataTable
          columns={columns}
          data={items}
          rowKey={(i) => i.id}
          loading={loading}
          emptyTitle="No e-invoices generated"
          emptyDescription="IRN records appear for eligible GST sales."
        />
      )}
    </div>
  );
}