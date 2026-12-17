
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import Card from '../../components/UI/Card';
import PageHeader from '../../components/UI/PageHeader';
// import Badge from '../../components/UI/Badge';
import Alert from '../../components/UI/Alert';

export default function PortalLoginPage() {
  const [portal, setPortal] = useState<'supplier' | 'customer'>('supplier');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const path =
        portal === 'supplier'
          ? '/supplier-portal/auth/login'
          : '/customer-portal/auth/login';
      const { data } = await api.post(path, { email, password });
      setAuth({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken ?? null,
        userId: data.userId,
        businessId: data.businessId,
        role: null,
        principalType: data.principalType,
      });

      if (portal === 'supplier') navigate('/supplier/dashboard', { replace: true });
      else navigate('/customer/dashboard', { replace: true });
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 401) {
          setError('Invalid email or password.');
        } else if (!err.response) {
          setError('Cannot reach server.');
        } else {
          setError(err.response.data?.message || 'Login failed.');
        }
      } else {
        setError('Login failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-(--color-bg) p-4">
      <div className="w-full max-w-md">
        <Card padding="lg">
          <PageHeader
            title="Portal Sign In"
            subtitle="For suppliers and customers"
            className="!mb-6 !pb-0 !border-0"
          />

          {/* Portal selector */}
          <div className="flex gap-2 mb-4" role="tablist" aria-label="Portal type">
            <Button
              type="button"
              variant={portal === 'supplier' ? 'primary' : 'ghost'}
              onClick={() => setPortal('supplier')}
              className="flex-1"
              role="tab"
              aria-selected={portal === 'supplier'}
            >
              Supplier
            </Button>
            <Button
              type="button"
              variant={portal === 'customer' ? 'primary' : 'ghost'}
              onClick={() => setPortal('customer')}
              className="flex-1"
              role="tab"
              aria-selected={portal === 'customer'}
            >
              Customer
            </Button>
          </div>

          {error && <Alert variant="error">{error}</Alert>}

          <form onSubmit={onSubmit} className="space-y-1" noValidate>
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button type="submit" loading={loading} className="w-full mt-2">
              Sign In
            </Button>
          </form>

          <div className="text-center mt-6 text-sm space-y-2">
            <div>
              <Link to="/forgot-password" className="text-orange hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="pt-2 border-t border-gray-200">
              <Link to="/login" className="text-orange hover:underline">
                ← Business login
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}