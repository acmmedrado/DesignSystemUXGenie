import { isAxiosError } from "axios";

import { httpClient } from "./httpClient";

export interface UploadProjectExternalFileResult {
  file_name: string;
  file_url: string;
  status: "uploaded" | "processing" | "completed";
  uploaded_at: string;
  uploaded_by: string;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getString(value: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function normalizeStatus(value: string | undefined): UploadProjectExternalFileResult["status"] {
  if (!value) {
    return "uploaded";
  }

  const lower = value.toLowerCase();

  if (lower.includes("process")) {
    return "processing";
  }

  if (lower.includes("complet")) {
    return "completed";
  }

  return "uploaded";
}

const urlPattern = /^https?:\/\//i;

function parseUploadRecord(
  record: Record<string, unknown>,
  fallbackName: string
): UploadProjectExternalFileResult | null {
  const url =
    getString(record.file_url) ??
    getString(record.fileUrl) ??
    getString(record.url) ??
    getString(record.location) ??
    getString(record.download_url) ??
    getString(record.downloadUrl);

  if (!url || !urlPattern.test(url)) {
    return null;
  }

  const fileName =
    getString(record.file_name) ??
    getString(record.fileName) ??
    getString(record.name) ??
    fallbackName;

  const uploadedAt =
    getString(record.uploaded_at) ??
    getString(record.uploadedAt) ??
    getString(record.created_at) ??
    getString(record.createdAt) ??
    new Date().toISOString();

  const uploadedBy =
    getString(record.uploaded_by) ??
    getString(record.uploadedBy) ??
    getString(record.author) ??
    "Você";

  const status = normalizeStatus(
    getString(record.status) ??
      getString(record.state) ??
      getString(record.upload_status)
  );

  return {
    file_name: fileName,
    file_url: url,
    status,
    uploaded_at: uploadedAt,
    uploaded_by: uploadedBy,
  };
}

function parseUploadPayload(
  payload: unknown,
  fallbackName: string
): UploadProjectExternalFileResult | null {
  if (typeof payload === "string" && urlPattern.test(payload)) {
    return {
      file_name: fallbackName,
      file_url: payload,
      status: "uploaded",
      uploaded_at: new Date().toISOString(),
      uploaded_by: "Você",
    };
  }

  if (Array.isArray(payload)) {
    for (const entry of payload) {
      const parsed = parseUploadPayload(entry, fallbackName);
      if (parsed) {
        return parsed;
      }
    }

    return null;
  }

  if (isObject(payload)) {
    const direct = parseUploadRecord(payload, fallbackName);

    if (direct) {
      return direct;
    }

    const candidates = [
      payload.data,
      payload.result,
      payload.file,
      payload.payload,
      payload.value,
    ];

    for (const candidate of candidates) {
      const parsed = parseUploadPayload(candidate, fallbackName);
      if (parsed) {
        return parsed;
      }
    }
  }

  return null;
}

function normalizeEndpointCandidate(candidate: string): string | null {
  const trimmed = candidate.trim();

  if (!trimmed) {
    return null;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  if (trimmed.startsWith("/")) {
    return trimmed;
  }

  return `/${trimmed}`;
}

const envUploadCandidates = (() => {
  const rawList = import.meta.env
    .VITE_PROJECT_EXTERNAL_FILES_UPLOAD_ENDPOINTS as string | undefined;
  const rawSingle = import.meta.env
    .VITE_PROJECT_EXTERNAL_FILES_UPLOAD_URL as string | undefined;

  const entries: string[] = [];

  if (typeof rawList === "string") {
    for (const part of rawList.split(",")) {
      const normalized = normalizeEndpointCandidate(part);
      if (normalized) {
        entries.push(normalized);
      }
    }
  }

  if (typeof rawSingle === "string") {
    const normalized = normalizeEndpointCandidate(rawSingle);
    if (normalized) {
      entries.unshift(normalized);
    }
  }

  return entries;
})();

const defaultUploadEndpointCandidates = [
  "/projects/external-files/upload",
  "/projects/external-files",
  "/projects/files/upload",
  "/project/external-files/upload",
  "/project/external-files",
  "/project/files/upload",
  "/external-files/upload",
  "/external-files",
  "/files/upload",
  "/files",
  "/uploads",
  "/upload",
] as const;

const uploadEndpointCandidates = (
  envUploadCandidates.length > 0
    ? envUploadCandidates
    : defaultUploadEndpointCandidates
) as readonly string[];

interface UploadProjectExternalFileOptions {
  projectId?: string;
}

export async function uploadProjectExternalFile(
  file: File,
  options?: UploadProjectExternalFileOptions
): Promise<UploadProjectExternalFileResult> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("file_name", file.name);
  formData.append("name", file.name);

  const projectId = options?.projectId?.trim();
  if (projectId) {
    formData.append("projectId", projectId);
    formData.append("project_id", projectId);
  }

  let lastNotFoundError: unknown;

  for (const endpoint of uploadEndpointCandidates) {
    try {
      const { data } = await httpClient.post(endpoint, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        params: projectId ? { projectId } : undefined,
      });

      const parsed = parseUploadPayload(data, file.name);

      if (parsed) {
        return parsed;
      }

      throw new Error("Upload response did not include a file URL.");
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

  throw new Error("Upload endpoint is unavailable.");
}
