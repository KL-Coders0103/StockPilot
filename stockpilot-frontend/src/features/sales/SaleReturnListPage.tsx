import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import { useSaleReturns } from './useSaleReturns';
import type { SaleReturn } from './useSaleReturns';

const STATUS_VARIANT: Record<SaleReturn['status'], 'success' | 'warning' | 'danger'> = {
  SUBMITTED: 'warning',
  COMPLETED: 'success',
  CANCELLED: 'danger',
};

export default function SaleReturnListPage() {
  const { returns, loading, error, refetch } = useSaleReturns();

  const columns: Column<SaleReturn>[] = [
    {
      key: 'invoiceNumber',
      header: 'Original Invoice',
      render: (r) => r.invoiceNumber || r.saleId,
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
      header: 'Refund Total',
      align: 'right',
      render: (r) => <MoneyDisplay amount={r.totalAmount} />,
    },
    {
      key: 'createdAt',
      header: 'Date',
      render: (r) => new Date(r.createdAt).toLocaleString(),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Sales Returns"
        subtitle="Track returns against original sales (US-RET-01)"
      />

      {!loading && error ? (
        <EmptyState
          title="Could not load sales returns"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={returns}
          rowKey={(r) => r.id}
          loading={loading}
          emptyTitle="No sales returns"
          emptyDescription="Returns recorded from a sale detail page will appear here."
        />
      )}
    </div>
  );
}