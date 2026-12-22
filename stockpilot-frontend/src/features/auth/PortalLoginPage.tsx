import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import axios from "axios";
import { api } from "../../services/api";
import { useAuthStore } from "../../store/authStore";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";

interface PortalLoginResponse {
  accessToken: string;
  refreshToken: string | null;
  userId: string;
  businessId: string;
  role: null;
  principalType: "SUPPLIER_PORTAL";
}

const SUPPLIER_LOGIN_ENDPOINT = "/supplier-portal/auth/login";
const SUPPLIER_LANDING = "/supplier/dashboard";

export default function PortalLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const setAuth = useAuthStore((s) => s.setAuth);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post<PortalLoginResponse>(
        SUPPLIER_LOGIN_ENDPOINT,
        { email, password },
      );
      setAuth({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken ?? null,
        userId: data.userId,
        businessId: data.businessId,
        role: null,
        principalType: data.principalType,
      });

      const from = (location.state as { from?: string } | null)?.from;
      navigate(from ?? SUPPLIER_LANDING, { replace: true });
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        if (err.response?.status === 401) {
          setError("Invalid email or password.");
        } else if (!err.response) {
          setError("Cannot reach server.");
        } else {
          setError(err.response.data?.message || "Login failed.");
        }
      } else {
        setError("Login failed.");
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
        noValidate
      >
        <h1 className="text-2xl font-bold mb-2 text-center">
          Supplier Portal Sign In
        </h1>
        <p className="text-sm text-gray-500 mb-4 text-center">
          For suppliers only
        </p>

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

        <div className="text-center mt-4 text-sm space-y-2">
          <div>
            <Link to="/forgot-password" className="text-orange hover:underline">
              Forgot password?
            </Link>
          </div>
          <div>
            <Link to="/login" className="text-orange hover:underline">
              ← Business login
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}
