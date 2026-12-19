// frontend/src/features/purchases/PurchaseReceiveModal.tsx
import { useState } from "react";
import Modal from "../../components/UI/Modal";
import Input from "../../components/UI/Input";
import Button from "../../components/UI/Button";
import { api } from "../../services/api";
import { useToast } from "../../components/UI/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";
import type { PurchaseOrder } from "./types";


interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
  order: PurchaseOrder;
}

export default function PurchaseReceiveModal({
  open,
  onClose,
  onSaved,
  order,
}: Props) {
  const toast = useToast();
  const [received, setReceived] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      order.lines.map((l) => [
        l.id ?? l.productId,
        String(Math.max(0, l.orderedQty - (l.receivedQty ?? 0))),
      ]),
    ),
  );
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const lines = order.lines
        .map((l) => ({
          lineId: l.id,
          productId: l.productId,
          receivedQty: Number(received[l.id ?? l.productId] ?? 0),
        }))
        .filter((l) => l.receivedQty > 0);

      await api.post(`/purchase-orders/${order.id}/receive`, { lines });
      toast.success("Receipt posted", "Stock updated atomically");
      await onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error("Failed", getErrorMessage(err, "Could not post receipt"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Receive PO ${order.poNumber}`}
      size="md"
    >
      <form onSubmit={onSubmit} className="space-y-4">
        {order.lines.map((l) => {
          const key = l.id ?? l.productId;
          const remaining = Math.max(0, l.orderedQty - (l.receivedQty ?? 0));
          return (
            <div key={key} className="flex items-center gap-3">
              <div className="flex-1">
                <div className="font-medium text-sm">
                  {l.productName || l.productId}
                </div>
                <div className="text-xs text-gray-500">
                  Ordered: {l.orderedQty} | Remaining: {remaining}
                </div>
              </div>
              <div className="w-28">
                <Input
                  label="Receive"
                  type="number"
                  min="0"
                  max={String(remaining)}
                  value={received[key] ?? "0"}
                  onChange={(e) =>
                    setReceived({ ...received, [key]: e.target.value })
                  }
                />
              </div>
            </div>
          );
        })}
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Post Receipt
          </Button>
        </div>
      </form>
    </Modal>
  );
}
