import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebase.js";
import { register, login, logout } from "../services/authService.js";
import { AuthContext } from "./AuthContext.js";

export default function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoadingAuth(false);
    });
  }, []);

  const value = { currentUser, loadingAuth, register, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
