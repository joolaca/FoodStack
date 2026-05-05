import { api } from "@/features/shared/lib/api-client";
import type { Restaurant } from "../types/restaurants.types";

export async function getRestaurants() {
  return api.get<Restaurant[]>("/restaurants", true);
}

export async function getRestaurantById(restaurantId: string) {
  return api.get<Restaurant>(`/restaurants/${restaurantId}`, true);
}
