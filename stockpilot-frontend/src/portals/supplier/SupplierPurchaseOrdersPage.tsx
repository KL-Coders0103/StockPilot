import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useSupplierPurchaseOrders } from '../../features/supplierPortal/useSupplierPortal';
import type { SupplierPO } from '../../features/supplierPortal/useSupplierPortal';

export default function SupplierPurchaseOrdersPage() {
  const navigate = useNavigate();
  const { orders, loading, error, refetch } = useSupplierPurchaseOrders();

  const columns: Column<SupplierPO>[] = [
    { key: 'poNumber', header: 'PO Number', render: (o) => <span className="font-semibold">{o.poNumber}</span> },
    {
      key: 'createdAt',
      header: 'Date',
      render: (o) => new Date(o.createdAt).toLocaleDateString(),
    },
    {
      key: 'totalAmount',
      header: 'Total',
      align: 'right',
      render: (o) => `₹${Number(o.totalAmount ?? 0).toFixed(2)}`,
    },
    {
      key: 'status',
      header: 'Status',
      render: (o) => <Badge variant="info">{o.status}</Badge>,
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Assigned Purchase Orders"
        subtitle="Purchase orders assigned to your supplier account (US-SUPP-01)"
      />
      {!loading && error ? (
        <EmptyState
          title="Could not load purchase orders"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={orders}
          rowKey={(o) => o.id}
          loading={loading}
          onRowClick={(o) => navigate(o.id)}
          emptyTitle="No purchase orders assigned"
          emptyDescription="Orders assigned to your supplier account will appear here."
        />
      )}
    </div>
  );
}