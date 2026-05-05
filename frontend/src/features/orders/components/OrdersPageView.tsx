"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getOrders } from "../api/orders.api";
import type { Order } from "../types/orders.types";

export function OrdersPageView() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
      try {
        const data = await getOrders();
        setOrders(data);
      } catch (err: any) {
        setError(err.message || "Failed to load orders");
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, []);

  return (
    <div className="container">
      <h1>My Orders</h1>

      {loading && <p>Loading...</p>}
      {error && <div className="error">{error}</div>}

      {!loading && !error && orders.length === 0 && <div className="card">No orders found.</div>}

      {orders.map((order) => (
        <div className="card" key={order.id}>
          <div className="space-between">
            <div>
              <h2>Order {order.id}</h2>
              <p className="small">Status: {order.status}</p>
              <p className="small">Total: {order.totalPrice ?? 0} Ft</p>
            </div>

            <Link className="button" href={`/orders/${order.id}`}>
              Open
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
