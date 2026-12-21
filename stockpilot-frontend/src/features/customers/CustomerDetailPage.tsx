import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import { api } from '../../services/api';


interface CustomerDetail {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  gstin?: string | null;
  status: 'ACTIVE' | 'INACTIVE';
}

type TabKey = 'sales' | 'loyalty';

export default function CustomerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState<CustomerDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<TabKey>('sales');

  if (loading && id) {
    (async () => {
      try {
        const res = await api.get(`/customers/${id}`);
        setCustomer(res.data?.data ?? res.data ?? null);
      } catch {
        setCustomer(null);
      } finally {
        setLoading(false);
      }
    })();
  }

  if (loading) {
    return (
      <div className="p-6">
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
        <p className="text-sm text-red-600">Customer not found</p>
      </div>
    );
  }

  return (
    <div className="sp-page">
      <PageHeader
        title={customer.name}
        subtitle={customer.email || customer.phone || 'Customer'}
        backButton={
          <Button variant="ghost" onClick={() => navigate(-1)}>
            ← Back
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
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
          <CardBody className="text-sm">
            Account status: {customer.status}
          </CardBody>
        </Card>
        <Card padding="lg">
          <CardHeader title="Address" />
          <CardBody className="text-sm">{customer.address || '—'}</CardBody>
        </Card>
      </div>

      <div className="flex gap-2 border-b mb-4">
        {([
          { key: 'sales', label: 'Purchase History' },
          { key: 'loyalty', label: 'Loyalty' },
        ] as { key: TabKey; label: string }[]).map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${
              tab === t.key
                ? 'border-orange-500 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <Card padding="lg">
        <CardBody className="text-sm text-gray-600">
          {tab === 'sales' &&
            'This customer’s purchase history will appear here (GET /customers/:id/sales).'}
          {tab === 'loyalty' &&
            'Loyalty balance and immutable points history will appear here (GET /customers/:id/loyalty).'}
        </CardBody>
      </Card>
    </div>
  );
}