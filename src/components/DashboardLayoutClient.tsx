"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { GraduationCap, Menu, X } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { SidebarProvider, useSidebar } from "@/components/SidebarContext";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

function MainContent({ children }: { children: ReactNode }) {
  const { isCollapsed, isMobileOpen, toggleMobileSidebar, closeMobileSidebar } =
    useSidebar();

  return (
    <div className="flex-1 flex flex-col min-h-screen w-full min-w-0">
      {/* Mobile Top App Bar (Visible on screens < md) */}
      <header className="md:hidden h-14 bg-surface/95 backdrop-blur-md border-b border-border flex items-center justify-between px-4 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleMobileSidebar}
            className="h-9 w-9 rounded-lg text-fg-secondary hover:text-fg-primary bg-subtle border border-border flex items-center justify-center transition-colors"
            title="Toggle Menu"
            aria-label="Toggle Menu"
          >
            {isMobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>

          <Link href="/" className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-brand text-white flex items-center justify-center shadow-sm">
              <GraduationCap className="h-4 w-4" />
            </div>
            <span className="text-sm font-bold text-fg-primary font-headline tracking-tight">
              Play Loksewa
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle className="h-8 w-8 p-0" />
          <Link
            href="/practice"
            className="px-3 py-1.5 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-semibold transition-colors"
          >
            Practice
          </Link>
        </div>
      </header>

      {/* Main Page Area */}
      <main
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out ${
          isCollapsed ? "md:ml-[72px]" : "md:ml-[248px]"
        }`}
      >
        {children}
      </main>

      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div
          onClick={closeMobileSidebar}
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-30 md:hidden transition-opacity"
        />
      )}
    </div>
  );
}

export default function DashboardLayoutClient({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-canvas text-fg-primary w-full overflow-x-hidden">
        <Sidebar />
        <MainContent>{children}</MainContent>
      </div>
    </SidebarProvider>
  );
}
