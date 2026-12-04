import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";
import Loader from "../components/Loader.jsx";

export default function ProtectedRoute() {
  const { currentUser, loadingAuth } = useAuth();

  if (loadingAuth) return <Loader text="Checking session…" />;
  if (!currentUser) return <Navigate to="/login" replace />;

  return <Outlet />;
}
