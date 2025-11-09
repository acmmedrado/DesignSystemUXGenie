import { AppLayout } from "@/layouts/AppLayout";
import { ProjectHeader } from "@/pages/Home/components/projectHeader";
import { InfoCardList } from "@/pages/Home/components/infoCardList";
import { ExternalSources } from "@/pages/Home/components/externalSources";
import { Notifications } from "@/pages/Home/components/notifications";
import { PersonasSection } from "@/pages/Home/components/personaSection";
import { useQuery } from "@tanstack/react-query";
import { httpClient } from "@/services/httpClient";
import { Toaster } from "sonner";
import { Button } from "@/design-system/atoms/button";
import { useProjectDialog } from "@/contexts/ProjectDialogContext";

type GetAllPersonasResponse = {
  id: string;
  name: string;
  info: string;
  mainObjective: string;
  updatedAt: string;
}[];

export function Projects() {
  const { openDialog: openProjectDialog } = useProjectDialog();
  const {
    data: personas = [],
    isLoading,
    isError,
  } = useQuery<GetAllPersonasResponse>({
    queryKey: ["getAllPersonas"],
    queryFn: async () => {
      const { data } = await httpClient.get("/persona");
      return data;
    },
  });

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-full">
          Carregando personas...
        </div>
      </AppLayout>
    );
  }

  if (isError) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-full">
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
          onClick={openProjectDialog}
        >
          Criar projeto
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row items-start w-full max-w-full gap-8 min-w-0">
        <div className="flex flex-col flex-1 gap-6 min-w-0">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-4 min-w-0">
            <ProjectHeader className="flex-1 min-w-0" />
            <InfoCardList className="w-full lg:w-auto flex-shrink-0 min-w-0" />
          </div>

          <PersonasSection personas={personas} className="min-w-0" />
        </div>

        <aside className="flex flex-col gap-6 w-full lg:max-w-[320px] flex-shrink-0 min-w-0">
          <ExternalSources />
          <Notifications />
        </aside>
      </div>

      <Toaster richColors position="bottom-right" />
    </AppLayout>
  );
}
