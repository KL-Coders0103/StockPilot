import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import Card from '../../components/UI/Card';
import PageHeader from '../../components/UI/PageHeader';
import Alert from '../../components/UI/Alert';

export default function PortalLoginPage() {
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
      const { data } = await api.post('/supplier-portal/auth/login', { email, password });
      setAuth({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken ?? null,
        userId: data.userId,
        businessId: data.businessId,
        role: null,
        principalType: data.principalType,
      });
      navigate('/supplier/dashboard', { replace: true });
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
            title="Supplier Portal Sign In"
            subtitle="For suppliers only"
            className="mb-6! pb-0! border-0!"
          />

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