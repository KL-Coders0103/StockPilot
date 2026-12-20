import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';

const ACTIONS = [
  { title: 'Stock Movements', desc: 'Immutable movement ledger', to: 'movements' },
  { title: 'Receive Stock', desc: 'Record stock-in', to: 'stock-in' },
  { title: 'Stock Out', desc: 'Record stock reduction', to: 'stock-out' },
  { title: 'Stock Counts', desc: 'Physical count & reconcile', to: 'counts' },
  { title: 'Inventory Valuation', desc: 'Weighted average cost', to: 'valuation' },
  { title: 'Batches & Expiry', desc: 'FEFO & expiry tracking', to: '/owner/batches' },
];

export default function InventoryOverviewPage() {
  return (
    <div className="sp-page">
      <PageHeader
        title="Inventory"
        subtitle="Overview and actions (FR-INV-001)"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ACTIONS.map((a) => (
          <Link key={a.title} to={a.to}>
            <Card padding="lg" interactive>
              <CardHeader title={a.title} />
              <CardBody className="text-sm text-gray-600">{a.desc}</CardBody>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}