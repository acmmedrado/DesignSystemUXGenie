// src/design-system/molecules/TextFieldSearch.tsx
import * as React from "react";
import { Input } from "@/design-system/atoms/input";
import IcoClose from "@/design-system/icons/IcoClose";
import IcoSearch from "@/design-system/icons/IcoSearch";

type Props = {
  value: string;
  onValueChange: (v: string) => void;
  placeholder?: string;
  className?: string;
  onEnter?: (v: string) => void;
  ariaLabel?: string;
  id?: string;
  name?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  maxLength?: number;
  clearOnEscape?: boolean;
  focusOnSlash?: boolean;
  onClear?: () => void;
};

const TextFieldSearch = React.forwardRef<HTMLInputElement, Props>(function TextFieldSearch(
  {
    value,
    onValueChange,
    placeholder = "Pesquisar",
    className = "",
    onEnter,
    ariaLabel = "Pesquisar",
    id,
    name,
    disabled = false,
    autoFocus = false,
    maxLength,
    clearOnEscape = true,
    focusOnSlash = true,
    onClear,
  },
  externalRef
) {
  const innerRef = React.useRef<HTMLInputElement>(null);
  const ref = (externalRef as React.MutableRefObject<HTMLInputElement | null>) ?? innerRef;

  React.useEffect(() => {
    if (!focusOnSlash) return;
    const handler = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing =
        t?.tagName === "INPUT" || t?.tagName === "TEXTAREA" || t?.isContentEditable;
      if (!typing && e.key === "/") {
        e.preventDefault();
        (ref.current ?? innerRef.current)?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [focusOnSlash]);

  const clear = () => {
    onValueChange("");
    (ref.current ?? innerRef.current)?.focus();
    onClear?.();
  };

  return (
    <div className={`relative ${className}`}>
      <Input
        ref={ref}
        id={id}
        name={name}
        type="text"            // ← evita o botão nativo de clear do WebKit
        inputMode="search"
        value={value}
        disabled={disabled}
        autoFocus={autoFocus}
        maxLength={maxLength}
        onChange={(e) => onValueChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && value && clearOnEscape) clear();
          if (e.key === "Enter") onEnter?.(value);
        }}
        placeholder={placeholder}
        aria-label={ariaLabel}
        autoComplete="off"
        spellCheck={false}
        className="w-full pr-10 appearance-none"
      />

      {value ? (
        <button
          type="button"
          aria-label="Limpar busca"
          onClick={clear}
          className="absolute inset-y-0 right-0 px-3 grid place-items-center"
        >
          <IcoClose size={18} aria-hidden />
        </button>
      ) : (
        <div
          aria-hidden
          className="absolute inset-y-0 right-0 px-3 grid place-items-center pointer-events-none opacity-70"
        >
          <IcoSearch size={18} />
        </div>
      )}
    </div>
  );
});

export default TextFieldSearch;
