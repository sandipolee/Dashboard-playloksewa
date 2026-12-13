"use client";

import { useState } from "react";
import { Bell, HelpCircle } from "lucide-react";
import { ColorStyleToggle, ThemeToggle } from "./ui/ThemeToggle";
import { PillSearchBar } from "./ui/PillSearchBar";

export default function Header() {
  const [query, setQuery] = useState("");

  return (
    <header className="fixed top-0 left-[248px] right-0 h-16 bg-surface/95 backdrop-blur-md z-30 flex items-center justify-between px-6 border-b border-border">
      <div className="flex items-center gap-4 w-full max-w-sm">
        <PillSearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search..."
          className="h-10"
        />
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <ColorStyleToggle className="h-9 w-9 p-0" />
          <ThemeToggle className="h-9 w-9 p-0" />
          <button
            type="button"
            className="h-9 w-9 text-fg-secondary hover:text-fg-primary hover:bg-subtle rounded-full transition-colors relative flex items-center justify-center"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-notification-dot rounded-full ring-2 ring-surface" />
          </button>
          <button
            type="button"
            className="h-9 w-9 text-fg-secondary hover:text-fg-primary hover:bg-subtle rounded-full transition-colors flex items-center justify-center"
            aria-label="Help"
          >
            <HelpCircle className="h-4 w-4" />
          </button>
        </div>
        <div className="h-6 w-px bg-border" />
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-fg-primary">Admin User</p>
            <p className="text-[10.5px] uppercase tracking-[0.09em] font-bold text-brand-fg">
              Super Admin
            </p>
          </div>
          <div className="w-9 h-9 rounded-full bg-avatar text-white font-bold text-xs flex items-center justify-center">
            A
          </div>
        </div>
      </div>
    </header>
  );
}
