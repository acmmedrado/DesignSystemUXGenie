import { SideMenu } from "@/design-system/atoms/sideMenu"
import { BottomMenu } from "@/design-system/atoms/bottomMenu"
import { TopBar } from "@/design-system/atoms/topBar"
import type { ReactNode } from "react"

type LayoutProps = {
  children: ReactNode
  /** remove padding inferior (usado no Chat) */
  noBottomPadding?: boolean
}

export function Layout({ children, noBottomPadding }: LayoutProps) {
  return (
    <div className="flex flex-col h-dvh bg-[var(--ghost-white)] overflow-hidden">
      {/* TopBar fixa */}
      <header className="flex-shrink-0">
        <TopBar />
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* SideMenu apenas em desktop */}
        <aside className="hidden lg:flex flex-shrink-0 items-center">
          <SideMenu />
        </aside>

        {/* Conteúdo principal com scroll interno */}
        <main
          className={`
            flex-1 flex flex-col overflow-hidden
            bg-[var(--ghost-white)]
          `}
          style={{
            // margem inferior mínima no desktop, maior no mobile
            paddingBottom: noBottomPadding
              ? "0px"
              : "calc(env(safe-area-inset-bottom, 0px) + 10px)",
          }}
        >
          <div
            className="
              flex-1 overflow-y-auto overscroll-y-contain min-h-0
              px-4 sm:px-5 pt-4 lg:pt-5
            "
          >
            {children}
          </div>
        </main>
      </div>

      {/* BottomMenu apenas em mobile */}
      <footer
        className="lg:hidden flex-shrink-0"
        style={{
          height: "4.5rem", // altura base do menu inferior
        }}
      >
        <BottomMenu />
      </footer>
    </div>
  )
}
