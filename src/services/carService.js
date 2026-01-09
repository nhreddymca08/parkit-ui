import { apiRequest } from "@/services/api";

export const getCars = () => apiRequest("/api/cars");

export const registerCar = (car) => {
  const { email, password, ...payload } = car || {};
  return apiRequest("/api/cars", {
    method: "POST",
    body: JSON.stringify(payload),
  });
};

export const deleteCar = (id) =>
  apiRequest(`/api/cars/${id}`, {
    method: "POST",
  });