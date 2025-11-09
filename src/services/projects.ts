import { isAxiosError } from "axios";

import { httpClient } from "./httpClient";

export interface ProjectExternalFileRecord {
  file_name?: string;
  file_url?: string;
  status?: string;
  uploaded_at?: string;
  uploaded_by?: string;
}

interface ProjectCreationStyleRecord {
  concise?: boolean;
  exploratory?: boolean;
}

interface ProjectSettingsRecord {
  creation_style?: ProjectCreationStyleRecord;
  language?: string;
}

interface ProjectContextRecord {
  external_files?: ProjectExternalFileRecord[];
  prototype_link?: string;
  allow_external_sources?: boolean;
}

interface ProjectStatsRecord {
  artifacts?: number;
  documents?: number;
  knowledgeBase?: number;
  personas?: number;
}

export interface ProjectRecord {
  id: string;
  name?: string;
  description?: string;
  category?: {
    type?: string;
  };
  createdAt?: string;
  updatedAt?: string;
  basicInfo?: {
    name?: string;
    description?: string;
  };
  context?: ProjectContextRecord;
  settings?: ProjectSettingsRecord;
  stats?: ProjectStatsRecord;
  personasCount?: number;
  artifactsCount?: number;
  documentsCount?: number;
  knowledgeBaseCount?: number;
}

export interface ProjectPersonaRecord {
  id: string;
  name: string;
  info: string;
  mainObjective: string;
  updatedAt?: string;
  projectId?: string;
}

type UnknownRecord = Record<string, unknown>;

type ProjectsResponse = ProjectRecord[];

export interface ProjectUpsertPayload {
  category: { type: string };
  basic_info: { name: string; description?: string };
  context: {
    external_files: ProjectExternalFileRecord[];
    prototype_link?: string;
    allow_external_sources: boolean;
  };
  settings?: ProjectSettingsRecord;
}

function isObject(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null;
}

function getString(value: unknown): string | undefined {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function getNumber(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === "string") {
    const parsed = Number(value);
    if (!Number.isNaN(parsed)) {
      return parsed;
    }
  }

  return undefined;
}

function normalizeProject(data: unknown): ProjectRecord | null {
  if (!isObject(data)) {
    return null;
  }

  const id = getString(data.id) ?? getString((data as UnknownRecord)["_id"]);

  if (!id) {
    return null;
  }

  const rawCategory = isObject(data.category)
    ? (data.category as UnknownRecord)
    : undefined;
  const categoryType =
    getString(rawCategory?.type) ?? getString((data as UnknownRecord)["categoryType"]);
  const category =
    categoryType || rawCategory
      ? {
          type: categoryType ?? getString(rawCategory?.type),
        }
      : undefined;

  const rawBasicInfo = isObject((data as UnknownRecord)["basic_info"])
    ? ((data as UnknownRecord)["basic_info"] as UnknownRecord)
    : undefined;

  const basicInfo = rawBasicInfo
    ? {
        name: getString(rawBasicInfo.name),
        description: getString(rawBasicInfo.description),
      }
    : undefined;

  const rawContext = isObject(data.context) ? (data.context as UnknownRecord) : undefined;
  const allowExternalSources = rawContext?.allow_external_sources;
  let externalFiles: ProjectExternalFileRecord[] | undefined;

  if (Array.isArray(rawContext?.external_files)) {
    const mapped = rawContext.external_files.reduce<ProjectExternalFileRecord[]>(
      (acc, entry) => {
        if (!isObject(entry)) {
          return acc;
        }

        acc.push({
          file_name: getString(entry.file_name),
          file_url: getString(entry.file_url),
          status: getString(entry.status),
          uploaded_at: getString(entry.uploaded_at),
          uploaded_by: getString(entry.uploaded_by),
        });

        return acc;
      },
      []
    );

    externalFiles = mapped.length > 0 ? mapped : undefined;
  }

  const context: ProjectContextRecord | undefined = rawContext
    ? {
        prototype_link: getString(rawContext.prototype_link),
        allow_external_sources:
          typeof allowExternalSources === "boolean" ? allowExternalSources : undefined,
        external_files: externalFiles,
      }
    : undefined;

  const rawSettings = isObject(data.settings) ? (data.settings as UnknownRecord) : undefined;
  const rawCreationStyle = isObject(rawSettings?.creation_style)
    ? (rawSettings?.creation_style as UnknownRecord)
    : undefined;
  const settings: ProjectSettingsRecord | undefined = rawSettings
    ? {
        language: getString(rawSettings.language),
        creation_style: rawCreationStyle
          ? {
              concise: rawCreationStyle.concise === true,
              exploratory: rawCreationStyle.exploratory === true,
            }
          : undefined,
      }
    : undefined;

  const rawStats = isObject((data as UnknownRecord)["stats"])
    ? ((data as UnknownRecord)["stats"] as UnknownRecord)
    : undefined;

  const stats: ProjectStatsRecord | undefined = rawStats
    ? {
        artifacts: getNumber(rawStats.artifacts),
        documents: getNumber(rawStats.documents),
        knowledgeBase: getNumber(rawStats.knowledgeBase),
        personas: getNumber(rawStats.personas),
      }
    : undefined;

  const project: ProjectRecord = {
    id,
    name: getString(data.name) ?? basicInfo?.name,
    description: getString(data.description) ?? basicInfo?.description,
    category,
    createdAt: getString(data.createdAt),
    updatedAt: getString(data.updatedAt),
    basicInfo,
    context,
    settings,
    stats,
    personasCount:
      getNumber((data as UnknownRecord)["personasCount"]) ?? stats?.personas,
    artifactsCount: getNumber((data as UnknownRecord)["artifactsCount"]),
    documentsCount: getNumber((data as UnknownRecord)["documentsCount"]),
    knowledgeBaseCount: getNumber((data as UnknownRecord)["knowledgeBaseCount"]),
  };

  if (project.category && !project.category.type && categoryType) {
    project.category.type = categoryType;
  }

  return project;
}

