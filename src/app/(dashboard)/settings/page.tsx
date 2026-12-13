"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Database,
  Megaphone,
  Monitor,
  Moon,
  Palette,
  Sun,
  Wrench,
} from "lucide-react";
import { useTheme } from "@/components/ThemeContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";

export default function GlobalSettings() {
  const { theme, setTheme } = useTheme();
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [noticeText, setNoticeText] = useState(
    "लोकसेवा आयोगको खरिदार तथा नायब सुब्बाको नयाँ पाठ्यक्रम अनुसारका सम्पूर्ण मोडल सेटहरू उपलब्ध छन्।"
  );
  const [toast, setToast] = useState<string | null>(null);

  const handleSaveNotice = () => {
    setToast("Global announcement notice updated successfully!");
    setTimeout(() => setToast(null), 3500);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-canvas">
      {/* Toast Alert */}
      {toast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl border border-success/30 bg-success-soft text-success-fg shadow-dropdown flex items-center gap-2 max-w-md text-xs font-semibold backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <PageHeader
        title="System & App Configuration"
        breadcrumb={[
          { label: "Dashboard", href: "/" },
          { label: "Settings" },
        ]}
      />

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 max-w-5xl mx-auto w-full pb-16 space-y-6">
        {/* Section 1: Appearance & Theme Switcher */}
        <section className="bg-surface border border-border rounded-xl p-5 sm:p-6 shadow-card">
          <div className="flex items-start gap-3 mb-5">
            <div className="h-9 w-9 rounded-lg bg-brand-soft text-brand-fg flex items-center justify-center shrink-0">
              <Palette className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-fg-primary font-headline">
                Appearance &amp; Theme (थिम छनौट)
              </h2>
              <p className="text-xs text-fg-muted mt-0.5">
                Customize the console interface between Light, Dark, or System mode.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {/* Light Mode Card */}
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
                theme === "light"
                  ? "bg-brand-soft/60 border-brand ring-2 ring-brand/20 shadow-card"
                  : "bg-subtle/50 border-border hover:border-border-strong"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <Sun className="h-4 w-4 text-warning" />
                    <span className="text-sm font-bold text-fg-primary">
                      Light Theme
                    </span>
                  </div>
                  {theme === "light" && (
                    <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                  )}
                </div>
                <p className="text-xs text-fg-secondary mb-3 leading-relaxed">
                  Clean crisp SaaS daylight surface with high readability.
                </p>
              </div>
              <div className="h-6 rounded-md bg-white border border-slate-200 flex items-center px-2 gap-1.5">
                <span className="h-2 w-2 rounded-full bg-indigo-600" />
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                <span className="h-1.5 w-10 rounded bg-slate-200 ml-auto" />
              </div>
            </button>

            {/* Dark Mode Card */}
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
                theme === "dark"
                  ? "bg-brand-soft/60 border-brand ring-2 ring-brand/20 shadow-card"
                  : "bg-subtle/50 border-border hover:border-border-strong"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <Moon className="h-4 w-4 text-brand-fg" />
                    <span className="text-sm font-bold text-fg-primary">
                      Dark Theme
                    </span>
                  </div>
                  {theme === "dark" && (
                    <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                  )}
                </div>
                <p className="text-xs text-fg-secondary mb-3 leading-relaxed">
                  Deep obsidian workspace crafted for low-light focus.
                </p>
              </div>
              <div className="h-6 rounded-md bg-[#0B0D13] border border-slate-700 flex items-center px-2 gap-1.5">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="h-1.5 w-10 rounded bg-slate-700 ml-auto" />
              </div>
            </button>

            {/* System Sync Card */}
            <button
              type="button"
              onClick={() => setTheme("system")}
              className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
                theme === "system"
                  ? "bg-brand-soft/60 border-brand ring-2 ring-brand/20 shadow-card"
                  : "bg-subtle/50 border-border hover:border-border-strong"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <Monitor className="h-4 w-4 text-info" />
                    <span className="text-sm font-bold text-fg-primary">
                      System Auto
                    </span>
                  </div>
                  {theme === "system" && (
                    <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                  )}
                </div>
                <p className="text-xs text-fg-secondary mb-3 leading-relaxed">
                  Automatically matches your OS daylight or night setting.
                </p>
              </div>
              <div className="h-6 rounded-md bg-gradient-to-r from-white to-[#0B0D13] border border-border flex items-center px-2 gap-1.5">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
              </div>
            </button>
          </div>
        </section>

        {/* Section 2: Mobile App Notice Banner */}
        <section className="bg-surface border border-border rounded-xl p-5 sm:p-6 shadow-card">
          <div className="flex items-start gap-3 mb-4">
            <div className="h-9 w-9 rounded-lg bg-brand-soft text-brand-fg flex items-center justify-center shrink-0">
              <Megaphone className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-fg-primary font-headline">
                Global Mobile App Notice Banner
              </h2>
              <p className="text-xs text-fg-muted mt-0.5">
                Displayed at the top of the mobile app home screen for all students.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <textarea
              rows={3}
              value={noticeText}
              onChange={(e) => setNoticeText(e.target.value)}
              className="w-full bg-surface border border-border-strong rounded-xl p-3.5 text-sm text-fg-primary font-nepali leading-relaxed placeholder:text-fg-muted transition-all"
              placeholder="Enter announcement text in Nepali or English..."
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-xs text-fg-muted">
                Changes take effect instantly on app reload.
              </span>
              <button
                type="button"
                onClick={handleSaveNotice}
                className="px-4 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-colors"
              >
                Save Announcement
              </button>
            </div>
          </div>
        </section>

        {/* Section 3: Maintenance & Database */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-surface border border-border rounded-xl p-5 shadow-card flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-lg bg-warning-soft text-warning-fg flex items-center justify-center">
                    <Wrench className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold text-fg-primary font-headline">
                    Maintenance Mode
                  </h3>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={maintenanceMode}
                  aria-label="Toggle Maintenance Mode"
                  onClick={() => setMaintenanceMode(!maintenanceMode)}
                  className={`w-11 h-6 rounded-full relative transition-colors ${
                    maintenanceMode ? "bg-danger" : "bg-muted"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 bg-white rounded-full shadow-sm transition-transform ${
                      maintenanceMode ? "translate-x-5 left-0.5" : "left-0.5"
                    }`}
                  />
                </button>
              </div>
              <p className="text-xs text-fg-secondary leading-relaxed">
                When enabled, student test submission is temporarily paused for backend updates while admin operations continue.
              </p>
            </div>

            <div className="mt-4 pt-3.5 border-t border-border flex items-center justify-between">
              <span className="text-xs font-medium text-fg-muted">
                Current State
              </span>
              <Badge variant={maintenanceMode ? "danger" : "success"} dot>
                {maintenanceMode ? "Maintenance Active" : "Operational (Online)"}
              </Badge>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-xl p-5 shadow-card flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="h-8 w-8 rounded-lg bg-success-soft text-success-fg flex items-center justify-center">
                  <Database className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-fg-primary font-headline">
                  Supabase PostgreSQL Connection
                </h3>
              </div>
              <p className="text-xs text-fg-secondary leading-relaxed">
                Database synchronization is actively managed via Supabase with row-level security enabled.
              </p>
            </div>

            <div className="mt-4 pt-3.5 border-t border-border flex items-center justify-between">
              <span className="text-xs font-medium text-fg-muted">
                Database Status
              </span>
              <Badge variant="success" dot>
                Connected &amp; Ready
              </Badge>
            </div>
          </div>
        </div>

        {/* Section 4: Editorial Team & Roles */}
        <section className="bg-surface border border-border rounded-xl p-5 sm:p-6 shadow-card">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-fg-primary font-headline">
              Editorial Team &amp; Role Permissions
            </h3>
            <p className="text-xs text-fg-muted mt-0.5">
              Users authorized to create questions and publish model sets.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {[
              {
                name: "Admin Lead",
                email: "admin@playloksewa.com",
                role: "Super Admin",
                access: "Full Control",
              },
              {
                name: "Kharidar Exam Curator",
                email: "editor.curator@playloksewa.com",
                role: "Content Editor",
                access: "Create / Edit Sets",
              },
              {
                name: "Question Reviewer",
                email: "reviewer.gk@playloksewa.com",
                role: "Content Reviewer",
                access: "Question Bank Only",
              },
            ].map((staff) => (
              <div
                key={staff.email}
                className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-subtle/60 border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-brand-soft border border-brand/20 text-brand-fg font-bold text-xs flex items-center justify-center shrink-0">
                    {staff.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-fg-primary">
                      {staff.name}
                    </p>
                    <p className="text-xs text-fg-muted">{staff.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="brand">{staff.role}</Badge>
                  <span className="text-xs text-fg-secondary hidden sm:block">
                    {staff.access}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
