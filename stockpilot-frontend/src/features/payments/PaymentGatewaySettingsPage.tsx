import { useEffect, useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';

export default function PaymentGatewaySettingsPage() {
  const toast = useToast();
  const [form, setForm] = useState({
    provider: 'RAZORPAY',
    keyReference: '',
    webhookSecretReference: '',
  });
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/payments/settings');
        const data = res.data?.data ?? res.data;
        if (!cancelled && data) {
          setForm({
            provider: data.provider ?? 'RAZORPAY',
            keyReference: data.keyReference ?? '',
            webhookSecretReference: data.webhookSecretReference ?? '',
          });
        }
      } catch {
        // Keep defaults if backend isn't ready
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/payments/settings', form);
      toast.success('Payment gateway settings saved');
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not save settings'));
    } finally {
      setSaving(false);
    }
  };

  const testConnection = async () => {
    setTesting(true);
    try {
      const res = await api.post('/payments/settings/test');
      toast.success('Connection OK', res.data?.message || 'Provider reachable');
    } catch (err: unknown) {
      toast.error('Connection failed', getErrorMessage(err, 'Check credentials/secrets'));
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="Payment Gateway Settings"
        subtitle="Provider credentials stored in secrets manager; database holds references only (FR-PAY-007)"
      />
      <Card padding="lg" className="max-w-xl">
        <CardHeader title="Gateway Configuration" />
        <CardBody>
          <form onSubmit={onSubmit} className="space-y-4">
            <Select
              label="Provider"
              value={form.provider}
              options={[
                { value: 'RAZORPAY', label: 'Razorpay' },
                { value: 'STRIPE', label: 'Stripe' },
              ]}
              onChange={(e) => setForm({ ...form, provider: e.target.value })}
            />
            <Input
              label="API Key Reference (secrets store name)"
              value={form.keyReference}
              onChange={(e) => setForm({ ...form, keyReference: e.target.value })}
            />
            <Input
              label="Webhook Secret Reference"
              value={form.webhookSecretReference}
              onChange={(e) =>
                setForm({ ...form, webhookSecretReference: e.target.value })
              }
            />
            <div className="flex gap-2 pt-2">
              <Button type="submit" loading={saving}>
                Save Gateway Settings
              </Button>
              <Button type="button" variant="secondary" loading={testing} onClick={testConnection}>
                Test Connection
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}