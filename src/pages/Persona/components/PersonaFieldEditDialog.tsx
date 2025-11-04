// src/pages/Persona/components/PersonaFieldEditDialog.tsx
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";

import { ChatSendButton } from "@/design-system/atoms/ChatSendButton";
import { cn } from "@/lib/utils";

export type PersonaFieldAnchorRect = {
  top: number;
  left: number;
  width: number;
  height: number;
};

export type PersonaFieldSelection = {
  path: (string | number)[];
  label: string;
  value: string;
  placeholder?: string;
  anchorRect: PersonaFieldAnchorRect;
  parse?: (input: string) => string | number | null;
};

export type PersonaFieldEditPayload = {
  path: (string | number)[];
  value: string | number;
};

type PersonaFieldEditDialogProps = {
  selection: PersonaFieldSelection | null;
  onClose: () => void;
  onSave: (payload: PersonaFieldEditPayload) => void;
};

const ESTIMATED_EDITOR_HEIGHT = 320;
const MIN_TEXTAREA_HEIGHT = 120;

export function PersonaFieldEditDialog({
  selection,
  onClose,
  onSave,
}: PersonaFieldEditDialogProps) {
  const [value, setValue] = useState("");
  const formRef = useRef<HTMLFormElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!selection) {
      setValue("");
      return;
    }
    setValue(selection.value ?? "");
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
      if (event.key === "Escape") onClose();
    };

    if (typeof document !== "undefined") {
      document.addEventListener("pointerdown", handlePointerDown);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      if (typeof document !== "undefined") {
        document.removeEventListener("pointerdown", handlePointerDown);
        document.removeEventListener("keydown", handleKeyDown);
      }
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
    const width = Math.max(260, Math.min(maxWidth, anchorRect.width + 80));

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

  const placeholder = selection.placeholder ?? "Atualize este campo...";
  const ariaLabel = selection.label;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitDisabled) return;

    // Revalidação simples para satisfazer o TS18047 e evitar race conditions entre renders
    const sel = selection;
    if (!sel) return;

    const trimmed = value.trim();
    const parsed = sel.parse ? sel.parse(trimmed) : trimmed;
    if (parsed === null) {
      onClose();
      return;
    }

    onSave({
      path: sel.path,
      value: parsed,
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
        aria-hidden="true"
      />
      <form
        ref={formRef}
        className={cn("absolute z-10 flex max-w-full flex-col")}
        style={editorStyle}
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-label={`Editar ${ariaLabel}`}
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
