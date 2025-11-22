import IcoMagicpen from "@/design-system/icons/IcoMagicpen";
import { BottomMenu } from "@/design-system/atoms/bottomMenu";
import { TopBar } from "@/design-system/atoms/topBar";
import { JourneyHeader } from "@/pages/JourneyMap/components/JourneyHeader";
import IcoArrowLeft from "@/design-system/icons/IcoArrowLeft";
import { type ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";

type LayoutProps = {
  children: ReactNode;
  header?: ReactNode;
  backHref?: string;
  backLabel?: string;
};

/**
 * Layout do Mapa de Jornada
 * - Mantém espaçamento e estrutura
 * - Remove qualquer cor de fundo das divisões internas
 */
export function Layout({
  children,
  header,
  backHref,
  backLabel = "Voltar",
}: LayoutProps) {
  const navigate = useNavigate();
  const { personaId } = useParams<{ personaId: string }>();

  const handleBack = () => {
    if (backHref) {
      navigate(backHref);
    } else {
      navigate(-1);
    }
  };

  return (
    <div
      className="
        flex flex-col
        min-h-screen
        bg-[var(--ghost-white)]
        overflow-x-hidden
      "
    >
      {/* === TOPBAR FIXA === */}
      <header className="relative z-40 h-[64px]">
        <div className="fixed inset-x-0 top-0 z-50 bg-[var(--ghost-white)]">
          <TopBar />
        </div>
      </header>
      {/* === CONTEÚDO PRINCIPAL === */}
      <div className="flex flex-row flex-1 min-h-0">
        {/* === ÁREA CENTRAL === */}
        <div
          className="
            flex flex-col flex-1
            min-h-0
            overflow-hidden
            gap-4
            px-4 sm:px-6 lg:px-8
            pt-4 sm:pt-6 lg:pt-8
            pb-24 md:pb-20 lg:pb-16
          "
        >
          <div className="flex flex-col gap-4 flex-shrink-0">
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
                  onClick={() => {
                    if (backHref) {
                      navigate(backHref);
                    } else {
                      navigate(-1);
                    }
                  }}
                  className="iconBtn"
                  aria-label="Filtros"
                >
                  <IcoArrowLeft size={20} color="currentColor" />
                </button>
              </div>

              <div className="flex flex-wrap gap-3 justify-end w-full sm:w-auto">
                <button
                  type="button"
                  className="btn btn--square btn--degrade btn--icon-right"
                  onClick={() => personaId && navigate(`/persona/chat/${personaId}`)}
                >
                  <span className="btn__label">Entrevistar Persona</span>
                  <span className="btn__icon">
                    <IcoMagicpen size={20} color="currentColor" />
                  </span>
                </button>
              </div>
            </div>

            {/* === CABEÇALHO (SEM FUNDO) === */}
            <div>{header ?? <JourneyHeader />}</div>
          </div>

          {/* === ÁREA DE CONTEÚDO (SEM FUNDO) === */}
          <main className="flex-1 min-h-0 overflow-hidden">{children}</main>
        </div>
      </div>

      {/* === BOTTOMMENU (MOBILE) === */}
      <div className="lg:hidden">
        <BottomMenu />
      </div>
    </div>
  );
}
