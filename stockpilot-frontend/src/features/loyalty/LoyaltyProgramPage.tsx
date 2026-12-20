import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';
import { useLoyaltyProgram } from './useLoyalty';

export default function LoyaltyProgramPage() {
  const toast = useToast();
  const { program, refetch } = useLoyaltyProgram();
  const [form, setForm] = useState({
    earnRate: program?.earnRate ?? 1,
    redeemRate: program?.redeemRate ?? 0.01,
    minRedemption: program?.minRedemption ?? 100,
    expiryDays: program?.expiryDays ?? 365,
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/loyalty/program', form);
      toast.success('Loyalty program saved');
      await refetch();
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not save loyalty program'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="Loyalty Program"
        subtitle="Configure earn, redeem, expiry and minimum redemption (US-LOY-01)"
      />
      <Card padding="lg">
        <CardHeader title="Program Settings" />
        <CardBody>
          <form onSubmit={onSubmit} className="space-y-4 max-w-md">
            <Input
              label="Earn Rate (points per ₹1)"
              type="number"
              step="0.01"
              value={form.earnRate}
              onChange={(e) => setForm({ ...form, earnRate: Number(e.target.value) })}
            />
            <Input
              label="Redeem Rate (₹ per point)"
              type="number"
              step="0.01"
              value={form.redeemRate}
              onChange={(e) => setForm({ ...form, redeemRate: Number(e.target.value) })}
            />
            <Input
              label="Minimum Redemption Points"
              type="number"
              value={form.minRedemption}
              onChange={(e) => setForm({ ...form, minRedemption: Number(e.target.value) })}
            />
            <Input
              label="Expiry (days)"
              type="number"
              value={form.expiryDays}
              onChange={(e) => setForm({ ...form, expiryDays: Number(e.target.value) })}
            />
            <Button type="submit" loading={saving}>Save Program</Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}