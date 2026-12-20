import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import axios from "axios";
import { api } from "../../services/api";
import { useAuthStore, defaultLandingFor } from "../../store/authStore";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Card from "../../components/ui/Card";
import PageHeader from "../../components/ui/PageHeader";
import Alert from "../../components/ui/Alert";

export default function LoginPage() {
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
      const { data } = await api.post("/auth/login", { email, password });
      setAuth({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        userId: data.userId,
        businessId: data.businessId,
        role: data.role,
        principalType: data.principalType,
      });

      // Use from only if it's a valid business path (not /403, /login, etc.)
      const from = (location.state as { from?: string } | null)?.from;
      const isValidFrom =
        from &&
        from.startsWith("/") &&
        from !== "/403" &&
        from !== "/login" &&
        from !== "/portal/login";

      const landing = defaultLandingFor(data.principalType, data.role);
      navigate(isValidFrom ? from : landing, { replace: true });
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        // US-AUTH-02: never reveal whether the email exists
        if (err.response?.status === 401) {
          setError("Invalid email or password.");
        } else if (!err.response) {
          setError("Cannot reach server. Check your connection.");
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
    <div className="min-h-screen flex items-center justify-center bg-(--color-bg) p-4">
      <div className="w-full max-w-md">
        <Card padding="lg">
          <PageHeader
            title="Welcome back"
            subtitle="Sign in to your StockPilot workspace"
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
              <Link
                to="/forgot-password"
                className="text-orange hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div>
              <Link to="/register" className="text-orange hover:underline">
                Create account
              </Link>
            </div>
            <div className="pt-2 border-t border-gray-200">
              <Link to="/portal/login" className="text-orange hover:underline">
                Supplier / Customer Portal →
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
