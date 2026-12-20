// frontend/src/routes/PublicRoutes.tsx
import type { RouteObject } from "react-router-dom";
import LandingPage from "../features/landing/LandingPage";
import LoginPage from "../features/auth/LoginPage";
import RegisterPage from "../features/auth/RegisterPage";
import PortalLoginPage from "../features/auth/PortalLoginPage";
import ForgotPasswordPage from "../features/auth/ForgotPasswordPage";
import ForbiddenPage from "../features/error/ForbiddenPage";
import ResetPasswordPage from "../features/auth/ResetPasswordPage";
import NotFoundPage from "../features/error/NotFoundPage";

const publicRoutes: RouteObject[] = [
  { path: "/", element: <LandingPage /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/portal/login", element: <PortalLoginPage /> },
  { path: "/forgot-password", element: <ForgotPasswordPage /> },
  { path: "/403", element: <ForbiddenPage /> },
  { path: "/reset-password", element: <ResetPasswordPage /> },
  { path: "/404", element: <NotFoundPage /> },
];

export default publicRoutes;
