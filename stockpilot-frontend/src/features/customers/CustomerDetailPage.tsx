import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Tabs from '../../components/ui/Tabs';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import CustomerSalesTab from './CustomerSalesTab';

interface CustomerDetail {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  gstin?: string | null;
  status: 'ACTIVE' | 'INACTIVE';
}

export default function CustomerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState<CustomerDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<string>('sales');

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/customers/${id}`);
        if (!cancelled) setCustomer(res.data?.data ?? res.data ?? null);
      } catch {
        if (!cancelled) setCustomer(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="sp-page">
        <SkeletonLoader height="200px" />
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Customer Details"
          backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        />
        <ErrorState title="Customer not found" description="No customer record matches this ID." />
      </div>
    );
  }

  return (
    <div className="sp-page">
      <PageHeader
        title={customer.name}
        subtitle={customer.email || customer.phone || 'Customer'}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="lg">
          <CardHeader title="Contact" />
          <CardBody className="text-sm space-y-1">
            <div>Email: {customer.email || '—'}</div>
            <div>Phone: {customer.phone || '—'}</div>
            <div>GSTIN: {customer.gstin || '—'}</div>
          </CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader
            title="Status"
            action={
              <Badge variant={customer.status === 'ACTIVE' ? 'success' : 'danger'} dot>
                {customer.status}
              </Badge>
            }
          />
          <CardBody className="text-sm">Account status: {customer.status}</CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Address" />
          <CardBody className="text-sm">{customer.address || '—'}</CardBody>
        </Card>
      </div>

      <Card padding="lg">
        <Tabs
          activeKey={tab}
          onChange={setTab}
          items={[
            { key: 'sales', label: 'Purchase History' },
            { key: 'loyalty', label: 'Loyalty' },
          ]}
        >
          {tab === 'sales' ? (
            <CustomerSalesTab customerId={customer.id} />
          ) : (
            <p className="text-sm text-(--color-text-muted)">
              Loyalty balance and immutable points history will appear here (GET /customers/:id/loyalty).
            </p>
          )}
        </Tabs>
      </Card>
    </div>
  );
}
