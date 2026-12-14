import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import type { Role, PrincipalType } from '../store/authStore';

interface Props {
  allowedRoles?: Role[];
  allowedPortal?: PrincipalType;
  children: React.ReactNode;
}

export default function RouteGuard({ allowedRoles, allowedPortal, children }: Props) {
  const { accessToken, role, principalType } = useAuthStore();

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }
  if (allowedPortal && principalType !== allowedPortal) {
    return <Navigate to="/403" replace />;
  }
  if (allowedRoles && role && !allowedRoles.includes(role)) {
    return <Navigate to="/403" replace />;
  }
  return <>{children}</>;
}