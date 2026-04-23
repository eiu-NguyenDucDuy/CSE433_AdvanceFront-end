import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/auth/useAuth";
import type { ReactNode } from "react";

export default function RequireAdmin({ children }: { children: ReactNode }) {
  const { state } = useAuth();

  if (!state.user || state.user.role !== "admin") {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
}
