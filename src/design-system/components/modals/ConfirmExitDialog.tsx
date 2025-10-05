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
  onPrimary: () => void;    // Continuar depois (salvar rascunho)
  onSecondary: () => void;  // Sair sem salvar (descartar)
  title?: string;
  description?: string;
  primaryLabel?: string;    // default: "Continuar depois"
  secondaryLabel?: string;  // default: "Sair sem salvar"
  illustration?: React.ReactNode;
  className?: string;
};

export function ConfirmExitDialog({
  open,
  onOpenChange,
  onPrimary,
  onSecondary,
  title = "Quer continuar depois?",
  description = "Salve seu progresso como rascunho e retome quando quiser. Se sair sem salvar, todo o preenchimento será descartado.",
  primaryLabel = "Continuar depois",
  secondaryLabel = "Sair sem salvar",
  illustration,
  className,
}: Props) {
  const titleId = React.useId();
  const descId = React.useId();

  // Enter = primário / Shift+Enter = secundário
  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (e.shiftKey) onSecondary();
    else onPrimary();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-labelledby={titleId}
        aria-describedby={descId}
        // FORÇA largura intrínseca (evita wrapper 720px) + remove sombra/fundo
        className={cn(
          "ds-dialog-content--intrinsic p-0 border-0 bg-transparent shadow-none max-h-[92svh] md:max-h-[92dvh] overflow-auto overscroll-contain [-webkit-overflow-scrolling:touch] [&_button.absolute.right-4.top-4]:hidden",
          className
        )}
        // Confirmação: não fechar por Esc ou clique-fora
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        {/* Casca do degradê COM clipping e SEM sombra */}
        <div
          className="confirm-exit-shell overflow-hidden mx-auto"
          role="dialog"
          onKeyDown={onKeyDown}
          style={{
            // remove a sombra do tema neste modal secundário
            // @ts-expect-error custom var
            ["--shell-shadow"]: "none",
            ["--dlg-maxw"]: "min(560px, calc(100vw - 48px))",
          }}
        >
          {/* Raio interno 1px menor elimina bleed do gradiente */}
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
                onClick={onSecondary}
                aria-label="Descartar alterações e sair"
                className="btn btn--round btn--md btn--white btn--hover-teal-border confirm-exit-btn"
              >
                {secondaryLabel}
              </Button>

              <Button
                unstyled
                type="button"
                onClick={onPrimary}
                aria-label="Salvar rascunho e sair"
                className="btn btn--round btn--md btn--degrade confirm-exit-btn"
              >
                {primaryLabel}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
