import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Button from '../../components/ui/Button';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import Badge from '../../components/ui/Badge';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';

interface BatchBranchStock {
  branchId: string;
  branchName: string;
  quantity: number;
  status: string;
}

export default function BatchStockPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const [rows, setRows] = useState<BatchBranchStock[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/batches/${id}/stock`);
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setRows(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load batch stock'));
          setRows([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleQuarantine = async () => {
    if (!id) return;
    setBusy(true);
    try {
      await api.post(`/batches/${id}/quarantine`);
      toast.success('Batch quarantined');
      setRows((prev) => prev.map((r) => ({ ...r, status: 'QUARANTINED' })));
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not quarantine batch'));
    } finally {
      setBusy(false);
      setConfirmOpen(false);
    }
  };

  const columns: Column<BatchBranchStock>[] = [
    { key: 'branchName', header: 'Branch' },
    { key: 'quantity', header: 'Quantity', align: 'right' },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <Badge variant={r.status === 'ACTIVE' ? 'success' : 'warning'}>{r.status}</Badge>,
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Batch-wise Stock"
        subtitle={id ? `Batch ID: ${id}` : 'Stock across branches'}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        actions={<Button variant="danger" onClick={() => setConfirmOpen(true)}>Quarantine Batch</Button>}
      />

      {!loading && error ? (
        <ErrorState description={error} />
      ) : (
        <DataTable
          columns={columns}
          data={rows}
          rowKey={(r) => r.branchId}
          loading={loading}
          emptyTitle="No branch stock found"
          emptyDescription="Batch quantities distributed across branches will appear here."
        />
      )}

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleQuarantine}
        title="Quarantine this batch?"
        description="All remaining stock in this batch will be blocked from sales and transfers."
        confirmLabel="Quarantine"
        variant="danger"
        loading={busy}
      />
    </div>
  );
}
