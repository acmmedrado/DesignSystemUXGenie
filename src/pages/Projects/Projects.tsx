import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Toaster } from "sonner";

import { AppLayout } from "@/layouts/AppLayout";
import { useProjectDialog } from "@/contexts/ProjectDialogContext";
import BrandHome from "@/design-system/brand/BrandHome";
import { Button } from "@/design-system/atoms/button";
import { HeroStatsCard } from "@/pages/Home/components/HeroStatsCard";
import { ProjectsListSection } from "./components/ProjectsListSection";
import { fetchProjects, type ProjectRecord } from "@/services/projects";
import { type ProjectRow } from "@/design-system/components/ProjectTable";

function ProjectsHero({ onCreateProject }: { onCreateProject: () => void }) {
  return (
    <section className="flex flex-col gap-8 rounded-[12px] bg-white p-6 sm:p-8 shadow-[0_12px_40px_rgba(19,31,53,0.08)]">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex max-w-2xl flex-col gap-[42px]">
          <div className="flex flex-wrap items-start gap-6 lg:gap-8">
            <p className="origin-top-left -rotate-[4deg] text-center font-['Caveat',cursive] text-[82.1px] font-bold leading-[62.83px] text-[#EAEAEA]">
              Sua nova IA
            </p>

            <div className="flex w-full min-h-[100px] max-w-[900px] flex-col items-start justify-between gap-8 rounded-[1px] lg:-mt-[45px] lg:flex-row">
              <BrandHome />

              <p className="max-w-[320px] text-center text-[16px] leading-[22px] tracking-[0.02em] text-[#323333] lg:text-left">
                Entre a lógica da máquina e a <span className="italic font-semibold">sensibilidade</span> humana
              </p>
            </div>
          </div>

          <p className="max-w-[496.21px] text-[18px] leading-[23.4px] tracking-[0.03em] text-[#323333]">
            Explorando como a inteligência artificial <span className="font-medium">pode compreender, representar e simular o comportamento humano</span> no design de experiências.
          </p>
        </div>

        <div className="flex w-full items-center justify-center lg:w-auto">
          <HeroStatsCard />
        </div>
      </div>

      <div className="flex justify-end">
        <Button unstyled type="button" className="btn btn--round btn--md btn--degrade" onClick={onCreateProject}>
          Criar projeto
        </Button>
      </div>
    </section>
  );
}

export function Projects() {
  const { openDialog: openProjectDialog } = useProjectDialog();
  const { data: projects = [], isLoading, isError } = useQuery<ProjectRecord[]>({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });

  const projectRows = useMemo<ProjectRow[]>(() => {
    return projects.map((project) => ({
      id: project.id,
      name: project.name ?? project.basicInfo?.name ?? "Projeto sem nome",
      description:
        project.description ?? project.basicInfo?.description ?? "Adicione uma descrição ao projeto",
      categoryLabel: project.category?.type ?? undefined,
      updatedAt: project.updatedAt ?? null,
      createdAt: project.createdAt ?? null,
      personasCount:
        project.personasCount ?? project.stats?.personas ?? null,
      record: project,
    }));
  }, [projects]);

  return (
    <AppLayout>
      <div className="flex flex-col gap-6 pb-6">
        <ProjectsHero onCreateProject={() => openProjectDialog()} />

        <ProjectsListSection
          projects={projectRows}
          isLoading={isLoading}
          isError={isError}
          onCreateProject={() => openProjectDialog()}
        />
      </div>

      <Toaster richColors position="bottom-right" />
    </AppLayout>
  );
}
