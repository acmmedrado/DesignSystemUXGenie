import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";

import { cn } from "@/lib/utils";

import { ChatSendButton } from "@/design-system/atoms/ChatSendButton";
import type {
  JourneyEmotion,
  JourneyOpportunity,
  JourneyStage,
} from "@/services/journey";

export type JourneyCardAnchorRect = {
  top: number;
  left: number;
  width: number;
  height: number;
};

type BaseSelection = {
  phaseIndex: number;
  cardIndex: number;
  anchorRect: JourneyCardAnchorRect;
};

type StageSelection = BaseSelection & {
  type: "stage";
  data: JourneyStage;
};

type PainSelection = BaseSelection & {
  type: "pain";
  itemIndex: number;
  data: string;
};

type JourneyOpportunityItem = JourneyOpportunity["opportunities"][number];

type OpportunitySelection = BaseSelection & {
  type: "opportunity";
  itemIndex: number;
  data: JourneyOpportunityItem;
};

type EmotionSelection = BaseSelection & {
  type: "emotion";
  data: JourneyEmotion;
};

export type JourneyCardSelection =
  | StageSelection
  | PainSelection
  | OpportunitySelection
  | EmotionSelection;

export type JourneyCardEditPayload =
  | { type: "stage"; phaseIndex: number; cardIndex: number; value: string }
  | {
      type: "pain";
      phaseIndex: number;
      cardIndex: number;
      itemIndex: number;
      value: string;
    }
  | {
      type: "opportunity";
      phaseIndex: number;
      cardIndex: number;
      itemIndex: number;
      value: string;
    }
  | { type: "emotion"; phaseIndex: number; cardIndex: number; value: string };

type JourneyCardEditDialogProps = {
  selection: JourneyCardSelection | null;
  onClose: () => void;
  onSave: (payload: JourneyCardEditPayload) => void;
};

const placeholderByType: Record<JourneyCardSelection["type"], string> = {
  stage: "Edite a descrição deste estágio...",
  pain: "Atualize o ponto de dor...",
  opportunity: "Refine a oportunidade selecionada...",
  emotion: "Edite o relato deste sentimento...",
};

const ariaLabelByType: Record<JourneyCardSelection["type"], string> = {
  stage: "Descrição do estágio",
  pain: "Texto do ponto de dor",
  opportunity: "Texto da oportunidade",
  emotion: "Relato do sentimento",
};

const dialogLabelByType: Record<JourneyCardSelection["type"], string> = {
  stage: "Editar estágio da jornada",
  pain: "Editar ponto de dor",
  opportunity: "Editar oportunidade",
  emotion: "Editar sentimento",
};

const ESTIMATED_EDITOR_HEIGHT = 360;
const MIN_TEXTAREA_HEIGHT = 160;

