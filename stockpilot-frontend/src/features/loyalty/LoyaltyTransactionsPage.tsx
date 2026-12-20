import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useLoyaltyTransactions } from './useLoyalty';
import type { LoyaltyTransaction } from './types';

const TYPE_VARIANT: Record<LoyaltyTransaction['type'], 'success' | 'danger' | 'warning' | 'neutral'> = {
  EARN: 'success',
  REDEEM: 'warning',
  EXPIRE: 'danger',
  REVERSE: 'neutral',
};

export default function LoyaltyTransactionsPage() {
  const { transactions, loading, error, refetch } = useLoyaltyTransactions();

  const columns: Column<LoyaltyTransaction>[] = [
    { key: 'customerName', header: 'Customer' },
    {
      key: 'type',
      header: 'Type',
      render: (t) => <Badge variant={TYPE_VARIANT[t.type]}>{t.type}</Badge>,
    },
    {
      key: 'points',
      header: 'Points',
      align: 'right',
      render: (t) => (
        <span className={t.points >= 0 ? 'text-green-700 font-semibold' : 'text-red-700 font-semibold'}>
          {t.points > 0 ? `+${t.points}` : t.points}
        </span>
      ),
    },
    { key: 'reference', header: 'Reference', render: (t) => t.reference || '—' },
    {
      key: 'createdAt',
      header: 'Date',
      render: (t) => new Date(t.createdAt).toLocaleString(),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Loyalty Transactions"
        subtitle="Immutable points ledger (US-LOY-02, US-LOY-06)"
      />
      {!loading && error ? (
        <EmptyState title="Could not load ledger" description={error} action={<Button onClick={refetch}>Retry</Button>} />
      ) : (
        <DataTable
          columns={columns}
          data={transactions}
          rowKey={(t) => t.id}
          loading={loading}
          emptyTitle="No loyalty transactions"
          emptyDescription="Points earned, redeemed or expired will appear here."
        />
      )}
    </div>
  );
}