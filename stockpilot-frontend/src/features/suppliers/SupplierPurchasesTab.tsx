import { useEffect, useState } from 'react';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface SupplierPurchaseRow {
  id: string;
  poNumber: string;
  createdAt: string;
  totalAmount: number;
  currencyCode?: string;
  status: string;
}

export default function SupplierPurchasesTab({ supplierId }: { supplierId: string }) {
  const [rows, setRows] = useState<SupplierPurchaseRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/suppliers/${supplierId}/purchases`);
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setRows(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load supplier purchases'));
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

  const columns: Column<SupplierPurchaseRow>[] = [
    { key: 'poNumber', header: 'PO Number' },
    { key: 'createdAt', header: 'Date', render: (r) => new Date(r.createdAt).toLocaleDateString() },
    {
      key: 'totalAmount',
      header: 'Total',
      align: 'right',
      render: (r) => <MoneyDisplay amount={r.totalAmount} currencyCode={r.currencyCode} />,
    },
    { key: 'status', header: 'Status', render: (r) => <Badge variant="info">{r.status}</Badge> },
  ];

  if (!loading && error) return <ErrorState description={error} />;

  return (
    <DataTable
      columns={columns}
      data={rows}
      rowKey={(r) => r.id}
      loading={loading}
      emptyTitle="No purchases yet"
      emptyDescription="Purchase orders placed with this supplier will appear here."
    />
  );
}

