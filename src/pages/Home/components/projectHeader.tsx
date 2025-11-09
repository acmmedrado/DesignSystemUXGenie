import { Badge } from "@/design-system/atoms/badge";
import type { ProjectRecord } from "@/services/projects";

type ProjectHeaderProps = {
  className?: string;
  project?: ProjectRecord | null;
};

function formatDate(value: string | undefined): string | undefined {
  if (!value) {
    return undefined;
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

function formatCount(value: number | undefined): string | undefined {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value.toString();
  }

  return undefined;
}

export function ProjectHeader({ className, project }: ProjectHeaderProps) {
  const fallbackDescription =
    "Projeto voltado para entender o perfil, motivações e barreiras dos novos usuários que chegam à plataforma, com objetivo de embasar a criação de fluxos de onboarding mais eficazes.";

  const category = project?.category?.type ?? "Discovery";
  const projectName =
    project?.name ?? project?.basicInfo?.name ?? "Pesquisa de Comportamento de Novos Usuários";
  const createdAt = formatDate(project?.createdAt) ?? "20/04/2025";
  const updatedAt = formatDate(project?.updatedAt) ?? "há 1h";
  const description =
    project?.description ?? project?.basicInfo?.description ?? fallbackDescription;

  const artifacts =
    formatCount(project?.stats?.artifacts ?? project?.artifactsCount) ?? "5";
  const documents =
    formatCount(project?.stats?.documents ?? project?.documentsCount) ?? "4";
  const knowledgeBase =
    formatCount(project?.stats?.knowledgeBase ?? project?.knowledgeBaseCount) ?? "7";

  return (
    <div
      className={`pr-22 md:pr-0 flex flex-col items-start gap-3 w-full min-w-0 ${className || ""}`}
    >
      <Badge className="bg-[var(--tiffany-blue)]">{category.toLowerCase()}</Badge>

      <h4 className="typo-h4 text-[var(--dark-charcoal)] w-full max-w-full lg:max-w-[513px] whitespace-normal break-words">
        {projectName}
      </h4>

      <div className="w-full lg:w-[253px] h-[2px] bg-[linear-gradient(90deg,_#9124FF_4.27%,_#FF6682_63.34%,_#F2E461_113.12%)]" />

      <p className="typo-caption text-[var(--dark-charcoal)] w-full max-w-full whitespace-normal break-words">
        Criado em: {createdAt} | Última alteração: {updatedAt}
      </p>

      <p className="typo-body-1 text-[var(--dark-charcoal)] w-full max-w-full lg:max-w-[547px] whitespace-normal break-words">
        {description}
      </p>

      <p className="typo-caption text-[var(--dark-charcoal)] w-full max-w-full whitespace-normal break-words">
        Artefatos: {artifacts} | Documentos: {documents} | Knowledge Base: {knowledgeBase} registros
      </p>
    </div>
  );
}
