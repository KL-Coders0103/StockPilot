import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import Card, { CardHeader, CardBody } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import MoneyDisplay from '../../components/ui/MoneyDisplay';
import SkeletonLoader from '../../components/ui/SkeletonLoader';
import ErrorState from '../../components/ui/ErrorState';
import { api } from '../../services/api';
import { getErrorMessage } from '../../utils/errorHelper';
import ExpenseFormModal from './ExpenseFormModal';
import type { Expense } from './types';

export default function ExpenseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [expense, setExpense] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  const loadExpense = async () => {
    if (!id) return;
    try {
      const res = await api.get(`/expenses/${id}`);
      setExpense(res.data?.data ?? res.data ?? null);
      setError(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Could not load expense'));
      setExpense(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/expenses/${id}`);
        if (!cancelled) {
          setExpense(res.data?.data ?? res.data ?? null);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(getErrorMessage(err, 'Could not load expense'));
          setExpense(null);
        }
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
        <SkeletonLoader height="180px" />
      </div>
    );
  }

  if (error || !expense) {
    return (
      <div className="sp-page">
        <PageHeader
          title="Expense Details"
          backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        />
        <ErrorState
          title={error ? 'Could not load expense' : 'Expense not found'}
          description={error ?? 'No expense record matches this ID.'}
        />
      </div>
    );
  }

  return (
    <div className="sp-page">
      <PageHeader
        title={`Expense · ${expense.category}`}
        subtitle={expense.expenseDate ? new Date(expense.expenseDate).toLocaleDateString() : undefined}
        backButton={<Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>}
        actions={<Button onClick={() => setEditOpen(true)}>Edit Expense</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="lg"><CardHeader title="Amount" /><CardBody className="text-2xl font-bold"><MoneyDisplay amount={expense.amount} currencyCode={expense.currencyCode || 'INR'} /></CardBody></Card>
        <Card padding="lg"><CardHeader title="Category" /><CardBody><Badge variant="info">{expense.category}</Badge></CardBody></Card>
        <Card padding="lg"><CardHeader title="Status" /><CardBody><Badge variant={expense.status === 'ARCHIVED' ? 'danger' : 'success'}>{expense.status ?? 'ACTIVE'}</Badge></CardBody></Card>
      </div>

      <Card padding="lg"><CardHeader title="Description" /><CardBody className="text-sm">{expense.description || '—'}</CardBody></Card>

      {editOpen && <ExpenseFormModal open={editOpen} onClose={() => setEditOpen(false)} onSaved={loadExpense} expense={expense} />}
    </div>
  );
}
