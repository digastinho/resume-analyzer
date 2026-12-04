import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth.js";

export default function Navbar() {
  const navigate = useNavigate();
  const { currentUser, loadingAuth, logout } = useAuth();

  async function handleLogout() {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  }

  if (loadingAuth) {
    return (
      <nav>
        <span>Loading…</span>
      </nav>
    );
  }

  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      {currentUser ? (
        <>
          <NavLink to="/analyze">Analyze Resume</NavLink>
          <NavLink to="/history">History</NavLink>
          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
        </>
      )}
    </nav>
  );
}
