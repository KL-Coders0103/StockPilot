import { useState } from 'react';
import Modal from '../../components/ui/Modal';
import Select from '../../components/ui/Select';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';
import type { PurchaseOrder } from './types';

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
  order: PurchaseOrder;
}

interface ReturnDraft {
  productId: string;
  quantity: string;
  creditMode: 'SUPPLIER_CREDIT' | 'REFUND' | 'ADJUSTMENT';
}

export default function PurchaseReturnModal({
  open,
  onClose,
  onSaved,
  order,
}: Props) {
  const toast = useToast();
  const [drafts, setDrafts] = useState<ReturnDraft[]>(
    (order.lines ?? []).map((l) => ({
      productId: l.productId,
      quantity: '0',
      creditMode: 'SUPPLIER_CREDIT',
    }))
  );
  const [reason, setReason] = useState('');
  const [saving, setSaving] = useState(false);

  const updateDraft = (idx: number, patch: Partial<ReturnDraft>) =>
    setDrafts((prev) => prev.map((d, i) => (i === idx ? { ...d, ...patch } : d)));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const lines = drafts
      .map((d) => ({
        productId: d.productId,
        quantity: Number(d.quantity),
        creditMode: d.creditMode,
      }))
      .filter((l) => l.quantity > 0);

    if (lines.length === 0) {
      toast.error('No items selected', 'Enter a return quantity greater than 0');
      return;
    }

    setSaving(true);
    try {
      await api.post(`/purchase-orders/${order.id}/returns`, { lines, reason });
      toast.success('Purchase return recorded', 'Stock and supplier credit updated');
      await onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not record purchase return'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Purchase Return — ${order.poNumber}`}
      size="lg"
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <p className="text-xs text-gray-500">
          Returns reference the original PO and items. Stock and supplier-credit treatment are
          explicit (US-PUR-RET-01).
        </p>

        {(order.lines ?? []).map((line, idx) => {
          const maxReturn = line.receivedQty ?? line.orderedQty;
          return (
            <div key={line.id ?? line.productId} className="flex items-center gap-3">
              <div className="flex-1">
                <div className="font-medium text-sm">{line.productName || line.productId}</div>
                <div className="text-xs text-gray-500">
                  Received: {line.receivedQty ?? 0} | Ordered: {line.orderedQty}
                </div>
              </div>
              <div className="w-40">
                <Select
                  label="Credit Mode"
                  value={drafts[idx]?.creditMode ?? 'SUPPLIER_CREDIT'}
                  onChange={(e) =>
                    updateDraft(idx, {
                      creditMode: e.target.value as ReturnDraft['creditMode'],
                    })
                  }
                  options={[
                    { value: 'SUPPLIER_CREDIT', label: 'Supplier Credit' },
                    { value: 'REFUND', label: 'Refund' },
                    { value: 'ADJUSTMENT', label: 'Adjustment' },
                  ]}
                />
              </div>
              <div className="w-24">
                <Input
                  label="Return Qty"
                  type="number"
                  min="0"
                  max={String(maxReturn)}
                  value={drafts[idx]?.quantity ?? '0'}
                  onChange={(e) => updateDraft(idx, { quantity: e.target.value })}
                />
              </div>
            </div>
          );
        })}

        <Input
          label="Reason"
          placeholder="e.g. Damaged goods / wrong item"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Submit Purchase Return
          </Button>
        </div>
      </form>
    </Modal>
  );
}