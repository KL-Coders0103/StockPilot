// frontend/src/features/suppliers/SupplierFormModal.tsx
import { useState } from "react";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import TextArea from "../../components/ui/TextArea";
import Button from "../../components/ui/Button";
import { api } from "../../services/api";
import { useToast } from "../../components/ui/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";
import type { Supplier } from "./types";

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
  supplier?: Supplier | null;
}

export default function SupplierFormModal({
  open,
  onClose,
  onSaved,
  supplier,
}: Props) {
  const toast = useToast();
  const [form, setForm] = useState({
    name: supplier?.name ?? "",
    contactPerson: supplier?.contactPerson ?? "",
    email: supplier?.email ?? "",
    phone: supplier?.phone ?? "",
    gstin: supplier?.gstin ?? "",
    address: supplier?.address ?? "",
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (supplier) await api.put(`/suppliers/${supplier.id}`, form);
      else await api.post("/suppliers", form);
      toast.success(supplier ? "Supplier updated" : "Supplier created");
      await onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error("Failed", getErrorMessage(err, "Could not save supplier"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={supplier ? "Edit Supplier" : "New Supplier"}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Supplier Name"
          value={form.name}
          required
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Input
          label="Contact Person"
          value={form.contactPerson}
          onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <Input
            label="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>
        <Input
          label="GSTIN"
          value={form.gstin}
          onChange={(e) => setForm({ ...form, gstin: e.target.value })}
        />
        <TextArea
          label="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Save Supplier
          </Button>
        </div>
      </form>
    </Modal>
  );
}
