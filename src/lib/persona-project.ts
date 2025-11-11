import type { PersonaResponse } from "@/design-system/components/CreatePersonaMultiStepDialog";

type UnknownRecord = Record<string, unknown>;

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

export function extractPersonaProject(persona?: PersonaResponse | null) {
  if (!persona) {
    return { id: undefined, name: undefined, description: undefined };
  }

  const base = persona as PersonaResponse & UnknownRecord;

  const directId =
    getString(base["projectId"]) ?? getString(base["project_id"]);

  let nestedId: string | undefined;
  let nestedName: string | undefined;
  let nestedDescription: string | undefined;

  const project = base["project"];
  if (isObject(project)) {
    nestedId = getString(project["id"]) ?? getString(project["_id"]);

    const basicInfo = isObject(project["basic_info"])
      ? (project["basic_info"] as UnknownRecord)
      : undefined;

    nestedName =
      getString(project["name"]) ??
      getString(project["title"]) ??
      (basicInfo ? getString(basicInfo["name"]) : undefined);

    nestedDescription =
      getString(project["description"]) ??
      (basicInfo ? getString(basicInfo["description"]) : undefined);
  }

  const fallbackName = getString(base["projectName"]) ?? nestedName;
  const fallbackDescription =
    getString(base["projectDescription"]) ?? nestedDescription;

  return {
    id: nestedId ?? directId,
    name: fallbackName,
    description: fallbackDescription,
  };
}
