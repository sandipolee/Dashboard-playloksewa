"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookOpenCheck,
  CreditCard,
  FileSpreadsheet,
  Gamepad2,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Users,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useSidebar } from "./SidebarContext";
import { ThemeToggle } from "./ui/ThemeToggle";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isCollapsed, toggleSidebar, isMobileOpen, closeMobileSidebar } =
    useSidebar();
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      if (data.user?.email) {
        setUserEmail(data.user.email);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const sections = [
    {
      title: "Learn & Play",
      items: [
        {
          name: "Practice & Mock Tests",
          icon: Gamepad2,
          path: "/practice",
        },
      ],
    },
    {
      title: "Content",
      items: [
        { name: "Overview", icon: LayoutDashboard, path: "/" },
        { name: "Exam Sets", icon: FileSpreadsheet, path: "/model-sets" },
        { name: "Question Bank", icon: BookOpenCheck, path: "/questions" },
      ],
    },
    {
      title: "People & Billing",
      items: [
        { name: "Candidates", icon: Users, path: "/users" },
        { name: "Subscriptions", icon: CreditCard, path: "/revenue" },
      ],
    },
    {
      title: "System",
      items: [{ name: "Settings", icon: Settings, path: "/settings" }],
    },
  ];

  const userInitial = userEmail ? userEmail.charAt(0).toUpperCase() : "A";
  const userDisplayName = userEmail ? userEmail.split("@")[0] : "Admin";
  const showExpanded = !isCollapsed || isMobileOpen;

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-surface border-r border-border flex flex-col z-40 select-none transition-all duration-300 ease-in-out ${
        isMobileOpen
          ? "translate-x-0 w-[272px] shadow-2xl"
          : "-translate-x-full md:translate-x-0"
      } ${isCollapsed ? "md:w-[72px]" : "md:w-[248px]"}`}
    >
      {/* Brand Header */}
      <div
        className={`h-16 flex items-center border-b border-border shrink-0 ${
          showExpanded ? "justify-between px-4" : "justify-center px-2"
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-3 overflow-hidden"
          onClick={closeMobileSidebar}
        >
          <div className="h-9 w-9 rounded-xl bg-brand text-white flex items-center justify-center shadow-sm shrink-0">
            <GraduationCap className="h-5 w-5" />
          </div>
          {showExpanded && (
            <div className="min-w-0">
              <p className="text-sm font-bold text-fg-primary font-headline leading-tight tracking-tight truncate">
                Play Loksewa
              </p>
              <p className="text-[11px] text-fg-muted font-medium truncate">
                Admin &amp; Arena
              </p>
            </div>
          )}
        </Link>

        {showExpanded && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={closeMobileSidebar}
              className="md:hidden h-8 w-8 rounded-lg bg-subtle text-fg-secondary hover:text-fg-primary flex items-center justify-center border border-border transition-colors"
              title="Close Sidebar"
              aria-label="Close Sidebar"
            >
              <X className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={toggleSidebar}
              className="hidden md:flex h-8 w-8 rounded-lg bg-subtle hover:bg-muted/70 text-fg-secondary hover:text-fg-primary items-center justify-center transition-colors border border-border shrink-0"
              title="Collapse Sidebar"
              aria-label="Collapse Sidebar"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar py-4 px-3 flex flex-col gap-5">
        {!showExpanded && (
          <div className="hidden md:flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={toggleSidebar}
              className="h-9 w-9 rounded-lg bg-subtle hover:bg-muted/70 text-fg-secondary hover:text-fg-primary flex items-center justify-center transition-colors border border-border"
              title="Expand Sidebar"
              aria-label="Expand Sidebar"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
            <div className="h-px w-8 bg-border" />
          </div>
        )}
        {sections.map((section) => (
          <div key={section.title} className="flex flex-col gap-1">
            {showExpanded ? (
              <h3 className="px-3 text-[11px] font-semibold uppercase tracking-wider text-fg-muted mb-1">
                {section.title}
              </h3>
            ) : (
              <div className="h-px bg-border my-1.5 mx-2" />
            )}

            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.path === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.path);

              return (
                <Link
                  key={item.name}
                  href={item.path}
                  onClick={closeMobileSidebar}
                  className={`group relative flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] transition-all ${
                    isActive
                      ? "bg-brand-soft text-brand-fg font-semibold"
                      : "text-fg-secondary font-medium hover:text-fg-primary hover:bg-subtle"
                  } ${isCollapsed && !isMobileOpen ? "justify-center px-0" : ""}`}
                >
                  {isActive && showExpanded && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-brand rounded-r-full" />
                  )}

                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                      isActive
                        ? "text-brand-fg"
                        : "text-fg-muted group-hover:text-fg-primary"
                    }`}
                  />

                  {showExpanded && (
                    <span className="truncate">{item.name}</span>
                  )}

                  {isCollapsed && !isMobileOpen && (
                    <div className="hidden md:block absolute left-full ml-3 px-2.5 py-1.5 bg-surface text-fg-primary text-xs font-semibold rounded-lg shadow-dropdown border border-border opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap">
                      {item.name}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Account & Theme Footer */}
      <div className="p-3 border-t border-border bg-subtle/60 shrink-0">
        <div
          className={`flex items-center gap-2.5 ${
            isCollapsed && !isMobileOpen ? "flex-col justify-center" : "justify-between"
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-8 w-8 rounded-lg bg-brand text-white font-bold text-xs flex items-center justify-center shadow-sm shrink-0">
              {userInitial}
            </div>
            {showExpanded && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-fg-primary truncate leading-tight">
                  {userDisplayName}
                </p>
                <p className="text-[11px] text-fg-muted truncate">
                  {userEmail || "Active Session"}
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <ThemeToggle className="h-8 w-8 p-0" />

            {showExpanded && (
              <button
                type="button"
                onClick={handleSignOut}
                className="h-8 w-8 rounded-lg border border-border bg-surface text-fg-muted hover:text-danger-fg hover:bg-danger-soft hover:border-danger/20 flex items-center justify-center transition-colors shrink-0"
                title="Sign Out"
                aria-label="Sign Out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
