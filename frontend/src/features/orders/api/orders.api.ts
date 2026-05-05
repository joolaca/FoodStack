import { whoAmI } from "@/features/auth/api/auth.api";
import { api } from "@/features/shared/lib/api-client";
import type { Order, OrderItemInput } from "../types/orders.types";

export async function createOrder(restaurantId: string, items: OrderItemInput[]) {
  await whoAmI();
  return api.post<Order>("/orders", { restaurantId, items }, true);
}

export async function getOrders() {
  return api.get<Order[]>("/orders", true);
}

export async function getOrderById(orderId: string) {
  return api.get<Order>(`/orders/${orderId}`, true);
}
