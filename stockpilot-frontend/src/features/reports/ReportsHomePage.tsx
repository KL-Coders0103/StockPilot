import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';

const REPORT_LINKS = [
  { title: 'Sales Analytics', desc: 'Sales totals and order counts', path: 'sales' },
  { title: 'Profit Analytics', desc: 'Revenue vs cost overview', path: 'profit' },
  { title: 'Inventory Analytics', desc: 'Valuation and stock health', path: 'inventory' },
  { title: 'Branch Analytics', desc: 'Performance by branch', path: 'branch' },
  { title: 'Expense Analysis', desc: 'Breakdown by category', path: 'expenses' },
  { title: 'Product Performance', desc: 'Top-selling and slow-moving products', path: 'products' },
  { title: 'Reorder Recommendations', desc: 'Suggested purchase quantities', path: 'reorder' },
  { title: 'Inventory Risk', desc: 'Stock-out and expiry risk', path: 'risk' },
];

export default function ReportsHomePage() {
  return (
    <div className="sp-page">
      <PageHeader
        title="Reports & Analytics"
        subtitle="Business insights and operational reports (US-AN-02, US-AN-03, US-AN-04)"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {REPORT_LINKS.map((r) => (
          <Link key={r.path} to={r.path}>
            <Card padding="lg" interactive>
              <CardHeader title={r.title} />
              <CardBody className="text-sm text-gray-600">{r.desc}</CardBody>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}