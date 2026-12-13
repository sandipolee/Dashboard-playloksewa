"use client";

import { Bell, HelpCircle, Search } from "lucide-react";
import { ThemeToggle } from "./ui/ThemeToggle";

export default function Header() {
  return (
    <header className="fixed top-0 left-[248px] right-0 h-16 bg-surface/90 backdrop-blur-md z-30 flex items-center justify-between px-6 border-b border-border">
      <div className="flex items-center gap-4 w-1/3">
        <div className="relative w-full max-w-sm">
          <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-fg-muted" />
          <input
            className="w-full bg-subtle border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-fg-primary placeholder:text-fg-muted transition-all"
            placeholder="Search..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <ThemeToggle className="h-9 w-9 p-0" />
          <button
            type="button"
            className="p-2 text-fg-secondary hover:text-fg-primary hover:bg-subtle rounded-lg transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full ring-2 ring-surface" />
          </button>
          <button
            type="button"
            className="p-2 text-fg-secondary hover:text-fg-primary hover:bg-subtle rounded-lg transition-colors"
            aria-label="Help"
          >
            <HelpCircle className="h-4 w-4" />
          </button>
        </div>
        <div className="h-6 w-px bg-border" />
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-fg-primary">Admin User</p>
            <p className="text-[11px] uppercase tracking-wider font-semibold text-brand-fg">
              Super Admin
            </p>
          </div>
          <div className="w-9 h-9 rounded-full bg-brand-soft border border-brand/20 text-brand-fg font-bold text-xs flex items-center justify-center">
            A
          </div>
        </div>
      </div>
    </header>
  );
}
