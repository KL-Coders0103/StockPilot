// frontend/src/features/purchases/PurchaseFormModal.tsx
import { useState } from "react";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import { api } from "../../services/api";
import { useToast } from "../../components/ui/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";
import { useSuppliers } from "../suppliers/useSuppliers";
import { useBranches } from "../businesses/useBranches";
import { useProducts } from "../products/useProducts";

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
}

interface LineDraft {
  productId: string;
  orderedQty: string;
  unitPrice: string;
}

export default function PurchaseFormModal({ open, onClose, onSaved }: Props) {
  const toast = useToast();
  const { suppliers } = useSuppliers();
  const { branches } = useBranches();
  const { products } = useProducts({
    page: 0,
    size: 100,
    search: "",
    categoryId: "",
  });

  const [supplierId, setSupplierId] = useState("");
  const [branchId, setBranchId] = useState("");
  const [lines, setLines] = useState<LineDraft[]>([
    { productId: "", orderedQty: "1", unitPrice: "0" },
  ]);
  const [saving, setSaving] = useState(false);

  const addLine = () =>
    setLines((prev) => [
      ...prev,
      { productId: "", orderedQty: "1", unitPrice: "0" },
    ]);

  const updateLine = (idx: number, patch: Partial<LineDraft>) =>
    setLines((prev) =>
      prev.map((l, i) => (i === idx ? { ...l, ...patch } : l)),
    );

  const removeLine = (idx: number) =>
    setLines((prev) => prev.filter((_, i) => i !== idx));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supplierId || !branchId) {
      toast.error("Missing fields", "Select supplier and branch");
      return;
    }
    const validLines = lines.filter(
      (l) => l.productId && Number(l.orderedQty) > 0,
    );
    if (validLines.length === 0) {
      toast.error("No lines", "Add at least one product line");
      return;
    }
    setSaving(true);
    try {
      await api.post("/purchase-orders", {
        supplierId,
        branchId,
        lines: validLines.map((l) => ({
          productId: l.productId,
          orderedQty: Number(l.orderedQty),
          unitPrice: Number(l.unitPrice),
        })),
      });
      toast.success("Purchase order created");
      await onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error("Failed", getErrorMessage(err, "Could not create PO"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="New Purchase Order" size="lg">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Supplier"
            value={supplierId}
            required
            options={[
              { value: "", label: "Select supplier" },
              ...suppliers.map((s) => ({ value: s.id, label: s.name })),
            ]}
            onChange={(e) => setSupplierId(e.target.value)}
          />
          <Select
            label="Branch"
            value={branchId}
            required
            options={[
              { value: "", label: "Select branch" },
              ...branches.map((b) => ({
                value: b.id,
                label: `${b.name} (${b.code})`,
              })),
            ]}
            onChange={(e) => setBranchId(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <h4 className="font-semibold text-sm">Product Lines</h4>
            <Button type="button" variant="secondary" onClick={addLine}>
              + Add Line
            </Button>
          </div>
          {lines.map((line, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2 items-end">
              <div className="col-span-6">
                <Select
                  label="Product"
                  value={line.productId}
                  options={[
                    { value: "", label: "Select product" },
                    ...products.map((p) => ({
                      value: p.id,
                      label: `${p.name} (${p.sku})`,
                    })),
                  ]}
                  onChange={(e) =>
                    updateLine(idx, { productId: e.target.value })
                  }
                />
              </div>
              <div className="col-span-2">
                <Input
                  label="Qty"
                  type="number"
                  min="1"
                  value={line.orderedQty}
                  onChange={(e) =>
                    updateLine(idx, { orderedQty: e.target.value })
                  }
                />
              </div>
              <div className="col-span-3">
                <Input
                  label="Unit Price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={line.unitPrice}
                  onChange={(e) =>
                    updateLine(idx, { unitPrice: e.target.value })
                  }
                />
              </div>
              <div className="col-span-1">
                <Button
                  type="button"
                  variant="danger"
                  onClick={() => removeLine(idx)}
                  disabled={lines.length === 1}
                >
                  ×
                </Button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Create Draft PO
          </Button>
        </div>
      </form>
    </Modal>
  );
}
