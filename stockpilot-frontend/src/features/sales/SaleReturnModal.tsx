import { useState } from 'react';
import Modal from '../../components/ui/Modal';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';
import type { Sale } from './types';

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
  sale: Sale;
}

interface ReturnDraft {
  productId: string;
  quantity: string;
  disposition: 'RESTOCK' | 'DAMAGED' | 'QUARANTINE';
}

export default function SaleReturnModal({ open, onClose, onSaved, sale }: Props) {
  const toast = useToast();
  const [drafts, setDrafts] = useState<ReturnDraft[]>(
    (sale.lines ?? []).map((l) => ({
      productId: l.productId,
      quantity: '0',
      disposition: 'RESTOCK',
    }))
  );
  const [saving, setSaving] = useState(false);

  const updateDraft = (idx: number, patch: Partial<ReturnDraft>) =>
    setDrafts((prev) => prev.map((d, i) => (i === idx ? { ...d, ...patch } : d)));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const lines = drafts
      .map((d) => ({
        productId: d.productId,
        quantity: Number(d.quantity),
        disposition: d.disposition,
      }))
      .filter((l) => l.quantity > 0);

    if (lines.length === 0) {
      toast.error('No items selected', 'Enter a return quantity greater than 0');
      return;
    }

    setSaving(true);
    try {
      await api.post(`/sales/${sale.id}/returns`, { lines });
      toast.success('Sales return recorded', 'Stock and loyalty adjusted');
      await onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not record return'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Return Items — ${sale.invoiceNumber}`}
      size="lg"
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <p className="text-xs text-gray-500">
          Returned quantities cannot exceed the sold quantity. Stock disposition is explicit
          before inventory changes (US-RET-01).
        </p>

        {(sale.lines ?? []).map((line, idx) => (
          <div key={line.id ?? line.productId} className="flex items-center gap-3">
            <div className="flex-1">
              <div className="font-medium text-sm">{line.productName || line.productId}</div>
              <div className="text-xs text-gray-500">
                Sold: {line.quantity} | Unit: ₹{Number(line.unitPrice ?? 0).toFixed(2)}
              </div>
            </div>
            <div className="w-24">
              <Select
                label="Disposition"
                value={drafts[idx]?.disposition ?? 'RESTOCK'}
                onChange={(e) =>
                  updateDraft(idx, {
                    disposition: e.target.value as ReturnDraft['disposition'],
                  })
                }
                options={[
                  { value: 'RESTOCK', label: 'Restock' },
                  { value: 'DAMAGED', label: 'Damaged' },
                  { value: 'QUARANTINE', label: 'Quarantine' },
                ]}
              />
            </div>
            <div className="w-24">
              <Select
                label="Return Qty"
                value={drafts[idx]?.quantity ?? '0'}
                onChange={(e) => updateDraft(idx, { quantity: e.target.value })}
                options={Array.from({ length: Math.floor(line.quantity) + 1 }, (_, n) => ({
                  value: String(n),
                  label: String(n),
                }))}
              />
            </div>
          </div>
        ))}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Submit Return
          </Button>
        </div>
      </form>
    </Modal>
  );
}