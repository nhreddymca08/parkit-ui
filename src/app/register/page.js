"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest } from "@/services/api";
import { isValidEmail, isValidPassword } from "@/utils/validation";

export default function Register() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const f = e.target;
    const firstName = f.firstName.value.trim();
    const lastName = f.lastName.value.trim();
    const email = f.email.value.trim();
    const password = f.password.value;

    // 🔴 VALIDATION
    if (!firstName || !lastName) {
      setError("First name and last name are required");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (!isValidPassword(password)) {
      setError("Password must be at least 8 characters long");
      return;
    }

    try {
      await apiRequest("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ firstName, lastName, email, password }),
      });

      router.push("/login");
    } catch (err) {
      setError(err.message || "Registration failed");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input name="firstName" placeholder="First Name" />
      <input name="lastName" placeholder="Last Name" />
      <input name="email" type="email" placeholder="Email" />
      <input name="password" type="password" placeholder="Password" />

      <button>Register</button>
    </form>
  );
}
