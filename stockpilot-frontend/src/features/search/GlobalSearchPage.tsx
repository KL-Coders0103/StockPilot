import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';

interface SearchResult {
  products?: Array<{ id: string; name: string; sku: string }>;
  customers?: Array<{ id: string; name: string }>;
  suppliers?: Array<{ id: string; name: string }>;
  sales?: Array<{ id: string; invoiceNumber: string }>;
}

export default function GlobalSearchPage() {
  const [params] = useSearchParams();
  const q = params.get('q') ?? '';
  const [results, setResults] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!q.trim()) return;
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        const res = await api.get(`/search?q=${encodeURIComponent(q)}`);
        if (!cancelled) {
          setResults(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Search failed'));
          setResults(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [q]);

  return (
    <div className="sp-page">
      <PageHeader title="Global Search" subtitle={q ? `Results for "${q}"` : 'Type in the topbar search'} />
      {!q ? (
        <p className="text-sm text-gray-500">Use the search bar in the topbar to search products, customers, suppliers, and sales.</p>
      ) : loading ? (
        <p className="text-sm text-gray-500">Searching...</p>
      ) : error ? (
        <p className="text-sm text-red-600">{error}</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card padding="lg">
            <CardHeader title="Products" />
            <CardBody className="text-sm">
              {results?.products?.length
                ? results.products.map((p) => <div key={p.id}>{p.name} ({p.sku})</div>)
                : 'No products found'}
            </CardBody>
          </Card>
          <Card padding="lg">
            <CardHeader title="Customers" />
            <CardBody className="text-sm">
              {results?.customers?.length
                ? results.customers.map((c) => <div key={c.id}>{c.name}</div>)
                : 'No customers found'}
            </CardBody>
          </Card>
          <Card padding="lg">
            <CardHeader title="Suppliers" />
            <CardBody className="text-sm">
              {results?.suppliers?.length
                ? results.suppliers.map((s) => <div key={s.id}>{s.name}</div>)
                : 'No suppliers found'}
            </CardBody>
          </Card>
          <Card padding="lg">
            <CardHeader title="Sales" />
            <CardBody className="text-sm">
              {results?.sales?.length
                ? results.sales.map((s) => <div key={s.id}>{s.invoiceNumber}</div>)
                : 'No sales found'}
            </CardBody>
          </Card>
        </div>
      )}
    </div>
  );
}