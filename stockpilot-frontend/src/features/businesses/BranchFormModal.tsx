// frontend/src/features/businesses/BranchFormModal.tsx
import { useState } from "react";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { api } from "../../services/api";
import { useToast } from "../../components/ui/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";
import type { Branch } from "./types";

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
  branch?: Branch | null;
}

export default function BranchFormModal({
  open,
  onClose,
  onSaved,
  branch,
}: Props) {
  const toast = useToast();
  const [form, setForm] = useState({
    name: branch?.name ?? "",
    code: branch?.code ?? "",
    address: branch?.address ?? "",
    phone: branch?.phone ?? "",
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (branch) await api.put(`/branches/${branch.id}`, form);
      else await api.post("/branches", form);
      toast.success(branch ? "Branch updated" : "Branch created");
      await onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error("Failed", getErrorMessage(err, "Could not save branch"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={branch ? "Edit Branch" : "New Branch"}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Branch Name"
          value={form.name}
          required
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Input
          label="Code"
          placeholder="e.g. MAIN"
          value={form.code}
          required
          onChange={(e) => setForm({ ...form, code: e.target.value })}
        />
        <Input
          label="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <Input
          label="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Save Branch
          </Button>
        </div>
      </form>
    </Modal>
  );
}
