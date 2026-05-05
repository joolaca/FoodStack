import { api } from "@/features/shared/lib/api-client";
import type { AuthLoginResponse, User } from "../types/auth.types";

export async function login(email: string, password: string) {
  return api.post<AuthLoginResponse>("/auth/login", { email, password });
}

export async function register(name: string, email: string, password: string) {
  return api.post("/auth/register", { name, email, password });
}

export async function whoAmI() {
  return api.get<User>("/auth/who-am-i", true);
}
