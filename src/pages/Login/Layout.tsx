import { type ReactNode } from "react";
import { Toaster } from "sonner";

import { PublicFooter } from "@/components/PublicFooter";
import { HomeMenu } from "@/pages/Home/components/homeMenu";
import type { LandingPageSection } from "@/pages/Home/sections";

interface LayoutProps {
  children: ReactNode;
}

const LOGIN_SECTIONS: LandingPageSection[] = [];

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F7]">
      <HomeMenu sections={LOGIN_SECTIONS} />

      <main
        className="flex-1 overflow-x-hidden px-5 pb-12 sm:px-6"
        style={{
          paddingTop: "60px",
        }}
      >
        {children}
      </main>

      <PublicFooter />

      <Toaster richColors position="bottom-right" />
    </div>
  );
}
