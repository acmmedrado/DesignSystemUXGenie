// src/design-system/atoms/pagination.tsx
import * as React from "react";
import { cn } from "@/lib/utils";

type Size = "sm" | "md";

type Props = {
  currentPage: number;                 // 1-based
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  maxButtons?: number;                 // quantos números visíveis (padrão 5)
  className?: string;
  size?: Size;                         // "sm" | "md"
};

function buildPageRange(totalPages: number, current: number, maxButtons: number) {
  const pages: (number | "ellipsis")[] = [];
  const win = Math.max(3, maxButtons);

  let start = Math.max(1, current - Math.floor((win - 1) / 2));
  let end = start + win - 1;
  if (end > totalPages) {
    end = totalPages;
    start = Math.max(1, end - win + 1);
  }

  if (start > 1) {
    pages.push(1);
    if (start > 2) pages.push("ellipsis");
  }

  for (let i = start; i <= end; i++) pages.push(i);

  if (end < totalPages) {
    if (end < totalPages - 1) pages.push("ellipsis");
    pages.push(totalPages);
  }

  return pages;
}

const sizeCls: Record<Size, string> = {
  sm: "h-8 px-3 rounded-lg text-[15px]",
  md: "h-10 px-4 rounded-[10px] text-[16px]",
};

function numBtnCls(active: boolean, size: Size) {
  return cn(
    "inline-flex items-center justify-center transition-colors border",
    sizeCls[size],
    "bg-white text-[var(--ink-900,#1c1c1c)] border-[var(--platinum,#E7E7E7)]",
    "hover:bg-[var(--grey-50,#F9F9F9)]",
    active &&
      "bg-[var(--pagination-active-bg,var(--teal-500,#10C6D1))] text-[var(--pagination-active-fg,#fff)] border-transparent hover:brightness-95"
  );
}

function navBtnCls(disabled: boolean, size: Size) {
  return cn(
    "inline-flex items-center justify-center transition-colors border",
    sizeCls[size],
    "bg-white text-[var(--ink-900,#1c1c1c)] border-[var(--platinum,#E7E7E7)]",
    disabled
      ? "opacity-50 cursor-not-allowed"
      : "hover:bg-[var(--grey-50,#F9F9F9)]"
  );
}

export function Pagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  maxButtons = 5,
  className,
  size = "md",
}: Props) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const pages = buildPageRange(totalPages, currentPage, maxButtons);

  const go = (p: number) => {
    if (p < 1 || p > totalPages || p === currentPage) return;
    onPageChange(p);
  };

  return (
    <nav
      aria-label="Paginação"
      className={cn("flex items-center gap-2 sm:gap-3", className)}
    >
      <button
        type="button"
        className={navBtnCls(currentPage <= 1, size)}
        onClick={() => go(currentPage - 1)}
        disabled={currentPage <= 1}
      >
        <span className="mr-1">‹</span> Back
      </button>

      {pages.map((p, i) =>
        p === "ellipsis" ? (
          <span
            key={`e-${i}`}
            className={cn(
              "inline-flex items-center justify-center text-[var(--ink-700,#435565)]",
              size === "md" ? "h-10 px-2" : "h-8 px-2"
            )}
          >
            …
          </span>
        ) : (
          <button
            type="button"
            key={p}
            className={numBtnCls(p === currentPage, size)}
            onClick={() => go(p)}
            aria-current={p === currentPage ? "page" : undefined}
          >
            {p}
          </button>
        )
      )}

      <button
        type="button"
        className={navBtnCls(currentPage >= totalPages, size)}
        onClick={() => go(currentPage + 1)}
        disabled={currentPage >= totalPages}
      >
        Next <span className="ml-1">›</span>
      </button>
    </nav>
  );
}
