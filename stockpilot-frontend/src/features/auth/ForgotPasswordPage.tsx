
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { api } from "../../services/api";
import Button from "../../components/UI/Button";
import Input from "../../components/UI/Input";
import Card from "../../components/UI/Card";
import PageHeader from "../../components/UI/PageHeader";
import EmptyState from "../../components/UI/EmptyState";
import Alert from "../../components/UI/Alert";

/**
 * Password reset request page.
 * US-AUTH-04: "Password recovery and reset flows exist for both portal principal types."
 *
 * Flow:
 *  1. User enters email
 *  2. Backend sends reset link (always returns 200 — never reveals email existence)
 *  3. UI shows a confirmation screen with instructions
 *  4. User clicks the link in email → lands on /reset-password?token=...
 */
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/forgot-password", { email });
      // Always show the same confirmation — never reveal whether the email exists
      setSubmitted(true);
    } catch (err: unknown) {
      // Even on error, show the same message for security
      // (backend should return 200 anyway)
      if (axios.isAxiosError(err) && !err.response) {
        setError("Cannot reach server. Check your connection.");
      } else {
        setSubmitted(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-(--color-bg) p-4">
      <div className="w-full max-w-md">
        <Card padding="lg">
          {submitted ? (
            <>
              <EmptyState
                title="Check your email"
                description={`If an account exists for ${email}, we've sent password reset instructions.`}
                action={
                  <Link
                    to="/login"
                    className="text-orange hover:underline text-sm"
                  >
                    ← Back to sign in
                  </Link>
                }
              />
            </>
          ) : (
            <>
              <PageHeader
                title="Reset your password"
                subtitle="Enter the email you used to sign up"
                className="!mb-6 !pb-0 !border-0"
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

                <Button type="submit" loading={loading} className="w-full mt-2">
                  Send reset link
                </Button>
              </form>

              <div className="text-center mt-6 text-sm">
                <Link to="/login" className="text-orange hover:underline">
                  ← Back to sign in
                </Link>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
