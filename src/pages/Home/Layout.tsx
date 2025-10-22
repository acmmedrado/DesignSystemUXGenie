import { type ReactNode } from "react";
import { HomeMenu } from "./components/homeMenu";
import { LANDING_PAGE_SECTIONS } from "./sections";

type LayoutProps = { children: ReactNode };

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[var(--ghost-white)]">
      <HomeMenu sections={LANDING_PAGE_SECTIONS} />

      <main
        className="
          flex-1 min-h-0
          overflow-y-auto overflow-x-hidden overscroll-y-contain
          px-5 sm:px-6 pt-14 lg:pt-20
          pb-24 pb-safe
        "
      >
        {children}
      </main>
    </div>
  );
}
