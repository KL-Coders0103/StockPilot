import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import BusinessProfileTab from './BusinessProfileTab';
import UnitsTab from '../units/UnitListPage';
import NotificationsTab from '../notifications/NotificationListPage';
import PaymentsTab from '../payments/PaymentListPage';
import AuditLogsTab from '../audit/AuditLogListPage';

type TabKey = 'profile' | 'units' | 'notifications' | 'payments' | 'audit';

export default function BusinessSettingsPage() {
  const [tab, setTab] = useState<TabKey>('profile');

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'profile', label: 'Business Profile' },
    { key: 'units', label: 'Units' },
    { key: 'notifications', label: 'Notifications' },
    { key: 'payments', label: 'Payments' },
    { key: 'audit', label: 'Audit Logs' },
  ];

  return (
    <div className="sp-page">
      <PageHeader title="Settings" subtitle="Business profile and configuration" />

      <div className="flex gap-2 border-b border-[var(--color-border)] mb-4 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px whitespace-nowrap ${
              tab === t.key
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'profile' && <BusinessProfileTab />}
      {tab === 'units' && <UnitsTab />}
      {tab === 'notifications' && <NotificationsTab />}
      {tab === 'payments' && <PaymentsTab />}
      {tab === 'audit' && <AuditLogsTab />}
    </div>
  );
}