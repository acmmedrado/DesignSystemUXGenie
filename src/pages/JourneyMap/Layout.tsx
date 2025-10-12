import { SideMenu } from "@/design-system/atoms/sideMenu";
import { BottomMenu } from "@/design-system/atoms/bottomMenu";
import { TopBar } from "@/design-system/atoms/topBar";
import { JourneyHeader } from "@/pages/JourneyMap/components/JourneyHeader";
import { type ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
  header?: ReactNode;
};

/**
 * Layout do Mapa de Jornada
 * - Mantém espaçamento e estrutura
 * - Remove qualquer cor de fundo das divisões internas
 */
export function Layout({ children, header }: LayoutProps) {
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
        {/* === SIDEMENU (DESKTOP) === */}
        <nav className="hidden lg:flex flex-shrink-0 items-center !py-6">
          <SideMenu />
        </nav>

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
          {/* === CABEÇALHO (SEM FUNDO) === */}
          <div className="flex-shrink-0">{header ?? <JourneyHeader />}</div>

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
