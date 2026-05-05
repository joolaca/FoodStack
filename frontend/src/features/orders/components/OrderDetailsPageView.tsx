"use client";

import { useEffect, useState } from "react";
import { getOrderById } from "../api/orders.api";
import type { Order } from "../types/orders.types";

export function OrderDetailsPageView({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrder() {
      try {
        const data = await getOrderById(orderId);
        setOrder(data);
      } catch (err: any) {
        setError(err.message || "Failed to load order");
      } finally {
        setLoading(false);
      }
    }

    loadOrder();
  }, [orderId]);

  return (
    <div className="container">
      {loading && <p>Loading...</p>}
      {error && <div className="error">{error}</div>}

      {!loading && order && (
        <>
          <div className="card">
            <h1>Order details</h1>
            <p className="small">Order id: {order.id}</p>
            <p className="small">Status: {order.status}</p>
            <p className="small">Total: {order.totalPrice ?? 0} Ft</p>
          </div>

          <div className="card">
            <h2>Items</h2>
            {(order.items ?? []).map((item, index) => (
              <div className="menu-item" key={item.id ?? `${item.menuItemId}-${index}`}>
                <div>
                  <strong>{item.name || "Unnamed item"}</strong>
                  <div className="small">Quantity: {item.quantity}</div>
                </div>
                <div className="small">{item.lineTotal ?? 0} Ft</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
