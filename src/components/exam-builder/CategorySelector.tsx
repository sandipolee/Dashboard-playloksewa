"use client";

import { useState, useRef, useEffect } from "react";
import { Check, ChevronDown, Folder, Plus, Search, Tag, X } from "lucide-react";

interface CategorySelectorProps {
  value: string;
  onChange: (category: string) => void;
  categories: string[];
  loading?: boolean;
}

export default function CategorySelector({
  value,
  onChange,
  categories,
  loading = false,
}: CategorySelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredCategories = categories.filter((cat) =>
    cat.toLowerCase().includes(search.toLowerCase().trim())
  );

  const isExactMatch = categories.some(
    (cat) => cat.toLowerCase() === search.toLowerCase().trim()
  );

  const handleSelect = (category: string) => {
    onChange(category);
    setSearch("");
    setIsOpen(false);
  };

  const handleCreateNew = () => {
    if (search.trim()) {
      onChange(search.trim());
      setSearch("");
      setIsOpen(false);
    }
  };

  return (
    <div className="flex flex-col gap-2" ref={containerRef}>
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-fg-secondary flex items-center gap-1.5">
          <Tag className="h-3.5 w-3.5 text-brand-fg" />
          Subject / Category <span className="text-danger">*</span>
        </label>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-xs font-medium text-fg-muted hover:text-danger-fg transition-colors flex items-center gap-1"
          >
            <X className="h-3 w-3" />
            Clear selection
          </button>
        )}
      </div>

      {/* Main Trigger Box */}
      <div className="relative">
        <div
          onClick={() => {
            setIsOpen(!isOpen);
            setTimeout(() => inputRef.current?.focus(), 100);
          }}
          className={`w-full bg-surface border rounded-xl px-3.5 py-2.5 flex items-center justify-between cursor-pointer transition-all ${
            isOpen
              ? "border-brand ring-2 ring-brand/20"
              : "border-border-strong hover:border-fg-muted"
          }`}
        >
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            {value ? (
              <div className="flex items-center gap-2 min-w-0">
                <span className="h-2 w-2 rounded-full bg-brand shrink-0" />
                <span className="text-sm font-semibold text-fg-primary truncate">
                  {value}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-brand-soft border border-brand/20 text-brand-fg shrink-0">
                  {categories.includes(value) ? "DB Category" : "Custom"}
                </span>
              </div>
            ) : (
              <span className="text-sm text-fg-muted flex items-center gap-2">
                <Search className="h-4 w-4 text-fg-muted" />
                {loading
                  ? "Loading categories from database..."
                  : "Select existing or type new category..."}
              </span>
            )}
          </div>

          <ChevronDown
            className={`h-4 w-4 text-fg-muted transition-transform duration-200 shrink-0 ml-2 ${
              isOpen ? "rotate-180 text-brand-fg" : ""
            }`}
          />
        </div>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-xl shadow-dropdown z-50 overflow-hidden">
            <div className="p-2.5 border-b border-border bg-subtle/60">
              <div className="relative flex items-center">
                <Search className="h-4 w-4 absolute left-3 text-fg-muted" />
                <input
                  ref={inputRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      if (filteredCategories.length > 0) {
                        handleSelect(filteredCategories[0]);
                      } else if (search.trim()) {
                        handleCreateNew();
                      }
                    }
                  }}
                  placeholder="Search existing or type custom category..."
                  className="w-full bg-surface border border-border-strong rounded-lg pl-9 pr-3 py-2 text-xs text-fg-primary placeholder:text-fg-muted transition-all"
                />
              </div>
            </div>

            <div className="max-h-56 overflow-y-auto custom-scrollbar p-2 flex flex-col gap-1">
              {search.trim() && !isExactMatch && (
                <button
                  type="button"
                  onClick={handleCreateNew}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg bg-brand-soft hover:bg-brand/15 border border-brand/25 text-left transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="h-7 w-7 rounded-md bg-brand text-white flex items-center justify-center shrink-0">
                      <Plus className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-fg-primary block">
                        Create &ldquo;{search.trim()}&rdquo;
                      </span>
                      <span className="text-[11px] text-brand-fg">
                        Use as new subject category
                      </span>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-brand-fg bg-surface px-2 py-0.5 rounded border border-brand/20">
                    Enter
                  </span>
                </button>
              )}

              {filteredCategories.length > 0 ? (
                <div>
                  <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                    Database Categories ({filteredCategories.length})
                  </div>
                  {filteredCategories.map((cat) => {
                    const isSelected = value === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleSelect(cat)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors ${
                          isSelected
                            ? "bg-brand text-white font-semibold"
                            : "hover:bg-subtle text-fg-primary"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Folder
                            className={`h-4 w-4 ${
                              isSelected ? "text-white" : "text-fg-muted"
                            }`}
                          />
                          <span className="text-xs">{cat}</span>
                        </div>
                        {isSelected && <Check className="h-4 w-4 text-white" />}
                      </button>
                    );
                  })}
                </div>
              ) : (
                !search.trim() && (
                  <div className="py-6 px-4 text-center">
                    <Tag className="h-5 w-5 text-fg-muted mx-auto mb-1" />
                    <p className="text-xs text-fg-secondary">
                      No categories in database yet.
                    </p>
                    <p className="text-[11px] text-fg-muted mt-0.5">
                      Type above to create your first category.
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </div>

      {categories.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] font-medium text-fg-muted mr-1">
            Quick select:
          </span>
          {categories.map((cat) => {
            const isSelected = value === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onChange(cat)}
                className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors border ${
                  isSelected
                    ? "bg-brand border-brand text-white font-semibold"
                    : "bg-subtle border-border text-fg-secondary hover:text-fg-primary hover:bg-muted/60"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
