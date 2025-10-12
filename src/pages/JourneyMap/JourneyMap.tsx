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
import type { JourneyRecord } from "@/services/journey";
import type { PersonaResponse } from "@/design-system/components/CreatePersonaMultiStepDialog";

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
      <Layout header={<JourneyHeader persona={persona} context={null} />}>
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
        <JourneyHeader persona={persona} context={latestJourney.context ?? null} />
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
