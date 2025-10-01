import { SideMenu } from "@/design-system/atoms/sideMenu";
import { TopBar } from "@/design-system/atoms/topBar";
import { type ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
  return (
    <div className="grid grid-rows-[auto_1fr] h-screen bg-[var(--ghost-white)]">
      <header>
        <TopBar />
      </header>
      <div className="flex flex-row overflow-hidden">
        <nav className="flex-shrink-0 flex items-center !py-6">
          <SideMenu />
        </nav>

        <main className="flex-1 overflow-auto p-4">{children}</main>
      </div>
    </div>
  );
}
