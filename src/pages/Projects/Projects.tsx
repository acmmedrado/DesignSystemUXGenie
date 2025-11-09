import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Toaster } from "sonner";

import { AppLayout } from "@/layouts/AppLayout";
import { Button } from "@/design-system/atoms/button";
import { useProjectDialog } from "@/contexts/ProjectDialogContext";
import { fetchProjects, type ProjectRecord } from "@/services/projects";

function formatDate(value: string | undefined): string | null {
  if (!value) {
    return null;
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

function ProjectListItem({ project }: { project: ProjectRecord }) {
  const categoryLabel = project.category?.type ?? "Projeto";
  const name = project.name ?? project.basicInfo?.name ?? "Projeto sem nome";
  const description = project.description ?? project.basicInfo?.description ??
    "Adicione uma descrição para contextualizar o time sobre este projeto.";
  const createdAt = formatDate(project.createdAt);
  const updatedAt = formatDate(project.updatedAt);

  return (
    <li>
      <Link
        to={`/projetos/${project.id}`}
        className="group flex flex-col gap-3 rounded-[12px] border border-[var(--lavender-gray)] bg-white p-4 transition-colors hover:border-[var(--charleston-green)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--charleston-green)]"
      >
        <div className="flex flex-col gap-2">
          <span className="inline-flex items-center rounded-full bg-[var(--tiffany-blue)]/20 px-2 py-1 text-xs font-medium uppercase tracking-wide text-[var(--tiffany-blue)]">
            {categoryLabel}
          </span>

          <h3 className="typo-h6 text-[var(--dark-charcoal)] group-hover:text-[var(--charleston-green)]">
            {name}
          </h3>

          <p className="typo-body-2 text-[var(--dark-charcoal)] text-opacity-80">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 text-[13px] text-[var(--dark-charcoal)] text-opacity-70">
          {createdAt && <span>Criado em {createdAt}</span>}
          {updatedAt && <span>• Atualizado em {updatedAt}</span>}
        </div>
      </Link>
    </li>
  );
}

export function Projects() {
  const { openDialog: openProjectDialog } = useProjectDialog();
  const {
    data: projects = [],
    isLoading,
    isError,
  } = useQuery<ProjectRecord[]>({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });

  return (
    <AppLayout>
      <div className="flex items-center justify-between gap-4 pb-4">
        <div>
          <h2 className="typo-h5 text-[var(--dark-charcoal)]">Projetos</h2>
          <p className="typo-body-2 text-[var(--dark-charcoal)] text-opacity-80">
            Selecione um projeto existente ou crie um novo para centralizar personas,
            jornadas e artefatos.
          </p>
        </div>

        <Button
          unstyled
          type="button"
          className="btn btn--round btn--md btn--degrade"
          onClick={openProjectDialog}
        >
          Criar projeto
        </Button>
      </div>

      {isLoading ? (
        <div className="flex h-full flex-1 items-center justify-center text-center">
          Carregando projetos...
        </div>
      ) : isError ? (
        <div className="flex h-full flex-1 items-center justify-center text-center">
          Ocorreu um erro ao carregar os projetos.
        </div>
      ) : projects.length === 0 ? (
        <div className="flex h-full flex-1 flex-col items-center justify-center gap-3 rounded-[12px] border border-dashed border-[var(--lavender-gray)] bg-white p-8 text-center">
          <p className="typo-body-1 text-[var(--dark-charcoal)]">
            Nenhum projeto cadastrado ainda.
          </p>
          <p className="typo-body-2 text-[var(--dark-charcoal)] text-opacity-70">
            Clique em “Criar projeto” para iniciar um novo workspace.
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectListItem key={project.id} project={project} />
          ))}
        </ul>
      )}

      <Toaster richColors position="bottom-right" />
    </AppLayout>
  );
}
