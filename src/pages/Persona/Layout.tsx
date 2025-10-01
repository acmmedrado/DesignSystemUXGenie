import { SideMenu } from "@/design-system/atoms/sideMenu";
import { TopBar } from "@/design-system/atoms/topBar";
import { Button } from "@/design-system/atoms/button";
import { FolderAdd, Magicpen } from "iconsax-reactjs";
import { type ReactNode } from "react";
import { useNavigate } from "react-router";

type LayoutProps = {
  children: ReactNode;
  personaId: string;
};

export function Layout({ children, personaId }: LayoutProps) {
  const navigate = useNavigate();
  return (
    <div className="grid grid-rows-[auto_1fr] h-screen bg-[var(--ghost-white)]">
      <header>
        <TopBar />
      </header>
      <div className="flex flex-row overflow-hidden">
        <nav className="flex-shrink-0 flex items-center !py-6">
          <SideMenu />
        </nav>
        <div className="flex flex-col gap-2 mr-4 mt-4 overflow-hidden">
          <div className="flex flex-row gap-3 items-center justify-end">
            <Button variant={"bg-blue-with-border"}>
              Salvar estudo
              <FolderAdd color="white" className="!size-5" />
            </Button>
            <Button
              variant={"bg-gradient-light-rounded"}
              onClick={() => navigate(`/persona/chat/${personaId}`)}
            >
              Entrevistar Persona
              <Magicpen color="white" className="!size-5" />
            </Button>

            <Button variant={"bg-white-with-border"}>Aplicar estudo</Button>
          </div>
          <main className="flex-1 overflow-auto p-4">{children}</main>
        </div>
      </div>
    </div>
  );
}
