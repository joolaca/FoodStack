"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { clearToken, getToken } from "@/features/auth/lib/auth-storage";

export function Navbar() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!getToken());
  }, []);

  function handleLogout() {
    clearToken();
    setIsLoggedIn(false);
    router.push("/login");
  }

  return (
    <div className="nav">
      <div className="nav-inner">
        <div className="nav-links">
          <Link href="/">Food Stack</Link>
          {isLoggedIn && <Link href="/restaurants">Restaurants</Link>}
          {isLoggedIn && <Link href="/orders">Orders</Link>}
        </div>

        <div className="nav-links">
          {!isLoggedIn ? (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </>
          ) : (
            <button className="button secondary" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
