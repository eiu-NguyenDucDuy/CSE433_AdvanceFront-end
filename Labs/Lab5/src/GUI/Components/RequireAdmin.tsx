import { Navigate } from "react-router-dom";

export default function RequireAdmin({
  children,
}: {
  children: React.ReactNode;
}) {
  const isAdmin = localStorage.getItem("isAdmin");

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
}
