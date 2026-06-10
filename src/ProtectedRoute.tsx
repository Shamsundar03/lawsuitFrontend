import { Outlet, Navigate } from "react-router-dom";

export default function ProtectedRoute() {
  const isLoggedIn = localStorage.getItem("admin") === "true";

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}