import { useState } from "react";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import TextArea from "../../components/ui/TextArea";
import Button from "../../components/ui/Button";
import { api } from "../../services/api";
import { useToast } from "../../components/ui/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";
import type { Customer } from "./types";

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
  customer?: Customer | null;
}

export default function CustomerFormModal({
  open,
  onClose,
  onSaved,
  customer,
}: Props) {
  const toast = useToast();
  const [form, setForm] = useState({
    name: customer?.name ?? "",
    email: customer?.email ?? "",
    phone: customer?.phone ?? "",
    gstin: customer?.gstin ?? "",
    address: customer?.address ?? "",
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (customer) await api.put(`/customers/${customer.id}`, form);
      else await api.post("/customers", form);
      toast.success(customer ? "Customer updated" : "Customer created");
      await onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error("Failed", getErrorMessage(err, "Could not save customer"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={customer ? "Edit Customer" : "New Customer"}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Customer Name"
          value={form.name}
          required
          onChange={(e) => setForm({ ...form, name: e.target.value })}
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
            Save Customer
          </Button>
        </div>
      </form>
    </Modal>
  );
}
