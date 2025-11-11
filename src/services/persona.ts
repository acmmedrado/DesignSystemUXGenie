import { isAxiosError } from "axios";

import type { PersonaResponse } from "@/design-system/components/CreatePersonaMultiStepDialog";
import { httpClient } from "./httpClient";

type UnknownRecord = Record<string, unknown>;

function isObject(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null;
}

function getString(value: unknown): string | null {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  if (typeof value === "number" && Number.isFinite(value)) {
    return String(value);
  }

  return null;
}

function getPersonaProjectId(record: UnknownRecord): string | null {
  const direct = getString(record.projectId);
  if (direct) {
    return direct;
  }

  const snakeCase = getString((record as UnknownRecord)["project_id"]);
  if (snakeCase) {
    return snakeCase;
  }

  const nestedProject = isObject(record.project) ? record.project : undefined;
  if (nestedProject) {
    const nestedId = getString(nestedProject.id) ?? getString(nestedProject._id);
    if (nestedId) {
      return nestedId;
    }
  }

  return null;
}

export interface PersonaListRecord {
  id: string;
  name: string;
  info?: string;
  mainObjective?: string;
  projectId?: string;
  characteristic?: string;
  updatedAt?: string;
}

function normalizePersonaListEntry(payload: unknown): PersonaListRecord | null {
  if (!isObject(payload)) {
    return null;
  }

  const id = getString(payload.id) ?? getString(payload._id);
  if (!id) {
    return null;
  }

  const name =
    getString(payload.name) ??
    getString((payload as UnknownRecord)["title"]) ??
    "Persona sem nome";

  const info =
    getString(payload.info) ??
    getString((payload as UnknownRecord)["description"]);

  const mainObjective =
    getString((payload as UnknownRecord)["mainObjective"]) ??
    getString((payload as UnknownRecord)["main_objective"]);

  const characteristic = getString(
    (payload as UnknownRecord)["characteristic"]
  );

  const updatedAt =
    getString((payload as UnknownRecord)["updatedAt"]) ??
    getString((payload as UnknownRecord)["updated_at"]) ??
    getString((payload as UnknownRecord)["createdAt"]) ??
    getString((payload as UnknownRecord)["created_at"]);

  const projectId = getPersonaProjectId(payload);

  return {
    id,
    name,
    info: info ?? undefined,
    mainObjective: mainObjective ?? undefined,
    projectId: projectId ?? undefined,
    characteristic: characteristic ?? undefined,
    updatedAt: updatedAt ?? undefined,
  };
}

function parsePersonaListResponse(payload: unknown): PersonaListRecord[] {
  if (Array.isArray(payload)) {
    return payload
      .map((entry) => normalizePersonaListEntry(entry))
      .filter((entry): entry is PersonaListRecord => entry !== null);
  }

  if (isObject(payload)) {
    if (Array.isArray((payload as UnknownRecord).data)) {
      return ((payload as UnknownRecord).data as unknown[])
        .map((entry) => normalizePersonaListEntry(entry))
        .filter((entry): entry is PersonaListRecord => entry !== null);
    }

    if (Array.isArray((payload as UnknownRecord).items)) {
      return ((payload as UnknownRecord).items as unknown[])
        .map((entry) => normalizePersonaListEntry(entry))
        .filter((entry): entry is PersonaListRecord => entry !== null);
    }
  }

  const single = normalizePersonaListEntry(payload);
  return single ? [single] : [];
}

export async function fetchPersonaById(personaId: string): Promise<PersonaResponse> {
  const { data } = await httpClient.get<PersonaResponse>(`/persona/${personaId}`);
  return data;
}

export async function fetchAllPersonas(): Promise<PersonaListRecord[]> {
  const endpointCandidates = [
    "/persona",
    "/personas",
    "/personas/all",
  ] as const;

  let lastNotFoundError: unknown;

  for (const endpoint of endpointCandidates) {
    try {
      const { data } = await httpClient.get(endpoint);
      const personas = parsePersonaListResponse(data);

      if (personas.length > 0) {
        return personas;
      }

      if (Array.isArray(data) || isObject(data)) {
        // Retorna lista vazia se o endpoint existir porém sem registros.
        return personas;
      }
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) {
        lastNotFoundError = error;
        continue;
      }

      throw error;
    }
  }

  if (lastNotFoundError) {
    return [];
  }

  return [];
}
