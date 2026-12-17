import { useState } from 'react';
import Modal from '../../components/UI/Modal';
import Input from '../../components/UI/Input';
import Checkbox from '../../components/UI/Checkbox';
import Button from '../../components/UI/Button';
import { api } from '../../services/api';
import { useToast } from '../../components/UI/ToastContext';
import type { Unit } from './useUnits';
import { getErrorMessage } from '../../utils/errorHelper';

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
  unit?: Unit | null;
}

export default function UnitFormModal({ open, onClose, onSaved, unit }: Props) {
  const toast = useToast();
  const [form, setForm] = useState({
    name: unit?.name ?? '',
    code: unit?.code ?? '',
    allowDecimal: unit?.allowDecimal ?? false,
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (unit) await api.put(`/units/${unit.id}`, form);
      else await api.patch('/units', form);
      toast.success(unit ? 'Unit updated' : 'Unit created');
      onSaved();
      onClose();
    } catch (err: unknown) {
  toast.error("Failed", getErrorMessage(err));
} finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={unit ? 'Edit Unit' : 'New Unit'}>
      <form onSubmit={onSubmit} className="space-y-4">
        <Input label="Unit Name" value={form.name} required
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input label="Short Code" placeholder="e.g. KG, PCS" value={form.code} required
          onChange={(e) => setForm({ ...form, code: e.target.value })} />
        <Checkbox label="Allow decimal quantity (for weighed goods)" checked={form.allowDecimal}
          onChange={(e) => setForm({ ...form, allowDecimal: e.target.checked })} />
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={saving}>Save</Button>
        </div>
      </form>
    </Modal>
  );
}