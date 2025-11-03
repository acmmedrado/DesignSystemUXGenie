import axios from "axios";

import {
  getStoredToken,
  type StoredTokenLocation,
} from "./auth-storage";

const DEFAULT_API_URL = "http://localhost:3000";

function resolveBaseUrl() {
  const configuredUrl = import.meta.env.VITE_API_URL;

  if (typeof configuredUrl === "string") {
    const trimmedUrl = configuredUrl.trim();

    if (trimmedUrl.length > 0) {
      return trimmedUrl;
    }
  }

  return DEFAULT_API_URL;
}

const baseURL = resolveBaseUrl();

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
