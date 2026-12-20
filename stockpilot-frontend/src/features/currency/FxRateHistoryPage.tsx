import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { useFxRates } from './useCurrency';
import type { FxRate } from './types';

export default function FxRateHistoryPage() {
  const { rates, loading, error, refetch } = useFxRates();

  const columns: Column<FxRate>[] = [
    { key: 'baseCurrency', header: 'Base' },
    { key: 'quoteCurrency', header: 'Quote' },
    { key: 'rate', header: 'Rate', align: 'right' },
    {
      key: 'effectiveDate',
      header: 'Effective Date',
      render: (r) => new Date(r.effectiveDate).toLocaleDateString(),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="FX Rate History"
        subtitle="Append-only exchange rates (US-CUR-02)"
      />
      {!loading && error ? (
        <EmptyState title="Could not load FX rates" description={error} action={<Button onClick={refetch}>Retry</Button>} />
      ) : (
        <DataTable
          columns={columns}
          data={rates}
          rowKey={(r) => r.id}
          loading={loading}
          emptyTitle="No FX rates"
          emptyDescription="Historical FX rates are append-only and never overwritten."
        />
      )}
    </div>
  );
}
