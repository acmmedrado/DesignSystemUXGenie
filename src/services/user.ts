import { isAxiosError } from "axios";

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

export interface UpdateCurrentUserPayload {
  fullName?: string | null | undefined;
  name?: string | null | undefined;
}

function buildUserUpdatePayload(payload: UpdateCurrentUserPayload) {
  const body: Record<string, unknown> = {};

  if (payload.fullName !== undefined) {
    const value = typeof payload.fullName === "string"
      ? payload.fullName.trim()
      : payload.fullName;

    body.fullName = value && value.length > 0 ? value : null;
    body.full_name = body.fullName;
  }

  if (payload.name !== undefined) {
    const value = typeof payload.name === "string" ? payload.name.trim() : payload.name;

    body.name = value && value.length > 0 ? value : null;
    body.displayName = body.name;
    body.display_name = body.name;
  }

  return body;
}

export async function updateCurrentUser(
  payload: UpdateCurrentUserPayload
): Promise<CurrentUserResponse> {
  const body = buildUserUpdatePayload(payload);

  if (Object.keys(body).length === 0) {
    return getCurrentUser();
  }

  const endpointCandidates = [
    { method: "patch" as const, url: "/auth/me" },
    { method: "put" as const, url: "/auth/me" },
    { method: "patch" as const, url: "/users/me" },
    { method: "put" as const, url: "/users/me" },
  ];

  let lastNotFoundError: unknown;

  for (const candidate of endpointCandidates) {
    try {
      const response =
        candidate.method === "patch"
          ? await httpClient.patch<CurrentUserResponse>(candidate.url, body)
          : await httpClient.put<CurrentUserResponse>(candidate.url, body);

      return response.data;
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) {
        lastNotFoundError = error;
        continue;
      }

      throw error;
    }
  }

  if (lastNotFoundError) {
    throw lastNotFoundError;
  }

  throw new Error("User update endpoint is unavailable.");
}
