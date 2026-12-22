import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import type { Role, PrincipalType } from "../store/authStore";

interface Props {
  allowedRoles?: Role[];
  allowedPortal?: PrincipalType;
  children: React.ReactNode;
}

export default function RouteGuard({
  allowedRoles,
  allowedPortal,
  children,
}: Props) {
  const { accessToken, role, principalType, hydrated } = useAuthStore();
  const location = useLocation();

  console.log("RouteGuard check", {
    path: location.pathname,
    allowedRoles,
    allowedPortal,
    role,
    principalType,
    hydrated,
    accessToken: !!accessToken,
  });  if (!hydrated) return null;

  // Not logged in → send to correct login page
  if (!accessToken || !principalType) {
    const isPortal = allowedPortal === "SUPPLIER_PORTAL";
    return (
      <Navigate
        to={isPortal ? "/portal/login" : "/login"}
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  // Wrong portal (e.g. supplier token on business route)
  if (allowedPortal && principalType !== allowedPortal) {
    return <Navigate to="/403" replace />;
  }

  // Wrong role (business members only)
  if (allowedRoles && (!role || !allowedRoles.includes(role))) {
    return <Navigate to="/403" replace />;
  }

  return <>{children}</>;
}