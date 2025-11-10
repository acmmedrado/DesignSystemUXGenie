import { httpClient } from "./httpClient";

const JSON_HEADERS = {
  Accept: "application/json",
  "Content-Type": "application/json",
} as const;

export interface RegisterUserPayload {
  fullName: string;
  institutionalEmail: string;
  area: string;
  experienceLevel: string;
  mainInterest: string;
  password: string;
  acceptedTerms: boolean;
}

export interface RegisterUserResponse {
  message?: string;
  [key: string]: unknown;
}

export interface LoginPayload {
  institutionalEmail: string;
  password: string;
}

export interface LoginResponse {
  accessToken?: string;
  token?: string;
  message?: string;
  user?: {
    id?: string;
    fullName?: string | null;
    name?: string | null;
    email?: string | null;
    avatarUrl?: string | null;
    [key: string]: unknown;
  } | null;
  [key: string]: unknown;
}

export interface ForgotPasswordPayload {
  institutionalEmail: string;
}

export interface ForgotPasswordResponse {
  message?: string;
  emailDispatched?: boolean;
  [key: string]: unknown;
}

export interface ResetPasswordPayload {
  token: string;
  newPassword: string;
}

export interface ResetPasswordResponse {
  message?: string;
  [key: string]: unknown;
}

export interface VerifyEmailResponse {
  message?: string;
  [key: string]: unknown;
}

function sanitizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export async function registerUser(payload: RegisterUserPayload) {
  const normalizedPayload: RegisterUserPayload = {
    fullName: payload.fullName.trim(),
    institutionalEmail: sanitizeEmail(payload.institutionalEmail),
    area: payload.area.trim(),
    experienceLevel: payload.experienceLevel.trim(),
    mainInterest: payload.mainInterest.trim(),
    password: payload.password,
    acceptedTerms: payload.acceptedTerms === true,
  };

  const { data } = await httpClient.post<RegisterUserResponse>(
    "/auth/register",
    normalizedPayload,
    {
      headers: JSON_HEADERS,
    }
  );

  return data;
}

export async function loginUser(payload: LoginPayload) {
  const normalizedPayload: LoginPayload = {
    institutionalEmail: sanitizeEmail(payload.institutionalEmail),
    password: payload.password,
  };

  const { data } = await httpClient.post<LoginResponse>(
    "/auth/login",
    normalizedPayload,
    {
      headers: JSON_HEADERS,
    }
  );

  return data;
}

export async function requestPasswordReset(
  payload: ForgotPasswordPayload
) {
  const normalizedPayload: ForgotPasswordPayload = {
    institutionalEmail: sanitizeEmail(payload.institutionalEmail),
  };

  const { data } = await httpClient.post<ForgotPasswordResponse>(
    "/auth/forgot-password",
    normalizedPayload,
    {
      headers: JSON_HEADERS,
    }
  );

  return data;
}

export async function resetPassword(payload: ResetPasswordPayload) {
  const normalizedPayload: ResetPasswordPayload = {
    token: payload.token.trim(),
    newPassword: payload.newPassword,
  };

  const { data } = await httpClient.post<ResetPasswordResponse>(
    "/auth/reset-password",
    normalizedPayload,
    {
      headers: JSON_HEADERS,
    }
  );

  return data;
}

export async function verifyEmail(token: string) {
  const sanitizedToken = token.trim();

  const { data } = await httpClient.get<VerifyEmailResponse>(
    "/auth/verify-email",
    {
      params: {
        token: sanitizedToken,
      },
      headers: JSON_HEADERS,
    }
  );

  return data;
}
