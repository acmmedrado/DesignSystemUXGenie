import { ProjectHeader } from "@/pages/Home/components/projectHeader";
import { InfoCardList } from "@/pages/Home/components/infoCardList";
import { ExternalSources } from "@/pages/Home/components/externalSources";
import { Notifications } from "@/pages/Home/components/notifications";
import { Layout } from "./Layout";
import { PersonasSection } from "./components/personaSection";
import { useQuery } from "@tanstack/react-query";
import { httpClient } from "@/services/httpClient";
import { Toaster } from "sonner";

type GetAllPersonasResponse = {
  id: string;
  name: string;
  info: string;
  mainObjective: string;
  updatedAt: Date;
}[];

export function Home() {
  const {
    data: personas,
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
      <Layout>
        <div className="flex items-center justify-center h-full">
          Carregando personas...
        </div>
      </Layout>
    );
  }

  if (isError) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-full">
          Ocorreu um erro ao buscar as personas.
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-row gap-6 items-start">
        <div className="flex flex-col flex-1 gap-[19px] min-w-0">
          <div className="flex flex-row items-start justify-between gap-4">
            <ProjectHeader />
            <InfoCardList />
          </div>

          <PersonasSection personas={personas || []} />
        </div>
        <aside className="flex flex-col gap-6 w-[404px] flex-shrink-0">
          <ExternalSources />
          <Notifications />
        </aside>
      </div>
      <Toaster richColors position="bottom-right" />
    </Layout>
  );
}
