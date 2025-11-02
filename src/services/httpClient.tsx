import axios from "axios";

import {
  getStoredToken,
  type StoredTokenLocation,
} from "./auth-storage";

const DEFAULT_API_URL = "http://localhost:3000";

const baseURL = import.meta.env.VITE_API_URL ?? DEFAULT_API_URL;

export const httpClient = axios.create({
  baseURL,
});

const existingToken = getStoredToken();

if (existingToken?.value) {
  httpClient.defaults.headers.common.Authorization = `Bearer ${existingToken.value}`;
}

export function setHttpClientAuthToken(token: string | null | undefined) {
  if (token) {
    httpClient.defaults.headers.common.Authorization = `Bearer ${token}`;
    return;
  }

  delete httpClient.defaults.headers.common.Authorization;
}

export function getHttpClientTokenLocation(): StoredTokenLocation | null {
  const existing = getStoredToken();
  return existing?.location ?? null;
}
