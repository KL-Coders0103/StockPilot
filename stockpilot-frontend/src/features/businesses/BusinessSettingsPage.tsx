import { useEffect, useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';

interface BusinessProfile {
  name: string;
  businessType: string;
  defaultCurrency: string;
  reportingCurrency: string;
}

const BUSINESS_TYPES = [
  { value: 'GROCERY', label: 'Grocery / Kirana' },
  { value: 'ELECTRONICS', label: 'Electronics' },
  { value: 'CLOTHING', label: 'Clothing / Apparel' },
  { value: 'PHARMACY', label: 'Pharmacy' },
  { value: 'HARDWARE', label: 'Hardware' },
  { value: 'STATIONERY', label: 'Stationery' },
  { value: 'OTHER', label: 'Other' },
];

const CURRENCIES = [
  { value: 'INR', label: 'INR — Indian Rupee' },
  { value: 'USD', label: 'USD — US Dollar' },
  { value: 'EUR', label: 'EUR — Euro' },
  { value: 'GBP', label: 'GBP — British Pound' },
  { value: 'AED', label: 'AED — UAE Dirham' },
];

export default function BusinessSettingsPage() {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<BusinessProfile>({
    name: '',
    businessType: 'GROCERY',
    defaultCurrency: 'INR',
    reportingCurrency: 'INR',
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/businesses/current');
        const data = res.data?.data ?? res.data;
        if (!cancelled && data) {
          setForm({
            name: data.name ?? '',
            businessType: data.businessType ?? 'GROCERY',
            defaultCurrency: data.defaultCurrency ?? 'INR',
            reportingCurrency: data.reportingCurrency ?? 'INR',
          });
        }
      } catch {
        // If not implemented yet, keep defaults
      } finally {
        if (!cancelled) setLoading(false);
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
      await api.put('/businesses/current', form);
      toast.success('Business settings saved');
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not save business settings'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <SkeletonLoader height="160px" />
      </div>
    );
  }

  return (
    <div className="sp-page">
      <PageHeader
        title="Business Settings"
        subtitle="Manage business profile, default currency and reporting currency (US-BIZ-01)"
      />

      <Card padding="lg" className="max-w-2xl">
        <CardHeader title="Business Profile" />
        <CardBody>
          <form onSubmit={onSubmit} className="space-y-4">
            <Input
              label="Business Name"
              value={form.name}
              required
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <Select
              label="Business Type"
              value={form.businessType}
              options={BUSINESS_TYPES}
              onChange={(e) => setForm({ ...form, businessType: e.target.value })}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Default Currency"
                value={form.defaultCurrency}
                options={CURRENCIES}
                onChange={(e) =>
                  setForm({ ...form, defaultCurrency: e.target.value })
                }
              />
              <Select
                label="Reporting Currency"
                value={form.reportingCurrency}
                options={CURRENCIES}
                onChange={(e) =>
                  setForm({ ...form, reportingCurrency: e.target.value })
                }
              />
            </div>
            <div className="pt-2">
              <Button type="submit" loading={saving}>
                Save Settings
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}