export function JourneyCardEditDialog({
  selection,
  onClose,
  onSave,
}: JourneyCardEditDialogProps) {
  const [value, setValue] = useState("");
  const formRef = useRef<HTMLFormElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!selection) {
      setValue("");
      return;
    }

    switch (selection.type) {
      case "stage":
        setValue(selection.data.description ?? "");
        break;
      case "pain":
        setValue(selection.data ?? "");
        break;
      case "opportunity":
        setValue(selection.data.text ?? "");
        break;
      case "emotion":
        setValue(selection.data.quote ?? "");
        break;
    }
  }, [selection]);

  useEffect(() => {
    if (!selection) return;

    const handlePointerDown = (event: PointerEvent) => {
      const node = formRef.current;
      if (!node) return;
      if (!node.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selection, onClose]);

  useEffect(() => {
    if (!selection) return;

    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.focus({ preventScroll: true });
    const length = textarea.value.length;
    textarea.setSelectionRange(length, length);
  }, [selection]);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const viewportHeight =
      typeof window !== "undefined" ? window.innerHeight : 720;
    const maxHeight = Math.max(
      MIN_TEXTAREA_HEIGHT,
      Math.min(viewportHeight * 0.6, viewportHeight - 160),
    );

    textarea.style.height = "auto";
    const nextHeight = Math.max(
      MIN_TEXTAREA_HEIGHT,
      Math.min(textarea.scrollHeight, maxHeight),
    );
    textarea.style.height = `${nextHeight}px`;
  }, [value, selection]);

  const isSubmitDisabled = value.trim().length === 0;

  const editorStyle = useMemo<CSSProperties | undefined>(() => {
    if (!selection) return undefined;

    const { anchorRect } = selection;
    const viewportWidth =
      typeof window !== "undefined"
        ? window.innerWidth
        : anchorRect.left + anchorRect.width;
    const viewportHeight =
      typeof window !== "undefined"
        ? window.innerHeight
        : anchorRect.top + anchorRect.height;

    const maxWidth = Math.min(480, viewportWidth - 32);
    const width = Math.max(
      280,
      Math.min(maxWidth, anchorRect.width + 80),
    );

    const baseLeft = anchorRect.left + anchorRect.width / 2 - width / 2;
    const left = Math.max(16, Math.min(baseLeft, viewportWidth - width - 16));

    const baseTop = anchorRect.top + anchorRect.height + 8;
    let top = baseTop;
    if (baseTop + ESTIMATED_EDITOR_HEIGHT > viewportHeight - 16) {
      top = Math.max(16, anchorRect.top - ESTIMATED_EDITOR_HEIGHT - 8);
    }

    return {
      top,
      left,
      width,
      maxWidth,
      maxHeight: viewportHeight - 32,
    };
  }, [selection]);

  if (!selection || !editorStyle) {
    return null;
  }

  const placeholder = placeholderByType[selection.type];
  const ariaLabel = ariaLabelByType[selection.type];
  const dialogLabel = dialogLabelByType[selection.type];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitDisabled) return;

    const trimmed = value.trim();

    switch (selection.type) {
      case "stage":
        onSave({
          type: "stage",
          phaseIndex: selection.phaseIndex,
          cardIndex: selection.cardIndex,
          value: trimmed,
        });
        break;
      case "pain":
        onSave({
          type: "pain",
          phaseIndex: selection.phaseIndex,
          cardIndex: selection.cardIndex,
          itemIndex: selection.itemIndex,
          value: trimmed,
        });
        break;
      case "opportunity":
        onSave({
          type: "opportunity",
          phaseIndex: selection.phaseIndex,
          cardIndex: selection.cardIndex,
          itemIndex: selection.itemIndex,
          value: trimmed,
        });
        break;
      case "emotion":
        onSave({
          type: "emotion",
          phaseIndex: selection.phaseIndex,
          cardIndex: selection.cardIndex,
          value: trimmed,
        });
        break;
    }

    onClose();
  }

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
        aria-hidden="true"
      />
      <form
        ref={formRef}
        className={cn(
          "absolute z-10 flex max-w-full flex-col gap-3",
          "rounded-3xl border border-white/40 bg-white/90 p-4 shadow-2xl",
          "ring-1 ring-black/10 backdrop-blur-sm",
        )}
        style={editorStyle}
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-label={dialogLabel}
      >
        <div className="relative w-full">
          <textarea
            ref={textareaRef}
            className="chat-input w-full resize-none text-sm leading-relaxed text-neutral-900 sm:text-base"
            style={{
              minHeight: MIN_TEXTAREA_HEIGHT,
              paddingRight: "72px",
              paddingBottom: "72px",
            }}
            autoFocus
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={placeholder}
            aria-label={ariaLabel}
          />
          <div className="pointer-events-none absolute inset-0">
            <div className="pointer-events-auto absolute bottom-3 right-3">
              <ChatSendButton
                disabled={isSubmitDisabled}
                aria-label="Salvar conteúdo"
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
