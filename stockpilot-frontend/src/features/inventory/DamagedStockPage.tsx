import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import DataTable, { type Column } from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import BranchSelector from '../../components/ui/BranchSelector';
import ProductSearchInput from '../../components/ui/ProductSearchInput';
import QuantityInput from '../../components/ui/QuantityInput';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';
import { useStockMovements } from './useInventory';
import type { StockMovement } from './types';

export default function DamagedStockPage() {
  const toast = useToast();
  const { movements, loading, error, refetch } = useStockMovements({
    page: 0,
    size: 50,
    type: 'DAMAGED',
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ productId: '', branchId: '', quantity: '1', reason: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.productId || !form.branchId) {
      toast.error('Missing fields', 'Select both a product and branch');
      return;
    }
    setSaving(true);
    try {
      await api.post('/inventory/damaged', {
        productId: form.productId,
        branchId: form.branchId,
        quantity: Math.abs(Number(form.quantity)),
        reason: form.reason,
      });
      toast.success('Damaged stock recorded');
      setModalOpen(false);
      setForm({ productId: '', branchId: '', quantity: '1', reason: '' });
      await refetch();
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not record damaged stock'));
    } finally {
      setSaving(false);
    }
  };

  const columns: Column<StockMovement>[] = [
    { key: 'createdAt', header: 'Date', render: (m) => new Date(m.createdAt).toLocaleString() },
    { key: 'productName', header: 'Product', render: (m) => m.productName || m.productId },
    { key: 'branchName', header: 'Branch', render: (m) => m.branchName || m.branchId },
    { key: 'quantity', header: 'Qty', align: 'right', render: (m) => <Badge variant="danger">{m.quantity}</Badge> },
    { key: 'reason', header: 'Reason', render: (m) => m.reason || m.reference || '—' },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Damaged Stock"
        subtitle="Record and review damaged or unsellable inventory"
        actions={<Button onClick={() => setModalOpen(true)}>Record Damaged Stock</Button>}
      />

      {!loading && error ? (
        <ErrorState description={error} onRetry={refetch} />
      ) : (
        <DataTable
          columns={columns}
          data={movements}
          rowKey={(m) => m.id}
          loading={loading}
          emptyTitle="No damaged stock entries"
          emptyDescription="Recorded damaged stock movements will appear here."
        />
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Record Damaged Stock">
        <form onSubmit={handleSubmit} className="space-y-4">
          <ProductSearchInput label="Product" onChange={(p) => setForm((f) => ({ ...f, productId: p.id }))} />
          <BranchSelector value={form.branchId} onChange={(branchId) => setForm((f) => ({ ...f, branchId }))} required />
          <QuantityInput label="Damaged Quantity" value={form.quantity} onChange={(quantity) => setForm((f) => ({ ...f, quantity }))} required />
          <Input label="Reason" placeholder="e.g. Broken packaging during transit" value={form.reason} onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))} required />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="danger" loading={saving}>Save Entry</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
