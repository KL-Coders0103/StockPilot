import { useNavigate } from 'react-router-dom';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="sp-page">
      <EmptyState
        title="404 — Page not found"
        description="The page you are looking for does not exist."
        action={<Button onClick={() => navigate('/')}>Go Home</Button>}
      />
    </div>
  );
}