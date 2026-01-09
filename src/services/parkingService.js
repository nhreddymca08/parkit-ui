import { apiRequest } from "@/services/api";

// MUST EXIST
export const getParkedCars = () => apiRequest("/api/parking/active");

// ✅ Spot availability
export const checkSpotAvailable = (floor) =>
  apiRequest(`/api/spots/available/${floor}`);

// Park car
export const parkCar = (data) => {
  // normalize payload to backend shape: { carId: Long, floor: int, spotNumber: int }
  const payload = {
    carId: data?.carId ?? data?.carid ?? data?.id ?? null,
    floor: Number(data?.floor ?? data?.level ?? 0),
    spotNumber: Number(data?.spotNumber ?? data?.spot ?? data?.spot_num ?? 0),
  };

  return apiRequest("/api/park/car", {
    method: "POST",
    body: JSON.stringify(payload),
  });
};

// Leave parking
export const leaveCar = (carId) =>
  apiRequest(`/api/parking/${carId}`, {
    method: "POST",
  });
