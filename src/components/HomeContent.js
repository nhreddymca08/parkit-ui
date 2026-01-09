"use client";

import { useEffect, useState } from "react";
import { getParkedCars, leaveCar } from "@/services/parkingService";
import Link from "next/link";

export default function HomeContent() {
  const [parkedCars, setParkedCars] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadParkedCars();
  }, []);

  async function loadParkedCars() {
    try {
      const data = await getParkedCars();
      console.log("getParkedCars response:", data);
      setParkedCars(data);
    } catch {
      setError("Failed to load parked cars");
    }
  }

  async function handleLeave(carId) {
    try {
      await leaveCar(carId);
      loadParkedCars(); // refresh list
    } catch {
      alert("Failed to leave parking spot");
    }
  }

  if (parkedCars.length === 0) {
    return (
      <div>
        <h2>No parked cars</h2>
        <Link href="/parking">Park a car</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Your Parked Cars</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {parkedCars.map((p, idx) => {
          // handle multiple backend shapes: spot may be an object
          const floor = p.floor ?? p.spot?.floor ?? p.spotNumber ?? "?";
          const spot = p.spotNumber ?? p.spot?.spotNumber ?? p.spot ?? "?";

          const make = typeof p.make === "string" ? p.make : p.car?.make ?? "Unknown";
          const license = p.licensePlate ?? p.car?.licensePlate ?? "-";

          const key = p.id ?? p.carId ?? `${floor}-${spot}-${idx}`;

          return (
            <li key={key}>
              🚗 {make} ({license}) – Floor {floor}, Spot {spot}
              <button onClick={() => handleLeave(p.carId ?? p.id)}>
                Leave
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
