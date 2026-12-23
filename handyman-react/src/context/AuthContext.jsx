import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiFetch } from "../config/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("handyman_auth_token"));
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("handyman_auth_user");
    if (!storedUser) return null;
    try {
      return JSON.parse(storedUser);
    } catch {
      localStorage.removeItem("handyman_auth_user");
      return null;
    }
  });

  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }

    apiFetch("/api/auth/me")
      .then((data) => {
        setUser(data.user);
        localStorage.setItem("handyman_auth_user", JSON.stringify(data.user));
      })
      .catch(() => {
        localStorage.removeItem("handyman_auth_token");
        localStorage.removeItem("handyman_auth_user");
        setToken(null);
        setUser(null);
      });
  }, [token]);

  const login = (authToken, authUser) => {
    localStorage.setItem("handyman_auth_token", authToken);
    localStorage.setItem("handyman_auth_user", JSON.stringify(authUser));
    setToken(authToken);
    setUser(authUser);
  };

  const logout = () => {
    localStorage.removeItem("handyman_auth_token");
    localStorage.removeItem("handyman_auth_user");
    setToken(null);
    setUser(null);
  };

  const value = useMemo(() => ({
    token,
    user,
    isAuthenticated: Boolean(token && user),
    login,
    logout
  }), [token, user]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
