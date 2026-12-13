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
  const { theme, setTheme, colorStyle, setColorStyle } = useTheme();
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
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-success-soft text-success-fg shadow-dropdown flex items-center gap-2 max-w-md text-xs font-semibold backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <PageHeader
        title="Settings"
        breadcrumb={[
          { label: "Dashboard", href: "/" },
          { label: "Settings" },
        ]}
      />

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 max-w-5xl mx-auto w-full pb-16 space-y-6">
        {/* Section 1: Appearance & Theme Switchers (DESIGN.md §§1 & 6.4) */}
        <section className="bg-surface border border-border rounded-[20px] p-5 sm:p-6 shadow-card dark:shadow-none space-y-6">
          <div className="flex items-start gap-3">
            <div className="h-9 w-9 rounded-xl bg-brand-soft text-brand-fg flex items-center justify-center shrink-0">
              <Palette className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-fg-primary tracking-tight">
                Appearance (थिम छनौट)
              </h2>
              <p className="text-xs text-fg-muted mt-0.5">
                Choose your brightness mode and editorial color style.
              </p>
            </div>
          </div>

          {/* Inline Segmented Pill Switchers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Brightness Mode Pills */}
            <div className="p-4 rounded-2xl bg-subtle/60 border border-border space-y-3">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                Brightness Mode
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                {(
                  [
                    { id: "light", label: "Light", icon: Sun },
                    { id: "dark", label: "Dark", icon: Moon },
                    { id: "system", label: "System", icon: Monitor },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = theme === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTheme(item.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-0 text-xs font-semibold transition-colors ${
                        active
                          ? "bg-brand text-on-brand"
                          : "bg-pill-inactive text-pill-inactive-fg hover:bg-muted"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Style Pills */}
            <div className="p-4 rounded-2xl bg-subtle/60 border border-border space-y-3">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                Color Style
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => setColorStyle("minimal")}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border-0 text-xs font-semibold transition-colors ${
                    colorStyle === "minimal"
                      ? "bg-brand text-on-brand"
                      : "bg-pill-inactive text-pill-inactive-fg hover:bg-muted"
                  }`}
                >
                  <span className="h-3 w-3 rounded-full border border-current bg-gradient-to-tr from-black to-white shrink-0" />
                  Minimal
                </button>
                <button
                  type="button"
                  onClick={() => setColorStyle("colorful")}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border-0 text-xs font-semibold transition-colors ${
                    colorStyle === "colorful"
                      ? "bg-brand text-on-brand"
                      : "bg-pill-inactive text-pill-inactive-fg hover:bg-muted"
                  }`}
                >
                  <span
                    className="h-3 w-3 rounded-full shrink-0"
                    style={{ backgroundColor: "#0C96EC" }}
                  />
                  Colorful (Azure)
                </button>
              </div>
            </div>
          </div>

          {/* Visual Swatch Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => setColorStyle("minimal")}
              className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-4 ${
                colorStyle === "minimal"
                  ? "border-brand bg-brand-soft/40"
                  : "border-border bg-subtle/30 hover:border-border-strong"
              }`}
            >
              <div>
                <p className="text-sm font-bold text-fg-primary">
                  Minimal Editorial
                </p>
                <p className="text-xs text-fg-secondary mt-0.5">
                  Pure monochrome black &amp; white ink on crisp paper surfaces.
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <span className="h-5 w-5 rounded-full bg-black border border-border" />
                <span className="h-5 w-5 rounded-full bg-white border border-border" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => setColorStyle("colorful")}
              className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-4 ${
                colorStyle === "colorful"
                  ? "border-brand bg-brand-soft/40"
                  : "border-border bg-subtle/30 hover:border-border-strong"
              }`}
            >
              <div>
                <p className="text-sm font-bold text-fg-primary">
                  Colorful Azure
                </p>
                <p className="text-xs text-fg-secondary mt-0.5">
                  High-clarity Azure Blue (#0C96EC) interactive fills &amp; washes.
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <span
                  className="h-5 w-5 rounded-full"
                  style={{ backgroundColor: "#0C96EC" }}
                />
                <span
                  className="h-5 w-5 rounded-full border border-border"
                  style={{ backgroundColor: "#E8F6FE" }}
                />
              </div>
            </button>
          </div>
        </section>

        {/* Section 2: Mobile App Notice Banner */}
        <section className="bg-surface border border-border rounded-[20px] p-5 sm:p-6 shadow-card dark:shadow-none">
          <div className="flex items-start gap-3 mb-4">
            <div className="h-9 w-9 rounded-xl bg-brand-soft text-brand-fg flex items-center justify-center shrink-0">
              <Megaphone className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-fg-primary tracking-tight">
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
              className="w-full bg-surface border border-border-strong rounded-2xl p-3.5 text-sm text-fg-primary font-nepali leading-relaxed placeholder:text-fg-muted transition-all"
              placeholder="Enter announcement text in Nepali or English..."
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-xs text-fg-muted">
                Changes take effect instantly on app reload.
              </span>
              <button
                type="button"
                onClick={handleSaveNotice}
                className="px-5 py-2 bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold rounded-full transition-colors"
              >
                Save Announcement
              </button>
            </div>
          </div>
        </section>

        {/* Section 3: Maintenance & Database */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-surface border border-border rounded-[20px] p-5 shadow-card dark:shadow-none flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-xl bg-warning-soft text-warning-fg flex items-center justify-center">
                    <Wrench className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold text-fg-primary">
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

          <div className="bg-surface border border-border rounded-[20px] p-5 shadow-card dark:shadow-none flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="h-8 w-8 rounded-xl bg-success-soft text-success-fg flex items-center justify-center">
                  <Database className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold text-fg-primary">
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
        <section className="bg-surface border border-border rounded-[20px] p-5 sm:p-6 shadow-card dark:shadow-none">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-fg-primary">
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
                className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-subtle/60 border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-avatar text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {staff.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-fg-primary">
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
