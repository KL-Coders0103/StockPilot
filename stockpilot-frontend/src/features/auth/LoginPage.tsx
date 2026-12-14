import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import Button from '../../components/Button';
import Input from '../../components/Input';

export default function LoginPage() {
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
      const { data } = await api.post('/auth/login', { email, password });
      setAuth({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        userId: data.userId,
        businessId: data.businessId,
        role: data.role,
        principalType: data.principalType,
      });
      if (data.role === 'CASHIER') navigate('/app/pos');
      else navigate('/app/dashboard');
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || 'Login failed');
      } else {
        setError('Login failed');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-(--color-bg)">
      <form onSubmit={onSubmit} className="bg-(--color-surface) p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-(--color-text) mb-6">StockPilot Login</h1>
        {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-sm">{error}</div>}
        <Input label="Email" type="email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        <Input label="Password" type="password" value={password}
          onChange={(e) => setPassword(e.target.value)} required />
        <Button type="submit" loading={loading} className="w-full">Sign In</Button>
        <div className="text-center mt-4 text-sm space-y-2">
          <div><Link to="/forgot-password" className="text-orange hover:underline">Forgot password?</Link></div>
          <div><Link to="/register" className="text-orange hover:underline">Create account</Link></div>
          <div><Link to="/portal/login" className="text-orange hover:underline">Supplier/Customer Portal</Link></div>
        </div>
      </form>
    </div>
  );
}