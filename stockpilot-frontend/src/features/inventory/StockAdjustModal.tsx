// frontend/src/features/inventory/StockAdjustModal.tsx
import { useState } from "react";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import { api } from "../../services/api";
import { useToast } from "../../components/ui/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
}

export default function StockAdjustModal({ open, onClose, onSaved }: Props) {
  const toast = useToast();
  const [form, setForm] = useState({
    productId: "",
    branchId: "",
    quantity: "0",
    direction: "IN" as "IN" | "OUT",
    reason: "",
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const qty = Math.abs(Number(form.quantity));
      if (!qty || Number.isNaN(qty)) {
        toast.error("Invalid quantity", "Enter a positive quantity");
        setSaving(false);
        return;
      }
      const signedQty = form.direction === "IN" ? qty : -qty;
      await api.post("/inventory/adjust", {
        productId: form.productId,
        branchId: form.branchId,
        quantity: signedQty,
        reason: form.reason,
      });
      toast.success("Stock adjusted", "New adjustment movement recorded");
      onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error("Failed", getErrorMessage(err, "Could not adjust stock"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Adjust Stock" size="md">
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Product ID"
          value={form.productId}
          required
          onChange={(e) => setForm({ ...form, productId: e.target.value })}
        />
        <Input
          label="Branch ID"
          value={form.branchId}
          required
          onChange={(e) => setForm({ ...form, branchId: e.target.value })}
        />
        <Select
          label="Direction"
          value={form.direction}
          onChange={(e) =>
            setForm({ ...form, direction: e.target.value as "IN" | "OUT" })
          }
          options={[
            { value: "IN", label: "Increase (+)" },
            { value: "OUT", label: "Decrease (−)" },
          ]}
          required
        />
        <Input
          label="Quantity"
          type="number"
          min="0"
          step="0.001"
          value={form.quantity}
          required
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />
        <Input
          label="Reason / Reference"
          placeholder="e.g. Physical count discrepancy"
          value={form.reason}
          required
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
        />
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Record Adjustment
          </Button>
        </div>
      </form>
    </Modal>
  );
}
