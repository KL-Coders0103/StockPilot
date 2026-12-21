import { useEffect, useState } from 'react';
import DataTable, { type Column } from '../../components/ui/DataTable';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface SupplierProductRow {
  id: string;
  name: string;
  sku: string;
  lastCost?: number;
  leadTimeDays?: number;
}

export default function SupplierProductsTab({ supplierId }: { supplierId: string }) {
  const [rows, setRows] = useState<SupplierProductRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/suppliers/${supplierId}/products`);
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setRows(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load supplier products'));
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

  const columns: Column<SupplierProductRow>[] = [
    { key: 'name', header: 'Product' },
    { key: 'sku', header: 'SKU' },
    {
      key: 'lastCost',
      header: 'Last Unit Cost',
      align: 'right',
      render: (r) => <MoneyDisplay amount={r.lastCost ?? 0} />,
    },
    {
      key: 'leadTimeDays',
      header: 'Lead Time',
      align: 'right',
      render: (r) => (r.leadTimeDays != null ? `${r.leadTimeDays} days` : '—'),
    },
  ];

  if (!loading && error) return <ErrorState description={error} />;

  return (
    <DataTable
      columns={columns}
      data={rows}
      rowKey={(r) => r.id}
      loading={loading}
      emptyTitle="No associated products"
      emptyDescription="Products sourced from this supplier will appear here."
    />
  );
}

