// frontend/src/routes/index.tsx
import { useRoutes, Navigate } from "react-router-dom";
import publicRoutes from "./PublicRoutes";
import businessRoutes from "./BusinessRoutes";
import supplierPortalRoutes from "./SupplierPortalRoutes";

export default function AppRoutes() {
  return useRoutes([
    ...publicRoutes,
    ...businessRoutes,
    supplierPortalRoutes,
    { path: "*", element: <Navigate to="/404" replace /> },
  ]);
}
