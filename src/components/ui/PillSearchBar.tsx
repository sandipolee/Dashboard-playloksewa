"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";

interface PillSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

/** 48px borderless full-pill search input matching DESIGN.md section 5. */
export function PillSearchBar({
  value,
  onChange,
  placeholder = "Search...",
  className,
}: PillSearchBarProps) {
  return (
    <div className={cn("relative flex items-center w-full", className)}>
      <Search className="h-4 w-4 text-fg-muted absolute left-4 pointer-events-none shrink-0" />
      <input
        type="text"
        data-pill-search="true"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-12 rounded-full border-0 bg-search pl-11 pr-10 text-sm font-medium text-fg-primary placeholder:text-fg-muted focus:outline-none focus:ring-2 focus:ring-brand/25 transition-shadow"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-3.5 h-6 w-6 rounded-full bg-pill-inactive text-fg-secondary hover:text-fg-primary flex items-center justify-center transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
