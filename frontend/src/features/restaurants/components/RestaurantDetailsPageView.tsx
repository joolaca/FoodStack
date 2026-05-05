"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getRestaurantById } from "../api/restaurants.api";
import type { Restaurant } from "../types/restaurants.types";
import { createOrder } from "@/features/orders/api/orders.api";

export function RestaurantDetailsPageView({ restaurantId }: { restaurantId: string }) {
  const router = useRouter();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedItems, setSelectedItems] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadRestaurant() {
      try {
        const data = await getRestaurantById(restaurantId);
        setRestaurant(data);
      } catch (err: any) {
        setError(err.message || "Failed to load restaurant");
      } finally {
        setLoading(false);
      }
    }

    loadRestaurant();
  }, [restaurantId]);

  function changeQuantity(menuItemId: string, nextQuantity: number) {
    setSelectedItems((prev) => ({
      ...prev,
      [menuItemId]: Math.max(0, nextQuantity),
    }));
  }

  async function handleCreateOrder() {
    if (!restaurant?.menu?.length) return;

    const items = Object.entries(selectedItems)
      .filter(([, quantity]) => quantity > 0)
      .map(([menuItemId, quantity]) => ({ menuItemId, quantity }));

    if (items.length === 0) {
      setError("Please select at least one item.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const order = await createOrder(restaurantId, items);
      router.push(`/orders/${order.id}`);
    } catch (err: any) {
      setError(err.message || "Failed to create order");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container">
      {loading && <p>Loading...</p>}
      {error && <div className="error">{error}</div>}

      {!loading && restaurant && (
        <>
          <div className="card">
            <h1>{restaurant.name}</h1>
            <p className="small">{restaurant.description || "No description"}</p>
          </div>

          <div className="card">
            <h2>Menu</h2>
            {(restaurant.menu ?? []).map((item) => {
              const quantity = selectedItems[item.id!] ?? 0;

              return (
                <div className="menu-item" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <div className="small">{item.description || "No description"}</div>
                    <div className="small">{item.price} Ft</div>
                  </div>

                  <div className="row">
                    <button className="button secondary" onClick={() => changeQuantity(item.id!, quantity - 1)}>
                      -
                    </button>
                    <div style={{ minWidth: 32, textAlign: "center", paddingTop: 10 }}>{quantity}</div>
                    <button className="button secondary" onClick={() => changeQuantity(item.id!, quantity + 1)}>
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <button className="button" onClick={handleCreateOrder} disabled={submitting}>
            {submitting ? "Creating order..." : "Create order"}
          </button>
        </>
      )}
    </div>
  );
}