function parseProjectsResponse(payload: unknown): ProjectRecord[] {
  if (Array.isArray(payload)) {
    return payload
      .map((entry) => normalizeProject(entry))
      .filter((entry): entry is ProjectRecord => entry !== null);
  }

  if (isObject(payload) && Array.isArray(payload.data)) {
    return payload.data
      .map((entry) => normalizeProject(entry))
      .filter((entry): entry is ProjectRecord => entry !== null);
  }

  const single = normalizeProject(payload);
  return single ? [single] : [];
}

export async function fetchProjects(): Promise<ProjectsResponse> {
  const endpoints = ["/projects", "/project"] as const;

  for (const endpoint of endpoints) {
    try {
      const { data } = await httpClient.get(endpoint);
      const projects = parseProjectsResponse(data);

      if (projects.length > 0 || endpoint === endpoints[endpoints.length - 1]) {
        return projects;
      }
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) {
        continue;
      }

      throw error;
    }
  }

  return [];
}

export async function fetchProjectById(projectId: string): Promise<ProjectRecord | null> {
  const detailEndpoints = [`/projects/${projectId}`, `/project/${projectId}`] as const;

  for (const endpoint of detailEndpoints) {
    try {
      const { data } = await httpClient.get(endpoint);
      const normalized = normalizeProject(data);

      if (normalized) {
        return normalized;
      }
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) {
        continue;
      }

      throw error;
    }
  }

  const projects = await fetchProjects();
  return projects.find((project) => project.id === projectId) ?? null;
}

function getPersonaProjectId(data: UnknownRecord): string | undefined {
  const direct = getString(data.projectId) ?? getString(data.project_id);
  if (direct) {
    return direct;
  }

  const nested = data.project;
  if (isObject(nested)) {
    return (
      getString((nested as UnknownRecord).id) ??
      getString((nested as UnknownRecord)._id)
    );
  }

  return undefined;
}

