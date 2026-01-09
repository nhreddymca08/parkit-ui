"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { apiRequest } from "@/services/api";

export default function ParkPage() {
  return (
    <ProtectedRoute>
      <h2>Park Your Car</h2>

      <form>
        {/* parking form */}
      </form>
    </ProtectedRoute>
  );
}
