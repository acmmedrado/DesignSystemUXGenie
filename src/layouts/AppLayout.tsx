import { SideMenu } from "@/design-system/atoms/sideMenu";
import { BottomMenu } from "@/design-system/atoms/bottomMenu";
import { TopBar } from "@/design-system/atoms/topBar";
import { type ReactNode } from "react";

type LayoutProps = { children?: ReactNode };

export function AppLayout({ children }: LayoutProps) {
  return (
    <div className="grid grid-rows-[auto_minmax(0,1fr)] h-dvh bg-[var(--ghost-white)] overflow-x-hidden">
      <header>
        <TopBar />
      </header>

      <div className="flex flex-row overflow-hidden">
        {/* SideMenu só no desktop */}
        <nav className="hidden lg:flex flex-shrink-0 items-center !py-6">
          <SideMenu />
        </nav>

        {/* Main com respiro lateral, topo e fundo (mobile e desktop) */}
        <main
          className="
            flex-1 min-h-0
            overflow-y-auto overflow-x-hidden overscroll-y-contain
            px-5 sm:px-6 /* laterais */
            pt-6 lg:pt-6           /* topo */
            pb-28 md:pb-24 lg:pb-16 /* fundo (respiro geral) */
            pb-safe                 /* + safe area/bottom menu */
          "
        >
          {children}
        </main>
      </div>

      {/* BottomMenu só no mobile */}
      <div className="lg:hidden">
        <BottomMenu />
      </div>
    </div>
  );
}
