import { type ReactNode } from "react";
import { HomeMenu } from "./components/homeMenu";
import { LANDING_PAGE_SECTIONS } from "./sections";

type LayoutProps = { children: ReactNode };

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F7]">
      <HomeMenu sections={LANDING_PAGE_SECTIONS} />

      <main
        className="flex-1 overflow-x-hidden px-5 pb-12 sm:px-6"
        style={{
          paddingTop: "var(--home-section-offset, 160px)",
          minHeight: "calc(100vh - var(--home-header-height, 0px))",
        }}
      >
        {children}
      </main>
    </div>
  );
}
