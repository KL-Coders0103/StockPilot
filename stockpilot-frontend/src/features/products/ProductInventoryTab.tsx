import { useEffect, useState } from 'react';
import DataTable, { type Column } from '../../components/ui/DataTable';
import StockIndicator from '../../components/ui/StockIndicator';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface BranchStockRow {
  branchId: string;
  branchName: string;
  onHandQty: number;
  reservedQty: number;
  reorderLevel: number;
}

export default function ProductInventoryTab({ productId }: { productId: string }) {
  const [rows, setRows] = useState<BranchStockRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/products/${productId}/inventory`);
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setRows(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load branch inventory'));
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

  const columns: Column<BranchStockRow>[] = [
    { key: 'branchName', header: 'Branch' },
    { key: 'onHandQty', header: 'On Hand', align: 'right' },
    { key: 'reservedQty', header: 'Reserved', align: 'right' },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <StockIndicator onHandQty={r.onHandQty} reserved={r.reservedQty} reorderLevel={r.reorderLevel} />
      ),
    },
  ];

  if (!loading && error) return <ErrorState description={error} />;

  return (
    <DataTable
      columns={columns}
      data={rows}
      rowKey={(r) => r.branchId}
      loading={loading}
      emptyTitle="No inventory rows"
      emptyDescription="Stock balances across branches will appear here."
    />
  );
}
