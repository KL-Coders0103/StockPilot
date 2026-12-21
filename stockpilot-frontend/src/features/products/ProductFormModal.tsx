import { useState } from "react";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import { api } from "../../services/api";
import { useToast } from "../../components/ui/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";
import { useCategories } from "../categories/useCategories";
import { useUnits } from "../units/useUnits";
import type { Product } from "./types";

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
  product?: Product | null;
}

export default function ProductFormModal({
  open,
  onClose,
  onSaved,
  product,
}: Props) {
  const toast = useToast();
  const { categories } = useCategories();
  const { units } = useUnits();

  const [form, setForm] = useState({
    name: product?.name ?? "",
    sku: product?.sku ?? "",
    barcode: product?.barcode ?? "",
    hsnCode: product?.hsnCode ?? "",
    categoryId: product?.categoryId ?? "",
    unitId: product?.unitId ?? "",
    purchasePrice: product?.purchasePrice ?? 0,
    sellingPrice: product?.sellingPrice ?? 0,
    reorderLevel: product?.reorderLevel ?? 0,
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        sku: form.sku,
        barcode: form.barcode || null,
        hsnCode: form.hsnCode || null,
        categoryId: form.categoryId || null,
        unitId: form.unitId || null,
        purchasePrice: Number(form.purchasePrice),
        sellingPrice: Number(form.sellingPrice),
        reorderLevel: Number(form.reorderLevel),
        currencyCode: "INR",
      };
      if (product) await api.put(`/products/${product.id}`, payload);
      else await api.post("/products", payload);
      toast.success(product ? "Product updated" : "Product created");
      await onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error(
        "Failed",
        getErrorMessage(err, "Check SKU/barcode uniqueness"),
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={product ? "Edit Product" : "Add Product"}
      size="lg"
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Product Name"
            value={form.name}
            required
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            label="SKU"
            value={form.sku}
            required
            hint="Unique per business"
            onChange={(e) => setForm({ ...form, sku: e.target.value })}
          />
          <Input
            label="Barcode"
            value={form.barcode}
            onChange={(e) => setForm({ ...form, barcode: e.target.value })}
          />
          <Input
            label="HSN Code"
            value={form.hsnCode}
            onChange={(e) => setForm({ ...form, hsnCode: e.target.value })}
          />
          <Select
            label="Category"
            value={form.categoryId}
            options={[
              { value: "", label: "Select category" },
              ...categories.map((c) => ({ value: c.id, label: c.name })),
            ]}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
          />
          <Select
            label="Unit"
            value={form.unitId}
            options={[
              { value: "", label: "Select unit" },
              ...units.map((u) => ({
                value: u.id,
                label: `${u.name} (${u.abbreviation})`,
              })),
            ]}
            onChange={(e) => setForm({ ...form, unitId: e.target.value })}
          />
          <Input
            label="Purchase Price"
            type="number"
            step="0.01"
            value={form.purchasePrice}
            onChange={(e) =>
              setForm({ ...form, purchasePrice: Number(e.target.value) })
            }
          />
          <Input
            label="Selling Price"
            type="number"
            step="0.01"
            value={form.sellingPrice}
            required
            onChange={(e) =>
              setForm({ ...form, sellingPrice: Number(e.target.value) })
            }
          />
          <Input
            label="Reorder Level"
            type="number"
            step="0.001"
            value={form.reorderLevel}
            onChange={(e) =>
              setForm({ ...form, reorderLevel: Number(e.target.value) })
            }
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Save Product
          </Button>
        </div>
      </form>
    </Modal>
  );
}
