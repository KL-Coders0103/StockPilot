import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import { usePurchaseReturns } from './usePurchaseReturns';
import type { PurchaseReturn } from './usePurchaseReturns';

const STATUS_VARIANT: Record<PurchaseReturn['status'], 'success' | 'warning' | 'danger'> = {
  SUBMITTED: 'warning',
  COMPLETED: 'success',
  CANCELLED: 'danger',
};

export default function PurchaseReturnListPage() {
  const { returns, loading, error, refetch } = usePurchaseReturns();

  const columns: Column<PurchaseReturn>[] = [
    {
      key: 'poNumber',
      header: 'PO Number',
      render: (r) => r.poNumber || r.poId,
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <Badge variant={STATUS_VARIANT[r.status]} dot>
          {r.status}
        </Badge>
      ),
    },
    {
      key: 'totalAmount',
      header: 'Return Value',
      align: 'right',
      render: (r) => <MoneyDisplay amount={r.totalAmount} />,
    },
    { key: 'reason', header: 'Reason', render: (r) => r.reason || '—' },
    {
      key: 'createdAt',
      header: 'Date',
      render: (r) => new Date(r.createdAt).toLocaleString(),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Purchase Returns"
        subtitle="Returns against purchase orders (US-PUR-RET-01, US-PUR-RET-02)"
      />

      {!loading && error ? (
        <EmptyState
          title="Could not load purchase returns"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={returns}
          rowKey={(r) => r.id}
          loading={loading}
          emptyTitle="No purchase returns"
          emptyDescription="Returns recorded from a purchase order will appear here."
        />
      )}
    </div>
  );
}