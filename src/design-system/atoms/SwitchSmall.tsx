import * as React from "react";

interface SwitchSmallProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

export function SwitchSmall({
  checked = false,
  onCheckedChange,
  disabled = false,
  className = "",
}: SwitchSmallProps) {
  return (
    <button
      type="button"
      onClick={() => !disabled && onCheckedChange?.(!checked)}
      disabled={disabled}
      aria-pressed={checked}
      className={`relative inline-flex h-[20px] w-[36px] flex-shrink-0 cursor-pointer items-center rounded-full border border-[#D9D9D9] transition-all
        ${checked ? "bg-[var(--tiffany-blue)]" : "bg-[#E5E5E5]"}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}`}
    >
      <span
        className={`inline-block h-[16px] w-[16px] transform rounded-full bg-white shadow-sm transition-transform duration-200 ease-in-out
          ${checked ? "translate-x-[16px]" : "translate-x-[2px]"}`}
      />
    </button>
  );
}