function normalizePersonaForProject(data: unknown): ProjectPersonaRecord | null {
  if (!isObject(data)) {
    return null;
  }

  const record = data as UnknownRecord;
  const id = getString(record.id) ?? getString(record._id);

  if (!id) {
    return null;
  }

  const name =
    getString(record.name) ??
    getString(record.title) ??
    "";
  const info =
    getString(record.info) ??
    getString(record.description) ??
    "";
  const mainObjective =
    getString(record.mainObjective) ??
    getString(record.main_objective) ??
    "";
  const updatedAt =
    getString(record.updatedAt) ??
    getString(record.updated_at) ??
    getString(record.createdAt) ??
    getString(record.created_at);

  const projectId = getPersonaProjectId(record);

  return {
    id,
    name,
    info,
    mainObjective,
    updatedAt: updatedAt ?? undefined,
    projectId: projectId ?? undefined,
  };
}

function parsePersonasResponse(payload: unknown): ProjectPersonaRecord[] {
  if (Array.isArray(payload)) {
    return payload
      .map((entry) => normalizePersonaForProject(entry))
      .filter((entry): entry is ProjectPersonaRecord => entry !== null);
  }

  if (isObject(payload)) {
    if (Array.isArray((payload as UnknownRecord).data)) {
      return ((payload as UnknownRecord).data as unknown[])
        .map((entry) => normalizePersonaForProject(entry))
        .filter((entry): entry is ProjectPersonaRecord => entry !== null);
    }

    if (Array.isArray((payload as UnknownRecord).items)) {
      return ((payload as UnknownRecord).items as unknown[])
        .map((entry) => normalizePersonaForProject(entry))
        .filter((entry): entry is ProjectPersonaRecord => entry !== null);
    }
  }

  const single = normalizePersonaForProject(payload);
  return single ? [single] : [];
}

export async function updateProject(
  projectId: string,
  payload: ProjectUpsertPayload
): Promise<ProjectRecord | null> {
  const endpointCandidates = [
    { method: "put" as const, url: `/projects/${projectId}` },
    { method: "put" as const, url: `/project/${projectId}` },
    { method: "patch" as const, url: `/projects/${projectId}` },
    { method: "patch" as const, url: `/project/${projectId}` },
  ];

  for (const candidate of endpointCandidates) {
    try {
      const response =
        candidate.method === "put"
          ? await httpClient.put(candidate.url, payload)
          : await httpClient.patch(candidate.url, payload);

      const normalized = normalizeProject(response.data);
      return normalized;
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) {
        continue;
      }

      throw error;
    }
  }

  throw new Error("Project update endpoint is unavailable.");
}

export async function deleteProject(projectId: string): Promise<void> {
  const endpointCandidates = [`/projects/${projectId}`, `/project/${projectId}`] as const;
  let lastNotFoundError: unknown;

  for (const endpoint of endpointCandidates) {
    try {
      await httpClient.delete(endpoint);
      return;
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
}

export async function fetchProjectPersonas(
  projectId: string
): Promise<ProjectPersonaRecord[]> {
  const scopedEndpoints = [
    `/projects/${projectId}/personas`,
    `/project/${projectId}/personas`,
  ] as const;

  for (const endpoint of scopedEndpoints) {
    try {
      const { data } = await httpClient.get(endpoint);
      const personas = parsePersonasResponse(data);
      if (personas.length > 0) {
        return personas.map((persona) => ({
          ...persona,
          projectId: persona.projectId ?? projectId,
        }));
      }
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) {
        continue;
      }

      throw error;
    }
  }

  const queryCandidates = [
    { endpoint: "/persona", param: "projectId" as const },
    { endpoint: "/persona", param: "project_id" as const },
  ] as const;

  for (const candidate of queryCandidates) {
    try {
      const { data } = await httpClient.get(candidate.endpoint, {
        params: { [candidate.param]: projectId },
      });

      const personas = parsePersonasResponse(data).filter(
        (persona) => persona.projectId === projectId
      );

      if (personas.length > 0) {
        return personas;
      }
    } catch (error) {
      if (isAxiosError(error) && error.response?.status === 404) {
        continue;
      }

      throw error;
    }
  }

  try {
    const { data } = await httpClient.get("/persona");
    return parsePersonasResponse(data).filter(
      (persona) => persona.projectId === projectId
    );
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 404) {
      return [];
    }

    throw error;
  }
}
