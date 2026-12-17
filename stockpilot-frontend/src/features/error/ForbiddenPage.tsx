
import { useNavigate } from 'react-router-dom';
import Button from '../../components/UI/Button';
import EmptyState from '../../components/UI/EmptyState';
import Card from '../../components/UI/Card';
import { useAuthStore, defaultLandingFor } from '../../store/authStore';

/**
 * 403 — Access Denied
 *
 * Shown when an authenticated user hits a route outside their scope:
 *  - wrong portal type (supplier on business route, business on portal route)
 *  - insufficient role (cashier on owner-only route)
 *
 * Does NOT log the user out. Redirects them back to their own dashboard.
 */
export default function ForbiddenPage() {
  const navigate = useNavigate();
  const { principalType, role, accessToken } = useAuthStore();

  const handleGoHome = () => {
    // Not logged in → send to login
    if (!accessToken || !principalType) {
      navigate('/login', { replace: true });
      return;
    }
    navigate(defaultLandingFor(principalType, role), { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-(--color-bg) p-4">
      <div className="w-full max-w-lg">
        <Card padding="lg">
          <EmptyState
            title="403 — Access Denied"
            description="You don't have permission to view this page. This usually means your account role or portal doesn't match the route you tried to open."
            action={
              <div className="flex flex-col sm:flex-row gap-2 justify-center">
                <Button onClick={handleGoHome}>Go to my dashboard</Button>
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                >
                  ← Go back
                </Button>
              </div>
            }
          />
        </Card>
      </div>
    </div>
  );
}