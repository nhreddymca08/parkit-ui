"use client";

import { useState } from "react";
import { registerCar } from "@/services/carService";
import { useRouter } from "next/navigation";

const MAKES = ["Toyota", "Honda", "Ford", "BMW", "Tesla"];

export default function RegisterCarPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const make = e.target.make.value;
    const licensePlate = e.target.licensePlate.value.trim().toUpperCase();
    const color = e.target.color.value.trim();

    if (!/^[A-Z0-9]{7}$/.test(licensePlate)) {
      setError("License plate must be 7 letters/numbers");
      return;
    }

    try {
      await registerCar({ make, licensePlate, color });
      router.push("/cars");
    } catch {
      setError("Failed to register car");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register Car</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <select name="make" required>
        {MAKES.map((m) => (
          <option key={m}>{m}</option>
        ))}
      </select>

      <input
        name="licensePlate"
        placeholder="License Plate"
        maxLength="7"
        required
      />

      <input name="color" placeholder="Color" required />

      <button>Register</button>
    </form>
  );
}
