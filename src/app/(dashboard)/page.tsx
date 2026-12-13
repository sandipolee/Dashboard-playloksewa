"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BookOpenCheck,
  CheckCircle2,
  FileEdit,
  FileSpreadsheet,
  FolderKanban,
  Gamepad2,
  HelpCircle,
  Loader2,
  Pencil,
  Play,
  Plus,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { StatCard } from "@/components/ui/StatCard";
import { DynamicGreetingBanner } from "@/components/editorial/HomeGraphics";

interface ModelSetItem {
  id: string;
  setId: string;
  title: string;
  category: string;
  duration: number;
  questionsCount: number;
  status: string;
  createdAt?: string;
}

const ACTIVITY_SERIES: Record<"7D" | "30D" | "1Y", number[]> = {
  "7D": [62, 74, 68, 86, 79, 94, 88],
  "30D": [
    45, 60, 50, 75, 65, 85, 70, 90, 80, 95, 85, 90, 60, 70, 80, 65, 90, 100,
    75, 85, 95, 80, 95, 70, 65, 80, 90, 100, 85, 90,
  ],
  "1Y": [52, 58, 64, 70, 74, 82, 79, 86, 91, 94, 89, 97],
};

export default function Dashboard() {
  const [sets, setSets] = useState<ModelSetItem[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState<"7D" | "30D" | "1Y">("30D");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [setsRes, catsRes] = await Promise.all([
          fetch("/api/model-sets"),
          fetch("/api/categories"),
        ]);

        const setsJson = await setsRes.json();
        const catsJson = await catsRes.json();

        if (setsRes.ok && Array.isArray(setsJson.data)) {
          setSets(setsJson.data);
        }
        if (catsRes.ok && Array.isArray(catsJson.data)) {
          setCategories(catsJson.data);
        }
      } catch (err) {
        console.error("Failed to load dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const totalSets = sets.length;
  const publishedSets = sets.filter((s) => s.status === "Published").length;
  const draftSets = sets.filter((s) => s.status === "Draft").length;
  const totalQuestions = sets.reduce(
    (sum, s) => sum + (s.questionsCount || 0),
    0
  );

  const activityBars = ACTIVITY_SERIES[timeframe];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-canvas">
      <PageHeader
        title="Home"
        badge={
          <Badge variant="success" dot>
            Supabase Live
          </Badge>
        }
        actions={
          <>
            <button
              type="button"
              aria-label="Notifications"
              className="relative h-9 w-9 rounded-full bg-subtle hover:bg-muted/70 text-fg-primary flex items-center justify-center transition-colors"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-notification-dot ring-2 ring-surface" />
            </button>
            <Link
              href="/practice"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-pill-inactive hover:bg-muted text-pill-inactive-fg text-xs font-semibold transition-colors"
            >
              <Gamepad2 className="h-4 w-4" />
              Play Quiz
            </Link>
            <Link
              href="/model-sets/create"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold transition-all active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              New Exam Set
            </Link>
          </>
        }
      />

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 max-w-7xl mx-auto w-full pb-16 space-y-6">
        <DynamicGreetingBanner userName="Admin" />

        {/* Greeting Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-fg-primary tracking-[-0.025em]">
              Loksewa Management Console
            </h2>
            <p className="text-sm text-fg-secondary mt-0.5">
              Live database metrics, model examinations pipeline, and student activity summary.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/model-sets"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-pill-inactive hover:bg-muted text-pill-inactive-fg text-xs font-semibold transition-colors"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              Exam Sets ({totalSets})
            </Link>
            <Link
              href="/questions"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-pill-inactive hover:bg-muted text-pill-inactive-fg text-xs font-semibold transition-colors"
            >
              <BookOpenCheck className="h-3.5 w-3.5" />
              Question Bank
            </Link>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-settle">
          <StatCard
            label="Total Model Sets"
            value={loading ? "—" : totalSets}
            subtext={`${publishedSets} active in arena`}
            tone="brand"
            icon={<FileSpreadsheet className="h-5 w-5" />}
          />
          <StatCard
            label="Total Questions"
            value={loading ? "—" : totalQuestions}
            subtext="Across all exam bundles"
            tone="info"
            icon={<HelpCircle className="h-5 w-5" />}
          />
          <StatCard
            label="Subject Categories"
            value={loading ? "—" : Math.max(categories.length, 1)}
            subtext="Configured in database"
            tone="success"
            icon={<FolderKanban className="h-5 w-5" />}
          />
          <StatCard
            label="Drafts in Pipeline"
            value={loading ? "—" : draftSets}
            subtext="Pending publication"
            tone="warning"
            icon={<FileEdit className="h-5 w-5" />}
          />
        </div>

        {/* Database Model Sets Table */}
        <div className="bg-surface border border-border rounded-[20px] overflow-hidden shadow-card dark:shadow-none">
          <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-border">
            <div>
              <h3 className="text-base font-bold text-fg-primary tracking-tight">
                Database Model Sets &amp; Practice Bundles
              </h3>
              <p className="text-xs text-fg-muted mt-0.5">
                Real examination sets configured in the system.
              </p>
            </div>
            <Link
              href="/model-sets"
              className="inline-flex items-center gap-1 text-xs font-bold text-brand-fg hover:underline"
            >
              View full list
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="p-12 text-center">
              <Loader2 className="h-7 w-7 text-brand-fg animate-spin mx-auto mb-2.5" />
              <p className="text-xs text-fg-muted font-medium">
                Loading live data from Supabase...
              </p>
            </div>
          ) : sets.length === 0 ? (
            <div className="p-12 text-center">
              <div className="h-12 w-12 rounded-2xl bg-subtle text-fg-primary flex items-center justify-center mx-auto mb-3">
                <FileSpreadsheet className="h-6 w-6" />
              </div>
              <p className="text-sm font-bold text-fg-primary">
                No model sets found in database
              </p>
              <p className="text-xs text-fg-muted mt-1 mb-4">
                Create your first exam bundle to start publishing mock tests.
              </p>
              <Link
                href="/model-sets/create"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold rounded-full transition-colors"
              >
                <Plus className="h-4 w-4" />
                Create Exam Set
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full min-w-[640px] text-left">
                <thead>
                  <tr className="border-b border-border bg-subtle/60">
                    <th className="px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                      Set ID
                    </th>
                    <th className="px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                      Title &amp; Category
                    </th>
                    <th className="px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                      Questions
                    </th>
                    <th className="px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                      Duration
                    </th>
                    <th className="px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                      Status
                    </th>
                    <th className="px-5 py-3 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {sets.slice(0, 5).map((set) => (
                    <tr
                      key={set.id}
                      className="hover:bg-subtle/40 transition-colors"
                    >
                      <td className="px-5 py-3.5">
                        <span className="inline-flex px-2.5 py-1 rounded-full bg-pill-inactive font-mono text-xs font-bold text-pill-inactive-fg tabular-nums">
                          {set.setId}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="text-sm font-bold text-fg-primary font-nepali leading-snug">
                          {set.title}
                        </p>
                        <div className="mt-1">
                          <Badge variant="brand">
                            {set.category || "General"}
                          </Badge>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-sm font-medium font-mono text-fg-primary tabular-nums">
                        {set.questionsCount || 0} items
                      </td>
                      <td className="px-5 py-3.5 text-sm font-mono text-fg-secondary tabular-nums">
                        {set.duration || 45} mins
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge
                          variant={
                            set.status === "Published" ? "success" : "warning"
                          }
                          dot
                        >
                          {set.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          <Link
                            href={`/quiz?setId=${encodeURIComponent(
                              set.id
                            )}&title=${encodeURIComponent(set.title)}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold transition-colors"
                          >
                            <Play className="h-3 w-3" />
                            Play
                          </Link>
                          <Link
                            href={`/model-sets/create?id=${set.id}`}
                            className="p-2 rounded-full text-fg-muted hover:text-fg-primary hover:bg-subtle transition-colors"
                            title="Edit Set"
                            aria-label="Edit Set"
                          >
                            <Pencil className="h-4 w-4" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Activity & System Status Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Activity Chart */}
          <div className="lg:col-span-2 bg-surface border border-border rounded-[20px] p-5 shadow-card dark:shadow-none flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-base font-bold text-fg-primary tracking-tight">
                  Platform Activity
                </h3>
                <p className="text-xs text-fg-muted mt-0.5">
                  Daily student tests and practice volume.
                </p>
              </div>

              <div className="flex items-center gap-1">
                {(["7D", "30D", "1Y"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimeframe(t)}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${
                      timeframe === t
                        ? "bg-brand text-on-brand"
                        : "bg-pill-inactive text-pill-inactive-fg hover:bg-muted"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-44 flex items-end gap-1.5 pt-4 border-b border-border pb-1">
              {activityBars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 h-full flex items-end group/bar relative"
                >
                  <div
                    className="w-full bg-brand/20 hover:bg-brand rounded-t-md transition-colors cursor-pointer"
                    style={{ height: `${h}%` }}
                  />
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-surface border border-border shadow-dropdown text-[11px] font-mono font-bold text-fg-primary opacity-0 group-hover/bar:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 tabular-nums">
                    {h * 4} tests
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Node Status */}
          <div className="bg-surface border border-border rounded-[20px] p-5 shadow-card dark:shadow-none flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-fg-primary tracking-tight mb-3.5">
                System Node Status
              </h3>
              <div className="flex flex-col gap-2.5">
                {[
                  { name: "Supabase PostgreSQL", state: "Operational" },
                  { name: "Next.js API Engine", state: "Fast (Turbopack)" },
                  { name: "Auth & Security", state: "RLS Active" },
                ].map((node) => (
                  <div
                    key={node.name}
                    className="flex items-center justify-between p-3 rounded-xl bg-subtle/70 border border-border"
                  >
                    <span className="text-xs font-medium text-fg-secondary">
                      {node.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-success-fg">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {node.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/practice"
              className="mt-5 w-full py-2.5 bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold rounded-full transition-colors text-center inline-flex items-center justify-center gap-1.5"
            >
              <Gamepad2 className="h-4 w-4" />
              Open Practice Arena
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
