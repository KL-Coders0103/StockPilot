import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';

export default function StockOutPage() {
  const toast = useToast();
  const [form, setForm] = useState({ productId: '', branchId: '', quantity: '', reason: '' });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/inventory/stock-out', {
        productId: form.productId,
        branchId: form.branchId,
        quantity: Number(form.quantity),
        reason: form.reason,
      });
      toast.success('Stock-out recorded');
      setForm({ productId: '', branchId: '', quantity: '', reason: '' });
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not record stock-out'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="sp-page">
      <PageHeader title="Stock Out" subtitle="Record traceable stock reduction (US-INV-02)" />
      <Card padding="lg">
        <CardHeader title="Stock-Out Form" />
        <CardBody>
          <form onSubmit={onSubmit} className="space-y-4 max-w-md">
            <Input label="Product ID" value={form.productId} required
              onChange={(e) => setForm({ ...form, productId: e.target.value })} />
            <Input label="Branch ID" value={form.branchId} required
              onChange={(e) => setForm({ ...form, branchId: e.target.value })} />
            <Input label="Quantity" type="number" min="0" step="0.001" value={form.quantity} required
              onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
            <Input label="Reason" value={form.reason} required
              onChange={(e) => setForm({ ...form, reason: e.target.value })} />
            <Button type="submit" loading={saving}>Record Stock-Out</Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}