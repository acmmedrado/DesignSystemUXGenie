import { httpClient } from "./httpClient";

export interface RegisterUserPayload {
  fullName: string;
  institutionalEmail: string;
  area: string;
  experienceLevel: string;
  mainInterest: string;
  password: string;
  acceptedTerms: boolean;
}

export interface LoginPayload {
  institutionalEmail: string;
  password: string;
}

export async function registerUser(payload: RegisterUserPayload) {
  const { data } = await httpClient.post("/auth/register", payload);
  return data;
}

export async function loginUser(payload: LoginPayload) {
  const { data } = await httpClient.post("/auth/login", payload);
  return data;
}
