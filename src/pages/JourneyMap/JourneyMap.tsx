import { useMemo } from "react";
import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";

import { Layout } from "@/pages/JourneyMap/Layout";
import { JourneyGrid } from "@/pages/JourneyMap/components/JourneyGrid/JourneyGrid";
import { JourneyHeader } from "@/pages/JourneyMap/components/JourneyHeader";
import { LoadingOverlay } from "@/design-system/components/loadingOverlay";
import { Toaster } from "sonner";
import { fetchJourney } from "@/services/journey";
import { fetchPersonaById } from "@/services/persona";
import { fetchProjectById, type ProjectRecord } from "@/services/projects";
import type { JourneyRecord } from "@/services/journey";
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

function extractPersonaProject(persona?: PersonaResponse | null) {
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

function getLatestJourney(journeys: JourneyRecord[]): JourneyRecord | null {
  if (!journeys.length) {
    return null;
  }

  return [...journeys].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return dateB - dateA;
  })[0];
}

export function JourneyMap() {
  const { personaId } = useParams<{ personaId: string }>();

  const {
    data: persona,
    isLoading: isLoadingPersona,
    isError: isPersonaError,
  } = useQuery<PersonaResponse>({
    queryKey: ["persona", personaId],
    queryFn: () => fetchPersonaById(personaId!),
    enabled: !!personaId,
  });

  const personaProject = useMemo(
    () => extractPersonaProject(persona),
    [persona]
  );

  const { data: linkedProject } = useQuery<ProjectRecord | null>({
    queryKey: ["project", personaProject.id],
    queryFn: () => fetchProjectById(personaProject.id!),
    enabled: Boolean(personaProject.id),
  });

  const {
    data: journeys = [],
    isLoading: isLoadingJourney,
    isError: isJourneyError,
  } = useQuery<JourneyRecord[]>({
    queryKey: ["journey", personaId],
    queryFn: () => fetchJourney(personaId!),
    enabled: !!personaId,
  });

  const latestJourney = useMemo(
    () => getLatestJourney(journeys),
    [journeys]
  );

  const resolvedProjectName =
    linkedProject?.basicInfo?.name ??
    linkedProject?.name ??
    personaProject.name ??
    null;

  const resolvedProjectDescription =
    linkedProject?.basicInfo?.description ??
    linkedProject?.description ??
    personaProject.description ??
    null;

  if (!personaId) {
    return (
      <Layout>
        <LoadingOverlay text="Persona não encontrada." />
        <Toaster richColors position="bottom-right" />
      </Layout>
    );
  }

  if (isLoadingPersona || isLoadingJourney) {
    return (
      <Layout>
        <LoadingOverlay text="Carregando mapa de jornada..." />
        <Toaster richColors position="bottom-right" />
      </Layout>
    );
  }

  if (isPersonaError || isJourneyError || !persona) {
    return (
      <Layout>
        <LoadingOverlay text="Erro ao carregar os dados da persona." />
        <Toaster richColors position="bottom-right" />
      </Layout>
    );
  }

  if (!latestJourney) {
    return (
      <Layout
        header={
          <JourneyHeader
            persona={persona}
            context={null}
            projectName={resolvedProjectName}
            projectDescription={resolvedProjectDescription}
          />
        }
      >
        <div className="flex items-center justify-center h-full text-center typo-body-1 text-[var(--dark-charcoal)]">
          Nenhum mapa de jornada foi gerado para esta persona. Aplique um estudo
          para visualizar os dados.
        </div>
        <Toaster richColors position="bottom-right" />
      </Layout>
    );
  }

  return (
    <Layout
      header={
        <JourneyHeader
          persona={persona}
          context={latestJourney.context ?? null}
          projectName={resolvedProjectName}
          projectDescription={resolvedProjectDescription}
        />
      }
    >
      <JourneyGrid
        stageData={latestJourney.stageData}
        painData={latestJourney.painData}
        opportunityData={latestJourney.opportunityData}
        emotionData={latestJourney.emotionData}
      />
      <Toaster richColors position="bottom-right" />
    </Layout>
  );
}
