import { Badge } from "@/design-system/atoms/badge";

type ProjectHeaderProps = {
  className?: string;
};

export function ProjectHeader({ className }: ProjectHeaderProps) {
  return (
    <div
      className={`pr-22 md:pr-0 flex flex-col items-start gap-3 w-full min-w-0 ${className || ""}`}
    >
      <Badge className="bg-[var(--tiffany-blue)]">discovery</Badge>

      <h4 className="typo-h4 text-[var(--dark-charcoal)] w-full max-w-full lg:max-w-[513px] whitespace-normal break-words">
        Pesquisa de Comportamento de Novos Usuários
      </h4>

      <div className="w-full lg:w-[253px] h-[2px] bg-[linear-gradient(90deg,_#9124FF_4.27%,_#FF6682_63.34%,_#F2E461_113.12%)]" />

      <p className="typo-caption text-[var(--dark-charcoal)] w-full max-w-full whitespace-normal break-words">
        Criado em: 20/04/2025 | Última alteração: há 1h
      </p>

      <p className="typo-body-1 text-[var(--dark-charcoal)] w-full max-w-full lg:max-w-[547px] whitespace-normal break-words">
        Projeto voltado para entender o perfil, motivações e barreiras dos novos
        usuários que chegam à plataforma, com objetivo de embasar a criação de
        fluxos de onboarding mais eficazes.
      </p>

      <p className="typo-caption text-[var(--dark-charcoal)] w-full max-w-full whitespace-normal break-words">
        Artefatos: 5 | Documentos: 4 | Knowledge Base: 7 registros
      </p>
    </div>
  );
}
