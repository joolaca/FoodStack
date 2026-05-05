"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getRestaurants } from "../api/restaurants.api";
import type { Restaurant } from "../types/restaurants.types";

export function RestaurantsPageView() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRestaurants() {
      try {
        const data = await getRestaurants();
        setRestaurants(data);
      } catch (err: any) {
        setError(err.message || "Failed to load restaurants");
      } finally {
        setLoading(false);
      }
    }

    loadRestaurants();
  }, []);

  return (
    <div className="container">
      <h1>Restaurants</h1>

      {loading && <p>Loading...</p>}
      {error && <div className="error">{error}</div>}

      {!loading && !error && restaurants.length === 0 && <div className="card">No restaurants found.</div>}

      {restaurants.map((restaurant) => (
        <div className="card" key={restaurant.id}>
          <div className="space-between">
            <div>
              <h2>{restaurant.name}</h2>
              <p className="small">{restaurant.description || "No description"}</p>
            </div>

            <Link className="button" href={`/restaurants/${restaurant.id}`}>
              Open
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
