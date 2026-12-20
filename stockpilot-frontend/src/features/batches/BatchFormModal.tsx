// frontend/src/features/batches/BatchFormModal.tsx
import { useState } from 'react';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';
import { useProducts } from '../products/useProducts';
import type { Batch } from './types';

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
  batch?: Batch | null;
}

export default function BatchFormModal({ open, onClose, onSaved, batch }: Props) {
  const toast = useToast();
  const { products } = useProducts({ page: 0, size: 100, search: '', categoryId: '' });
  const [form, setForm] = useState({
    productId: batch?.productId ?? '',
    batchNumber: batch?.batchNumber ?? '',
    manufacturingDate: batch?.manufacturingDate?.slice(0, 10) ?? '',
    expiryDate: batch?.expiryDate?.slice(0, 10) ?? '',
    quantity: String(batch?.quantity ?? '0'),
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        productId: form.productId,
        batchNumber: form.batchNumber,
        manufacturingDate: form.manufacturingDate || null,
        expiryDate: form.expiryDate || null,
        quantity: Number(form.quantity),
      };
      if (batch) await api.put(`/batches/${batch.id}`, payload);
      else await api.post('/batches', payload);
      toast.success(batch ? 'Batch updated' : 'Batch created');
      await onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not save batch'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={batch ? 'Edit Batch' : 'Add Batch'}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Product</label>
          <select
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            value={form.productId}
            required
            onChange={(e) => setForm({ ...form, productId: e.target.value })}
          >
            <option value="">Select product</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.sku})
              </option>
            ))}
          </select>
        </div>
        <Input
          label="Batch Number"
          value={form.batchNumber}
          required
          onChange={(e) => setForm({ ...form, batchNumber: e.target.value })}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Manufacturing Date"
            type="date"
            value={form.manufacturingDate}
            onChange={(e) => setForm({ ...form, manufacturingDate: e.target.value })}
          />
          <Input
            label="Expiry Date"
            type="date"
            value={form.expiryDate}
            onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
          />
        </div>
        <Input
          label="Quantity"
          type="number"
          min="0"
          step="0.001"
          value={form.quantity}
          required
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Save Batch
          </Button>
        </div>
      </form>
    </Modal>
  );
}