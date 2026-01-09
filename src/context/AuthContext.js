"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest, logoutClient } from "@/services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const email = sessionStorage.getItem("email");
    const password = sessionStorage.getItem("password");

    if (email && password) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, []);

  async function fetchUser() {
    try {
      const userData = await apiRequest("/api/auth/me");
      setUser(userData);
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  }

  function login(email, password) {
    sessionStorage.setItem("email", email);
    sessionStorage.setItem("password", password);
    return fetchUser();
  }

  function logout() {
    logoutClient();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
