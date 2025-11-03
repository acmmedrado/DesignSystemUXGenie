import { httpClient } from "./httpClient";

export interface CurrentUserResponse {
  id: string;
  fullName?: string | null;
  name?: string | null;
  email?: string | null;
  avatarUrl?: string | null;
  [key: string]: unknown;
}

export async function getCurrentUser() {
  const { data } = await httpClient.get<CurrentUserResponse>("/auth/me");
  return data;
}
