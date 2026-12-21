import { useEffect, useState } from 'react';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface CustomerSale {
  id: string;
  invoiceNumber: string;
  createdAt: string;
  total: number;
  currencyCode?: string;
  paymentStatus: string;
}

export default function CustomerSalesTab({ customerId }: { customerId: string }) {
  const [sales, setSales] = useState<CustomerSale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/customers/${customerId}/sales`);
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setSales(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load customer purchases'));
          setSales([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [customerId]);

  const columns: Column<CustomerSale>[] = [
    { key: 'invoiceNumber', header: 'Invoice' },
    { key: 'createdAt', header: 'Date', render: (s) => new Date(s.createdAt).toLocaleDateString() },
    {
      key: 'total',
      header: 'Total',
      align: 'right',
      render: (s) => <MoneyDisplay amount={s.total} currencyCode={s.currencyCode} />,
    },
    {
      key: 'paymentStatus',
      header: 'Status',
      render: (s) => (
        <Badge variant={s.paymentStatus === 'PAID' ? 'success' : 'warning'}>{s.paymentStatus}</Badge>
      ),
    },
  ];

  if (!loading && error) return <ErrorState description={error} />;

  return (
    <DataTable
      columns={columns}
      data={sales}
      rowKey={(s) => s.id}
      loading={loading}
      emptyTitle="No purchases yet"
      emptyDescription="Purchases made by this customer will appear here."
    />
  );
}
