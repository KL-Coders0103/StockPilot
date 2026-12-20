import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Checkbox from '../../components/ui/Checkbox';
import Button from '../../components/ui/Button';
import { api } from '../../services/api';
import { useToast } from '../../components/ui/ToastContext';
import { getErrorMessage } from '../../utils/errorHelper';
import type { NotificationPreferences } from './types';

export default function NotificationPreferencesPage() {
  const toast = useToast();
  const [prefs, setPrefs] = useState<NotificationPreferences>({
    lowStockAlerts: true,
    expiryAlerts: true,
    purchaseAlerts: true,
    emailNotifications: false,
  });
  const [saving, setSaving] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/notifications/preferences', prefs);
      toast.success('Preferences saved');
    } catch (err: unknown) {
      toast.error('Failed', getErrorMessage(err, 'Could not save preferences'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="sp-page">
      <PageHeader
        title="Notification Preferences"
        subtitle="Choose which alerts you receive (US-NOTIF-02)"
      />
      <Card padding="lg">
        <CardHeader title="Alert Types" />
        <CardBody>
          <form onSubmit={onSubmit} className="space-y-3">
            <Checkbox
              label="Low stock alerts"
              checked={prefs.lowStockAlerts}
              onChange={(e) =>
                setPrefs({ ...prefs, lowStockAlerts: e.target.checked })
              }
            />
            <Checkbox
              label="Expiry alerts"
              checked={prefs.expiryAlerts}
              onChange={(e) =>
                setPrefs({ ...prefs, expiryAlerts: e.target.checked })
              }
            />
            <Checkbox
              label="Purchase order alerts"
              checked={prefs.purchaseAlerts}
              onChange={(e) =>
                setPrefs({ ...prefs, purchaseAlerts: e.target.checked })
              }
            />
            <Checkbox
              label="Email notifications"
              checked={prefs.emailNotifications}
              onChange={(e) =>
                setPrefs({ ...prefs, emailNotifications: e.target.checked })
              }
            />
            <div className="pt-2">
              <Button type="submit" loading={saving}>
                Save Preferences
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}