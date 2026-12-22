import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Button from '../../components/ui/Button';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import FileViewer from '../../components/ui/FileViewer';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface PurchaseInvoice {
  id: string;
  invoiceNumber: string;
  amount: number;
  currencyCode?: string;
  fileUrl?: string | null;
  uploadedAt: string;
}

export default function PurchaseInvoicesTab({ purchaseId }: { purchaseId?: string }) {
  const params = useParams<{ id: string }>();
  const resolvedId = purchaseId ?? params.id;
  const [invoices, setInvoices] = useState<PurchaseInvoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!resolvedId) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/purchase-orders/${resolvedId}/invoices`);
        if (!cancelled) {
          const data = res.data?.data ?? res.data ?? [];
          setInvoices(Array.isArray(data) ? data : []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load invoices'));
          setInvoices([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [resolvedId]);

  const columns: Column<PurchaseInvoice>[] = [
    { key: 'invoiceNumber', header: 'Invoice #' },
    { key: 'uploadedAt', header: 'Uploaded', render: (i) => new Date(i.uploadedAt).toLocaleDateString() },
    { key: 'amount', header: 'Amount', align: 'right', render: (i) => <MoneyDisplay amount={i.amount} currencyCode={i.currencyCode} /> },
    {
      key: 'file',
      header: '',
      align: 'right',
      render: (i) =>
        i.fileUrl ? (
          <Button variant="ghost" size="sm" onClick={() => setPreviewUrl(i.fileUrl ?? null)}>Preview</Button>
        ) : (
          <span className="text-xs text-(--color-text-muted)">No file</span>
        ),
    },
  ];

  if (!loading && error) return <ErrorState description={error} />;

  return (
    <>
      <DataTable
        columns={columns}
        data={invoices}
        rowKey={(i) => i.id}
        loading={loading}
        emptyTitle="No invoices attached"
        emptyDescription="Supplier invoices uploaded for this purchase order will appear here."
      />
      <FileViewer open={Boolean(previewUrl)} onClose={() => setPreviewUrl(null)} url={previewUrl} title="Supplier Invoice" />
    </>
  );
}
