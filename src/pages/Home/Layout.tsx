import { SideMenu } from "@/components/sideMenu";
import { TopBar } from "@/components/topBar";
import { type ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
  return (
    <div className="grid grid-rows-[auto_minmax(0,1fr)] h-dvh bg-[var(--ghost-white)]">
      <header>
        <TopBar />
      </header>
      <div className="flex flex-row overflow-hidden">
        <nav className="flex-shrink-0 flex items-center !py-6">
          <SideMenu />
        </nav>
        <main className="flex-1 min-h-0 overflow-auto overscroll-y-contain mt-5 ml-5 mr-4 p-4">
          {children}
        </main>
      </div>
    </div>
  );
}
