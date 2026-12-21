import { useEffect, useState } from 'react';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface SupplierPaymentRow {
  id: string;
  reference?: string;
  paidAt: string;
  amount: number;
  currencyCode?: string;
  method?: string;
  status: string;
}

export default function SupplierPaymentsTab({ supplierId }: { supplierId: string }) {
  const [rows, setRows] = useState<SupplierPaymentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/suppliers/${supplierId}/payments`);
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setRows(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load supplier payments'));
          setRows([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [supplierId]);

  const columns: Column<SupplierPaymentRow>[] = [
    { key: 'reference', header: 'Reference', render: (r) => r.reference || r.id.slice(0, 8) },
    { key: 'paidAt', header: 'Date', render: (r) => new Date(r.paidAt).toLocaleDateString() },
    { key: 'method', header: 'Method', render: (r) => r.method || '—' },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (r) => <MoneyDisplay amount={r.amount} currencyCode={r.currencyCode} />,
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <Badge variant={r.status === 'PAID' ? 'success' : 'warning'}>{r.status}</Badge>,
    },
  ];

  if (!loading && error) return <ErrorState description={error} />;

  return (
    <DataTable
      columns={columns}
      data={rows}
      rowKey={(r) => r.id}
      loading={loading}
      emptyTitle="No payments recorded"
      emptyDescription="Payments made to this supplier will appear here."
    />
  );
}

