import { useState } from 'react';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import TextArea from '../../components/ui/TextArea';
import Button from '../../components/ui/Button';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';
import type { Expense } from './types';

interface Props {
  open: boolean;
  onClose: () => void;
  onSaved: () => void | Promise<void>;
  expense?: Expense | null;
}

const CATEGORIES = [
  { value: 'RENT', label: 'Rent' },
  { value: 'UTILITIES', label: 'Utilities' },
  { value: 'SALARY', label: 'Salary' },
  { value: 'TRANSPORT', label: 'Transport' },
  { value: 'PACKAGING', label: 'Packaging' },
  { value: 'OTHER', label: 'Other' },
];

export default function ExpenseFormModal({
  open,
  onClose,
  onSaved,
  expense,
}: Props) {
  const toast = useToast();
  const [form, setForm] = useState({
    category: expense?.category ?? 'OTHER',
    amount: expense?.amount ? String(expense.amount) : '',
    currencyCode: expense?.currencyCode ?? 'INR',
    expenseDate: expense?.expenseDate
      ? expense.expenseDate.slice(0, 10)
      : new Date().toISOString().slice(0, 10),
    description: expense?.description ?? '',
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        amount: Number(form.amount),
      };
      if (expense) await api.put(`/expenses/${expense.id}`, payload);
      else await api.post('/expenses', payload);
      toast.success(expense ? 'Expense updated' : 'Expense created');
      await onSaved();
      onClose();
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not save expense'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={expense ? 'Edit Expense' : 'New Expense'}
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <Select
          label="Category"
          value={form.category}
          required
          options={CATEGORIES}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Amount"
            type="number"
            min="0"
            step="0.01"
            value={form.amount}
            required
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
          <Input
            label="Currency"
            value={form.currencyCode}
            onChange={(e) => setForm({ ...form, currencyCode: e.target.value })}
          />
        </div>
        <Input
          label="Date"
          type="date"
          value={form.expenseDate}
          onChange={(e) => setForm({ ...form, expenseDate: e.target.value })}
        />
        <TextArea
          label="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            Save Expense
          </Button>
        </div>
      </form>
    </Modal>
  );
}