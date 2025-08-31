import { Badge } from "@/components/ui/badge";

export function ProjectHeader() {
  return (
    <div className="flex flex-col items-start justify-center gap-3">
      <Badge className="bg-[var(--tiffany-blue)]">discovery</Badge>
      <h4 className="typo-h4 max-w-[513px] text-[var(--dark-charcoal)]">
        Pesquisa de Comportamento de Novos Usuários
      </h4>
      <div className="w-[253px] h-[2px] bg-[linear-gradient(90deg,_#9124FF_4.27%,_#FF6682_63.34%,_#F2E461_113.12%)]" />
      <p className="typo-caption text-[var(--dark-charcoal)]">
        Criado em: 20/04/2025 | Última alteração: há 1h
      </p>
      <p className="typo-body-1 max-w-[547px] text-[var(--dark-charcoal)]">
        Projeto voltado para entender o perfil, motivações e barreiras dos novos
        usuários que chegam à plataforma, com objetivo de embasar a criação de
        fluxos de onboarding mais eficazes.
      </p>
      <p className="typo-caption text-[var(--dark-charcoal)]">
        Artefatos: 5 | Documentos: 4 | Knowledge Base: 7 registros
      </p>
    </div>
  );
}
