"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { apiRequest } from "@/services/api";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // 🔹 Create user object
    const user = {
      email: e.target.email.value.trim(),
      password: e.target.password.value,
    };

    try {
      // Use context login which stores credentials then fetches `/api/auth/me`
      await login(user.email, user.password);
      router.push("/");
    } catch {
      setError("Invalid email or password");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input name="email" type="email" required />
      <input name="password" type="password" required />

      <button>Login</button>
    </form>
  );
}
