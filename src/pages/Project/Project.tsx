import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { Toaster } from "sonner";

import { AppLayout } from "@/layouts/AppLayout";
import { ProjectHeader } from "@/pages/Home/components/projectHeader";
import { InfoCardList } from "@/pages/Home/components/infoCardList";
import { ExternalSources } from "@/pages/Home/components/externalSources";
import { Notifications } from "@/pages/Home/components/notifications";
import { PersonasSection } from "@/pages/Home/components/personaSection";
import { Button } from "@/design-system/atoms/button";
import { useProjectDialog } from "@/contexts/ProjectDialogContext";
import {
  fetchProjectById,
  fetchProjectPersonas,
  type ProjectRecord,
} from "@/services/projects";
import { type PersonaRow } from "@/design-system/components/PersonaTable";

export function Project() {
  const { projectId } = useParams<{ projectId: string }>();
  const { openDialog: openProjectDialog } = useProjectDialog();

  const {
    data: project,
    isLoading: isLoadingProject,
    isError: isProjectError,
  } = useQuery<ProjectRecord | null>({
    queryKey: ["project", projectId],
    queryFn: () => fetchProjectById(projectId!),
    enabled: Boolean(projectId),
  });

  const {
    data: personas = [],
    isLoading: isLoadingPersonas,
    isError: isPersonasError,
  } = useQuery({
    queryKey: ["project-personas", projectId],
    queryFn: async () => {
      if (!projectId) {
        return [] as PersonaRow[];
      }

      const records = await fetchProjectPersonas(projectId);
      return records.map((persona) => ({
        id: persona.id,
        name: persona.name || "Persona sem nome",
        info: persona.info || "",
        mainObjective: persona.mainObjective || "",
        updatedAt: persona.updatedAt ?? "",
      }));
    },
    enabled: Boolean(projectId),
  });

  if (!projectId) {
    return (
      <AppLayout>
        <div className="flex h-full items-center justify-center text-center">
          Projeto não encontrado.
        </div>
      </AppLayout>
    );
  }

  if (isLoadingProject) {
    return (
      <AppLayout>
        <div className="flex h-full items-center justify-center text-center">
          Carregando projeto...
        </div>
      </AppLayout>
    );
  }

  if (isProjectError) {
    return (
      <AppLayout>
        <div className="flex h-full items-center justify-center text-center">
          Ocorreu um erro ao buscar os dados do projeto.
        </div>
      </AppLayout>
    );
  }

  if (!project) {
    return (
      <AppLayout>
        <div className="flex h-full items-center justify-center text-center">
          Projeto não encontrado.
        </div>
      </AppLayout>
    );
  }

  if (isLoadingPersonas) {
    return (
      <AppLayout>
        <div className="flex h-full items-center justify-center text-center">
          Carregando personas...
        </div>
      </AppLayout>
    );
  }

  if (isPersonasError) {
    return (
      <AppLayout>
        <div className="flex h-full items-center justify-center text-center">
          Ocorreu um erro ao buscar as personas.
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="flex items-center justify-between gap-4 pb-4">
        <div>
          <h2 className="typo-h5 text-[var(--dark-charcoal)]">Projetos</h2>
          <p className="typo-body-2 text-[var(--dark-charcoal)] text-opacity-80">
            Crie um novo projeto para organizar personas, jornadas e artefatos.
          </p>
        </div>

        <Button
          unstyled
          type="button"
          className="btn btn--round btn--md btn--degrade"
          onClick={() => openProjectDialog()}
        >
          Criar projeto
        </Button>
      </div>

      <div className="flex w-full max-w-full flex-col items-start gap-8 min-w-0 lg:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <div className="flex min-w-0 flex-col items-start gap-4 lg:flex-row lg:justify-between">
            <ProjectHeader className="flex-1 min-w-0" project={project} />
            <InfoCardList className="min-w-0 w-full lg:w-auto flex-shrink-0" />
          </div>

          <PersonasSection
            personas={personas}
            className="min-w-0"
            projectId={projectId}
          />
        </div>

        <aside className="flex min-w-0 w-full flex-col gap-6 lg:max-w-[320px] flex-shrink-0">
          <ExternalSources />
          <Notifications />
        </aside>
      </div>

      <Toaster richColors position="bottom-right" />
    </AppLayout>
  );
}
