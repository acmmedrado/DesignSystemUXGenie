// src/design-system/components/modals/ConfirmDeleteDialog.tsx
import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/design-system/atoms/dialog";
import { Button } from "@/design-system/atoms/button";
import { cn } from "@/lib/utils";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;     // Excluir (ação destrutiva)
  onCancel: () => void;      // Cancelar

  title?: string;
  description?: string;
  confirmLabel?: string;     // default: "Excluir"
  cancelLabel?: string;      // default: "Cancelar"
  illustration?: React.ReactNode;
  className?: string;

  /** Desabilita botões enquanto processa a exclusão */
  disabled?: boolean;
};

// Permite usar variáveis CSS (e.g. --foo) no style com tipagem segura
type CSSVarStyle = React.CSSProperties & Record<`--${string}`, string | number>;

export function ConfirmDeleteDialog({
  open,
  onOpenChange,
  onConfirm,
  onCancel,
  title = "Excluir definitivamente?",
  description = "Esta ação não pode ser desfeita. Tem certeza de que deseja excluir?",
  confirmLabel = "Excluir",
  cancelLabel = "Cancelar",
  illustration,
  className,
  disabled,
}: Props) {
  const titleId = React.useId();
  const descId = React.useId();

  // Enter = confirmar / Shift+Enter = cancelar
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (e.shiftKey) onCancel();
    else onConfirm();
  };

  // Variáveis de estilo da casca (sem sombra, largura máxima)
  const shellVars: CSSVarStyle = {
    "--shell-shadow": "none",
    "--dlg-maxw": "min(560px, calc(100vw - 48px))",
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-labelledby={titleId}
        aria-describedby={descId}
        // Força largura intrínseca, remove sombra/fundo e deixa só o container do Dialog rolável quando precisar
        className={cn(
          "ds-dialog-content--intrinsic p-0 border-0 bg-transparent shadow-none max-h-[92svh] md:max-h-[92dvh] overflow-auto overscroll-contain [-webkit-overflow-scrolling:touch] [&_button.absolute.right-4.top-4]:hidden",
          className
        )}
        // Confirm: não fecha por Esc/clique-fora
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        {/* Casca com borda em degradê — SEM sombra e com clipping */}
        <div
          className="confirm-exit-shell overflow-hidden mx-auto"
          role="dialog"
          onKeyDown={onKeyDown}
          style={shellVars}
        >
          {/* Raio interno -1px evita bleed do degradê */}
          <div
            className="confirm-exit-modal"
            style={{ borderRadius: "calc(var(--dlg-radius, 12px) - 1px)" }}
          >
            {illustration ? (
              <div className="confirm-exit-illu" aria-hidden="true">
                {illustration}
              </div>
            ) : null}

            <DialogHeader className="w-full items-center">
              <DialogTitle id={titleId} className="confirm-exit-title">
                {title}
              </DialogTitle>
              <DialogDescription id={descId} className="confirm-exit-desc">
                {description}
              </DialogDescription>
            </DialogHeader>

            <div className="confirm-exit-actions">
              <Button
                unstyled
                type="button"
                onClick={onCancel}
                aria-label="Cancelar exclusão"
                className="btn btn--round btn--md btn--white btn--hover-teal-border confirm-exit-btn"
                disabled={disabled}
              >
                {cancelLabel}
              </Button>

              <Button
                unstyled
                type="button"
                onClick={onConfirm}
                aria-label="Salvar rascunho e sair"
                className="btn btn--round btn--md btn--degrade confirm-exit-btn"
              >
                {confirmLabel}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
