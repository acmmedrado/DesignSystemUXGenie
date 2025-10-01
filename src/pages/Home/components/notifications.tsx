import { Badge } from "@/design-system/atoms/badge";
import { CloseSquare } from "iconsax-reactjs";

export function Notifications() {
  return (
    <div className="bg-white rounded-[8px] p-3 gap-1">
      <p className="typo-h6 text-[var(--dark-charcoal)] mb-2">Notificações</p>
      <div className="flex flex-col p-3 gap-3 rounded-[8px] bg-[var(--ghost-white)]">
        <div className="flex flex-row items-center justify-between w-full">
          <Badge className="bg-white w-auto typo-caption text-[var(--independence)]">
            25/07/2025
          </Badge>
          <CloseSquare size="18" color="var(--light-silver)" variant="Bold" />
        </div>
        <p className="typo-caption text-[var(--gunmetal)]">
          Novo estudo adicionado! Seu estudo "Pesquisa de Comportamento de Novos
          Usuários" foi criado com sucesso.
        </p>
      </div>
    </div>
  );
}
