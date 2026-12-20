import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Checkbox from '../../components/ui/Checkbox';
import Button from '../../components/ui/Button';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';
import { useGstConfig } from './useTax';

export default function GstConfigPage() {
  const toast = useToast();
  const { config, refetch } = useGstConfig();
  const [form, setForm] = useState({
    gstin: config?.gstin ?? '',
    taxInclusive: config?.taxInclusive ?? false,
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/tax/config', form);
      toast.success('GST configuration saved');
      await refetch();
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not save GST config'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="GST & Tax Configuration"
        subtitle="Configure GSTIN and inclusive/exclusive pricing (US-GST-01)"
      />
      <Card padding="lg">
        <CardHeader title="GST Settings" />
        <CardBody>
          <form onSubmit={onSubmit} className="space-y-4 max-w-md">
            <Input
              label="GSTIN"
              value={form.gstin}
              onChange={(e) => setForm({ ...form, gstin: e.target.value })}
            />
            <Checkbox
              label="Prices include tax (tax-inclusive)"
              checked={form.taxInclusive}
              onChange={(e) => setForm({ ...form, taxInclusive: e.target.checked })}
            />
            <Button type="submit" loading={saving}>Save GST Config</Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}