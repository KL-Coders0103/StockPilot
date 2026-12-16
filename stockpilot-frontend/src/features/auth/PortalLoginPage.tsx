// frontend/src/features/auth/PortalLoginPage.tsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';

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
        role: null,           // portal users don't have business roles
        principalType: data.principalType,
      });

      // Portal landing routes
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
    <div className="min-h-screen flex items-center justify-center bg-(--color-bg)">
      <form
        onSubmit={onSubmit}
        className="bg-(--color-surface) p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">Portal Login</h1>

        <div className="flex gap-2 mb-4">
          <Button
            type="button"
            variant={portal === 'supplier' ? 'primary' : 'ghost'}
            onClick={() => setPortal('supplier')}
            className="flex-1"
          >
            Supplier
          </Button>
          <Button
            type="button"
            variant={portal === 'customer' ? 'primary' : 'ghost'}
            onClick={() => setPortal('customer')}
            className="flex-1"
          >
            Customer
          </Button>
        </div>

        {error && (
          <div
            role="alert"
            className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm"
          >
            {error}
          </div>
        )}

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

        <Button type="submit" loading={loading} className="w-full">
          Sign In
        </Button>

        <div className="text-center mt-4 text-sm">
          <Link to="/login" className="text-orange hover:underline">
            ← Business login
          </Link>
        </div>
      </form>
    </div>
  );
}