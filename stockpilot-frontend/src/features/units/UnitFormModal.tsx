// frontend/src/features/units/UnitFormModal.tsx
import { useState } from "react";
import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { api } from "../../services/api";
import { useToast } from "../../components/ui/ToastContext";
import { getErrorMessage } from "../../utils/errorHelper";
import type { Unit } from "./types";

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
  unit?: Unit | null;
}

export default function UnitFormModal({ open, onClose, onSaved, unit }: Props) {
  const toast = useToast();
  const [name, setName] = useState(unit?.name ?? "");
  const [abbreviation, setAbbreviation] = useState(unit?.abbreviation ?? "");
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { name, abbreviation };
      if (unit) await api.put(`/units/${unit.id}`, payload);
      else await api.post("/units", payload);
      toast.success(unit ? "Unit updated" : "Unit created");
      await onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error("Failed", getErrorMessage(err, "Could not save unit"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={unit ? "Edit Unit" : "New Unit"}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Input
          label="Unit Name"
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          label="Short Code"
          placeholder="e.g. KG, PCS"
          value={abbreviation}
          required
          onChange={(e) => setAbbreviation(e.target.value)}
        />
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
}
