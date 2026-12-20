import { useState } from "react";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { api } from "../../services/api";
import { useToast } from "../../components/ui/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
}

export default function StockTransferModal({ open, onClose, onSaved }: Props) {
  const toast = useToast();
  const [form, setForm] = useState({
    productId: "",
    fromBranchId: "",
    toBranchId: "",
    quantity: "0",
    reference: "",
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.fromBranchId === form.toBranchId) {
      toast.error(
        "Invalid transfer",
        "Source and destination branches must differ",
      );
      return;
    }
    setSaving(true);
    try {
      await api.post("/inventory/transfer", {
        productId: form.productId,
        fromBranchId: form.fromBranchId,
        toBranchId: form.toBranchId,
        quantity: Number(form.quantity),
        reference: form.reference,
      });
      toast.success("Transfer posted", "Paired movements created atomically");
      onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error("Failed", getErrorMessage(err, "Could not transfer stock"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Transfer Stock Between Branches"
      size="md"
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Product ID"
          value={form.productId}
          required
          onChange={(e) => setForm({ ...form, productId: e.target.value })}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="From Branch ID"
            value={form.fromBranchId}
            required
            onChange={(e) => setForm({ ...form, fromBranchId: e.target.value })}
          />
          <Input
            label="To Branch ID"
            value={form.toBranchId}
            required
            onChange={(e) => setForm({ ...form, toBranchId: e.target.value })}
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
        <Input
          label="Reference"
          placeholder="e.g. Branch replenishment"
          value={form.reference}
          onChange={(e) => setForm({ ...form, reference: e.target.value })}
        />
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Transfer
          </Button>
        </div>
      </form>
    </Modal>
  );
}
