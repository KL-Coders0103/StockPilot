import { useEffect, useState } from 'react';
import DataTable, { type Column } from '../../components/ui/DataTable';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface ProductSaleRow {
  id: string;
  invoiceNumber: string;
  createdAt: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export default function ProductSalesTab({ productId }: { productId: string }) {
  const [rows, setRows] = useState<ProductSaleRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/products/${productId}/sales`);
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setRows(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load product sales'));
          setRows([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [productId]);

  const columns: Column<ProductSaleRow>[] = [
    { key: 'invoiceNumber', header: 'Invoice' },
    { key: 'createdAt', header: 'Date', render: (r) => new Date(r.createdAt).toLocaleDateString() },
    { key: 'quantity', header: 'Qty', align: 'right' },
    { key: 'unitPrice', header: 'Unit Price', align: 'right', render: (r) => <MoneyDisplay amount={r.unitPrice} /> },
    { key: 'lineTotal', header: 'Total', align: 'right', render: (r) => <MoneyDisplay amount={r.lineTotal} /> },
  ];

  if (!loading && error) return <ErrorState description={error} />;

  return (
    <DataTable
      columns={columns}
      data={rows}
      rowKey={(r) => r.id}
      loading={loading}
      emptyTitle="No sales history"
      emptyDescription="Sales containing this product will appear here."
    />
  );
}
