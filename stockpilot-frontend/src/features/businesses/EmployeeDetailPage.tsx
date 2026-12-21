import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import Tabs from '../../components/ui/Tabs';
import DataTable, { type Column } from '../../components/ui/DataTable';
import AuditLogTimeline, { type TimelineEntry } from '../../components/ui/AuditLogTimeline';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';
import { useEmployees } from './useEmployees';

interface EmployeeSale {
  id: string;
  invoiceNumber: string;
  createdAt: string;
  total: number;
  paymentStatus: string;
}

export default function EmployeeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { employees, loading, error, refetch } = useEmployees();

  const [tab, setTab] = useState<string>('activity');
  const [activity, setActivity] = useState<TimelineEntry[]>([]);
  const [sales, setSales] = useState<EmployeeSale[]>([]);
  const [tabLoading, setTabLoading] = useState(true);

  const employee = employees.find((e) => e.id === id || e.memberId === id) ?? null;

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const [actRes, salesRes] = await Promise.allSettled([
          api.get(`/employees/${id}/activity`),
          api.get(`/employees/${id}/sales`),
        ]);
        if (!cancelled) {
          if (actRes.status === 'fulfilled') {
            const raw = actRes.value.data?.data ?? actRes.value.data ?? [];
            const rows = Array.isArray(raw) ? raw : [];
            setActivity(
              rows.map((item: Record<string, unknown>, idx: number) => ({
                id: String(item.id ?? idx),
                timestamp: String(item.createdAt ?? item.timestamp ?? new Date().toISOString()),
                actor: String(item.actorName ?? employee?.name ?? 'Employee'),
                action: String(item.action ?? item.event ?? 'Activity'),
                details: item.details ? String(item.details) : undefined,
              })),
            );
          } else {
            setActivity([]);
          }
          if (salesRes.status === 'fulfilled') {
            const raw = salesRes.value.data?.data ?? salesRes.value.data ?? [];
            setSales(Array.isArray(raw) ? raw : []);
          } else {
            setSales([]);
          }
        }
      } catch (err: unknown) {
        if (!cancelled) {
          void getErrorMessage(err);
        }
      } finally {
        if (!cancelled) setTabLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id, employee?.name]);

  if (loading) {
    return (
      <div className="sp-page">
        <SkeletonLoader height="200px" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="sp-page">
        <ErrorState description={error} onRetry={refetch} />
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Employee Details"
          backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        />
        <ErrorState title="Employee not found" description="No employee matches this ID." />
      </div>
    );
  }

  const salesColumns: Column<EmployeeSale>[] = [
    { key: 'invoiceNumber', header: 'Invoice' },
    { key: 'createdAt', header: 'Date', render: (s) => new Date(s.createdAt).toLocaleString() },
    { key: 'total', header: 'Total', align: 'right', render: (s) => <MoneyDisplay amount={s.total} /> },
    {
      key: 'paymentStatus',
      header: 'Status',
      render: (s) => (
        <Badge variant={s.paymentStatus === 'PAID' ? 'success' : 'warning'}>{s.paymentStatus}</Badge>
      ),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title={employee.name}
        subtitle={`${employee.role} · ${employee.email}`}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        actions={
          <div className="flex items-center gap-3">
            <Avatar name={employee.name} size="md" />
            <Badge variant={employee.status === 'ACTIVE' ? 'success' : 'danger'} dot>
              {employee.status}
            </Badge>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="md">
          <CardHeader title="Contact" />
          <CardBody className="text-sm space-y-1">
            <div>Email: {employee.email}</div>
            <div>Phone: {employee.phone || '—'}</div>
          </CardBody>
        </Card>
        <Card padding="md">
          <CardHeader title="Role" />
          <CardBody className="text-sm">
            <Badge variant="info">{employee.role}</Badge>
          </CardBody>
        </Card>
        <Card padding="md">
          <CardHeader title="Branch" />
          <CardBody className="text-sm">{employee.branchName || 'Unassigned'}</CardBody>
        </Card>
      </div>

      <Card padding="lg">
        <Tabs
          activeKey={tab}
          onChange={setTab}
          items={[
            { key: 'activity', label: 'Activity' },
            { key: 'sales', label: 'Sales' },
          ]}
        >
          {tabLoading ? (
            <SkeletonLoader height="120px" />
          ) : tab === 'activity' ? (
            <AuditLogTimeline entries={activity} />
          ) : (
            <DataTable
              columns={salesColumns}
              data={sales}
              rowKey={(s) => s.id}
              emptyTitle="No sales recorded"
              emptyDescription="Sales handled by this employee will appear here."
            />
          )}
        </Tabs>
      </Card>
    </div>
  );
}
