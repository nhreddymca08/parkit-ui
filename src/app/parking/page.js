"use client";

import { useEffect, useState } from "react";
import { checkSpotAvailable, parkCar } from "@/services/parkingService";
import { getCars } from "@/services/carService";
import { useRouter } from "next/navigation";

export default function ParkCarPage() {
  const router = useRouter();
  const [cars, setCars] = useState([]);
  const [available, setAvailable] = useState(null);
  const [error, setError] = useState("");
  const [lastMessage, setLastMessage] = useState("");

  useEffect(() => {
    const email = sessionStorage.getItem("email");
    const password = sessionStorage.getItem("password");

    if (!email || !password) {
      setError("Please log in to load your cars");
      setCars([]);
      return;
    }

    getCars()
      .then((data) => {
        console.log("getCars response:", data);
        if (Array.isArray(data)) setCars(data);
        else setCars(data?.cars ?? []);
      })
      .catch((err) => {
        console.error("Failed to load parked cars:", err);
        if (err && err.message === "Unauthorized") {
          setError("Session expired — please log in again");
        } else {
          setError("Failed to load parked cars");
        }
        setCars([]);
      });
  }, []);

  async function handleCheck(e) {
    const floor = e.target.form.floor.value;

    if (!floor) return;

    try {
      const ok = await checkSpotAvailable(floor);
      setAvailable(ok);
    } catch {
      setAvailable(null);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const floor = e.target.floor.value;
    const spot = e.target.spot.value;
    const carId = e.target.carId.value;

    // If availability hasn't been checked (e.g. user didn't blur inputs), check now
    if (available === null) {
      try {
        const ok = await checkSpotAvailable(floor);
        setAvailable(ok);
        if (!ok) {
          setError("Spot is not available");
          return;
        }
      } catch (err) {
        console.error("Failed to check spot availability on submit:", err);
        setError("Failed to verify spot availability");
        return;
      }
    }

    if (!available) {
      setError("Spot is not available");
      return;
    }

    try {
      console.log("Submitting park request", { floor, spot, carId });
      setLastMessage(`Submitting park request: ${JSON.stringify({ floor, spot, carId })}`);
      const res = await parkCar({ carId, floor, spot });
      console.log("parkCar response:", res);
      setLastMessage(`parkCar response: ${JSON.stringify(res)}`);
      router.push("/");
    } catch (err) {
      console.error("parkCar failed:", err);
      setLastMessage(`parkCar failed: ${err?.message ?? err}`);
      setError("Parking failed");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Park Car</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        name="floor"
        type="number"
        min="1"
        max="3"
        onBlur={handleCheck}
        required
      />

      <input
        name="spot"
        type="number"
        min="1"
        max="50"
        onBlur={handleCheck}
        required
      />

      {available === true && <p style={{ color: "green" }}>Spot Available</p>}
      {available === false && <p style={{ color: "red" }}>Spot Occupied</p>}

      <select name="carId" required>
        <option value="">Select Car</option>
        {cars.map((c) => (
          <option key={c.id} value={c.id}>
            {c.make} - {c.licensePlate}
          </option>
        ))}
      </select>

      <button type="submit" disabled={!available}>Park</button>

      {lastMessage && <p style={{ color: "blue" }}>{lastMessage}</p>}
    </form>
  );
}
