"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <nav>
      <Link href="/">Home</Link>
      {user && (
        <>
          <Link href="/cars">Registered Cars</Link>
          <Link href="/cars/register">Register Car</Link>
          <Link href="/parking">Park Car</Link>
          <button onClick={logout}>Logout</button>
        </>
      )}
      {!user && (
        <>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </>
      )}
    </nav>
  );
}
