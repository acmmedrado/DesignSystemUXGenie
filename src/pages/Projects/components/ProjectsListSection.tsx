import { useState } from "react";

import TextFieldSearch from "@/design-system/atoms/TextFieldSearch";
import { ProjectTable, type ProjectRow } from "@/design-system/components/ProjectTable";

interface ProjectsListSectionProps {
  projects: ProjectRow[];
  isLoading: boolean;
  isError: boolean;
  onCreateProject: () => void;
  className?: string;
}

export function ProjectsListSection({
  projects,
  isLoading,
  isError,
  onCreateProject,
  className = "",
}: ProjectsListSectionProps) {
  const [query, setQuery] = useState("");

  return (
    <section className={`bg-white flex flex-col rounded-[8px] p-3 gap-3 min-w-0 ${className}`}>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between w-full min-w-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="typo-h6 text-[var(--dark-charcoal)]">Projetos</span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto min-w-0">
          <TextFieldSearch
            value={query}
            onValueChange={setQuery}
            onEnter={(value) => setQuery(value.trim())}
            placeholder="Pesquisar"
            className="flex-1 min-w-0"
          />

          <button
            type="button"
            className="btn btn--square btn--degrade"
            onClick={onCreateProject}
          >
            <span className="btn__label">Criar projeto</span>
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex h-full min-h-[200px] items-center justify-center text-center">
          Carregando projetos...
        </div>
      ) : isError ? (
        <div className="flex h-full min-h-[200px] items-center justify-center text-center">
          Ocorreu um erro ao carregar os projetos.
        </div>
      ) : (
        <ProjectTable data={projects} query={query} onCreateProject={onCreateProject} />
      )}
    </section>
  );
}
