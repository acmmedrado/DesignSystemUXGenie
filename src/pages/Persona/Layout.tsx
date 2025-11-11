import { SideMenu } from "@/design-system/atoms/sideMenu";
import { BottomMenu } from "@/design-system/atoms/bottomMenu";
import { TopBar } from "@/design-system/atoms/topBar";
import IcoMagicpen from "@/design-system/icons/IcoMagicpen";
import IcoArrowLeft from "@/design-system/icons/IcoArrowLeft";
import { type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createJourney, fetchJourney, type JourneyRecord } from "@/services/journey";
import { toast, Toaster } from "sonner";
import { parseApiError } from "@/lib/parse-api-error";

type LayoutProps = {
  children: ReactNode;
  personaId: string;
  backHref?: string;
  backLabel?: string;
};

export function Layout({ children, personaId, backHref, backLabel = "Voltar" }: LayoutProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: journeys = [], isFetching: isFetchingJourneys } = useQuery({
    queryKey: ["journey", personaId],
    queryFn: () => fetchJourney(personaId),
    enabled: !!personaId,
    staleTime: 5 * 60 * 1000,
  });

  const { mutateAsync: applyJourneyStudy, isPending } = useMutation({
    mutationFn: () => createJourney(personaId),
  });

  async function handleApplyStudy() {
    if (journeys.length > 0) {
      navigate(`/persona/${personaId}/journey`);
      return;
    }

    try {
      const journey = await applyJourneyStudy();

      queryClient.setQueryData<JourneyRecord[]>(
        ["journey", personaId],
        (previous = []) => {
          const withoutDuplicate = previous.filter((item) => item.id !== journey.id);
          return [journey, ...withoutDuplicate];
        }
      );

      navigate(`/persona/${personaId}/journey`);
    } catch (error) {
      console.error("Failed to apply journey study.", error);
      const { title, description } = parseApiError(error, {
        fallbackMessage: "Não foi possível aplicar o estudo.",
        unexpectedMessage: "Não foi possível aplicar o estudo. Tente novamente.",
      });

      toast.error(title, description ? { description } : undefined);
    }
  }

  return (
    <div
      className="
        grid grid-rows-[auto_minmax(0,1fr)]
        h-dvh
        bg-[var(--ghost-white)]
        overflow-x-hidden
      "
    >
      {/* TopBar fixa */}
      <header className="sticky top-0 z-40">
        <TopBar />
      </header>

      {/* Conteúdo principal */}
      <div className="flex flex-row overflow-hidden">
        {/* SideMenu apenas no desktop */}
        <nav className="hidden lg:flex flex-shrink-0 items-start !py-6">
          <SideMenu />
        </nav>

        {/* Área central responsiva */}
        <div
          className="
            flex flex-col flex-1
            overflow-hidden
            px-4 sm:px-6 lg:px-8
            pt-2 
            gap-4
            min-w-0
          "
        >
          {/* === BARRA DE BOTÕES === */}
          <div
            className="
              flex flex-wrap
              items-center
              justify-between
              gap-3
              sticky top-0 z-20
              bg-[var(--ghost-white)]
              py-2
            "
          >
            <div className="flex w-full items-center justify-start sm:w-auto">
              <button
                type="button"
                className="btn btn--square btn--degrade btn--outline btn--icon-left"
                onClick={() => {
                  if (backHref) {
                    navigate(backHref);
                  } else {
                    navigate(-1);
                  }
                }}
              >
                <span className="btn__icon">
                  <IcoArrowLeft size={20} color="currentColor" />
                </span>
                <span className="btn__label">{backLabel}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-3 justify-end w-full sm:w-auto">
              <button
                type="button"
                className="btn btn--square btn--degrade btn--icon-right"
                onClick={() => navigate(`/persona/chat/${personaId}`)}
              >
                <span className="btn__label">Entrevistar Persona</span>
                <span className="btn__icon">
                  <IcoMagicpen size={20} color="currentColor" />
                </span>
              </button>

              <button
                type="button"
                className="btn btn--square btn--degrade btn--outline"
                onClick={handleApplyStudy}
                disabled={isPending || isFetchingJourneys}
                aria-busy={isPending || isFetchingJourneys}
              >
                <span className="btn__label">
                  {isPending
                    ? "Aplicando estudo..."
                    : isFetchingJourneys
                      ? "Verificando estudo..."
                      : "Aplicar estudo"}
                </span>
              </button>
            </div>
          </div>

          {/* === CONTEÚDO INTERNO === */}
          <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-y-contain w-full grid">
            {children}
          </main>
        </div>
      </div>

      {/* BottomMenu no mobile */}
      <div className="lg:hidden">
        <BottomMenu />
      </div>

      <Toaster richColors position="bottom-right" />
    </div>
  );
}
