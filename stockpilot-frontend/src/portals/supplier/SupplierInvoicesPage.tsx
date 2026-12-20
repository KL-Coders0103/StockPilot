import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useSupplierInvoices } from '../../features/supplierPortal/useSupplierPortal';
import type { SupplierInvoice } from '../../features/supplierPortal/useSupplierPortal';

export default function SupplierInvoicesPage() {
  const { invoices, loading, error, refetch } = useSupplierInvoices();

  const columns: Column<SupplierInvoice>[] = [
    { key: 'invoiceNumber', header: 'Invoice Number' },
    { key: 'poNumber', header: 'PO Number', render: (i) => i.poNumber || '—' },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (i) => `₹${Number(i.amount ?? 0).toFixed(2)}`,
    },
    {
      key: 'createdAt',
      header: 'Uploaded',
      render: (i) => new Date(i.createdAt).toLocaleDateString(),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Invoices"
        subtitle="Invoices uploaded against purchase orders (US-SUPP-02)"
      />
      {!loading && error ? (
        <EmptyState
          title="Could not load invoices"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={invoices}
          rowKey={(i) => i.id}
          loading={loading}
          emptyTitle="No invoices uploaded"
          emptyDescription="Upload invoices against your purchase orders."
        />
      )}
    </div>
  );
}