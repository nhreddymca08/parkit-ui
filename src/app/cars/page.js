"use client";

import { useEffect, useState } from "react";
import { getCars, deleteCar } from "@/services/carService";
import Link from "next/link";

export default function CarsPage() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    loadCars();
  }, []);

  async function loadCars() {
    const data = await getCars();
    setCars(data);
  }

  async function handleDelete(id) {
    if (!confirm("Delete this car?")) return;

    await deleteCar(id);
    loadCars();
  }

  if (cars.length === 0) {
    return (
      <div>
        <h2>No registered cars</h2>
        <Link href="/cars/register">Register a car</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Your Cars</h2>
      <Link href="/cars/register">+ Register Car</Link>

      <ul>
        {cars.map((c) => (
          <li key={c.id}>
            🚗 {c.make} {c.licensePlate} ({c.color})
            <button onClick={() => handleDelete(c.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
