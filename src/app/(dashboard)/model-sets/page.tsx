"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  FileEdit,
  FileSpreadsheet,
  FileX2,
  HelpCircle,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { PillSearchBar } from "@/components/ui/PillSearchBar";
import { useTheme } from "@/components/ThemeContext";
import { getReviewSemanticColors } from "@/lib/scoreColor";

interface ModelSetItem {
  id: string;
  setId: string;
  title: string;
  category: string;
  duration: number;
  questionsCount: number;
  positiveMark?: number;
  negativeMark?: number;
  premium: boolean;
  status: string;
  createdAt?: string;
}

interface QuestionDetail {
  id: string;
  order_index: number;
  text_np: string;
  text_en: string;
  difficulty: string;
  subject: string;
  options: { id: string; textEn: string; textNp: string }[];
  correct_option_id: string;
  note?: string;
}

export default function ModelSets() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const semantic = getReviewSemanticColors(isDark);

  const [sets, setSets] = useState<ModelSetItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<
    "All" | "Published" | "Draft"
  >("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const [viewingSet, setViewingSet] = useState<ModelSetItem | null>(null);
  const [viewQuestions, setViewQuestions] = useState<QuestionDetail[]>([]);
  const [loadingQuestions, setLoadingQuestions] = useState(false);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const fetchSets = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/model-sets");
      const json = await res.json();
      if (res.ok && Array.isArray(json.data)) {
        setSets(json.data);
      } else {
        setSets([]);
      }
    } catch (err) {
      console.error("Failed to fetch model sets:", err);
      setSets([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSets();
  }, []);

  const handleDelete = async (id: string, title: string) => {
    if (
      !confirm(
        `Delete "${title}"? This will permanently remove all linked questions.`
      )
    )
      return;
    try {
      const res = await fetch(`/api/model-sets/${id}`, { method: "DELETE" });
      if (res.ok) {
        setSets((prev) => prev.filter((s) => s.id !== id));
        showToast(`"${title}" deleted successfully`, "success");
      } else {
        showToast("Failed to delete model set", "error");
      }
    } catch {
      showToast("Network error while deleting", "error");
    }
  };

  const handleToggleStatus = async (set: ModelSetItem) => {
    const newStatus = set.status === "Published" ? "Draft" : "Published";
    try {
      const res = await fetch(`/api/model-sets/${set.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setSets((prev) =>
          prev.map((s) => (s.id === set.id ? { ...s, status: newStatus } : s))
        );
        showToast(`"${set.title}" status updated to ${newStatus}`, "success");
      } else {
        showToast("Failed to update status", "error");
      }
    } catch {
      showToast("Network error while updating", "error");
    }
  };

  const handleViewQuestions = async (set: ModelSetItem) => {
    setViewingSet(set);
    setLoadingQuestions(true);
    try {
      const res = await fetch(`/api/model-sets/${set.id}`);
      const json = await res.json();
      if (res.ok && json.data?.questions) {
        setViewQuestions(json.data.questions);
      } else {
        setViewQuestions([]);
      }
    } catch {
      setViewQuestions([]);
    } finally {
      setLoadingQuestions(false);
    }
  };

  const categoriesList = [
    "All",
    ...Array.from(new Set(sets.map((s) => s.category).filter(Boolean))),
  ];

  const filteredSets = sets.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase()) ||
      s.setId.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All"
        ? true
        : s.status.toLowerCase() === filterStatus.toLowerCase();

    const matchesCategory =
      selectedCategory === "All" ? true : s.category === selectedCategory;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const publishedCount = sets.filter((s) => s.status === "Published").length;
  const draftCount = sets.filter((s) => s.status === "Draft").length;
  const totalQuestions = sets.reduce((sum, s) => sum + s.questionsCount, 0);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-canvas">
      {toast && (
        <div
          className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full shadow-dropdown flex items-center gap-2 max-w-md text-xs font-semibold backdrop-blur-md ${
            toast.type === "success"
              ? "bg-success-soft text-success-fg"
              : "bg-danger-soft text-danger-fg"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      <PageHeader
        title="Exam Model Sets"
        breadcrumb={[
          { label: "Dashboard", href: "/" },
          { label: "Exam Model Sets" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={fetchSets}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-pill-inactive hover:bg-muted text-pill-inactive-fg text-xs font-semibold transition-colors disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${
                  loading ? "animate-spin text-brand-fg" : ""
                }`}
              />
              Refresh
            </button>
            <Link
              href="/model-sets/create"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold transition-all active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              Create Exam Set
            </Link>
          </>
        }
      />

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 max-w-7xl mx-auto w-full pb-16 space-y-6">
        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-settle">
          <StatCard
            label="Total Model Sets"
            value={sets.length}
            tone="brand"
            icon={<FileSpreadsheet className="h-5 w-5" />}
          />
          <StatCard
            label="Published Exams"
            value={publishedCount}
            tone="success"
            icon={<CheckCircle2 className="h-5 w-5" />}
          />
          <StatCard
            label="Drafts in Pipeline"
            value={draftCount}
            tone="warning"
            icon={<FileEdit className="h-5 w-5" />}
          />
          <StatCard
            label="Total Questions"
            value={totalQuestions}
            tone="info"
            icon={<HelpCircle className="h-5 w-5" />}
          />
        </div>

        {/* Search & Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1 min-w-[240px] max-w-md">
            <PillSearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search by title, subject category, or Set ID..."
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["All", "Published", "Draft"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setFilterStatus(s)}
                className={`px-4 py-2 rounded-full border-0 text-xs font-semibold transition-colors ${
                  filterStatus === s
                    ? "bg-brand text-on-brand"
                    : "bg-pill-inactive text-pill-inactive-fg hover:bg-muted"
                }`}
              >
                {s}
              </button>
            ))}

            {categoriesList.length > 2 && (
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-pill-inactive border-0 text-xs font-semibold text-pill-inactive-fg rounded-full pl-4 pr-9 py-2 appearance-none cursor-pointer focus:ring-2 focus:ring-brand/20"
                >
                  {categoriesList.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "All" ? "All Categories" : cat}
                    </option>
                  ))}
                </select>
                <ChevronDown className="h-4 w-4 text-fg-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="bg-surface border border-border rounded-[20px] overflow-hidden shadow-card dark:shadow-none">
          {loading ? (
            <div className="p-16 flex flex-col items-center justify-center">
              <Loader2 className="h-8 w-8 text-brand-fg animate-spin mb-3" />
              <p className="text-xs text-fg-muted font-medium">
                Loading examination bundles from database...
              </p>
            </div>
          ) : filteredSets.length === 0 ? (
            <div className="p-16 flex flex-col items-center justify-center text-center">
              <div className="h-12 w-12 rounded-2xl bg-subtle text-fg-primary flex items-center justify-center mb-3">
                <FileX2 className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-fg-primary mb-1">
                No Model Sets Found
              </h3>
              <p className="text-xs text-fg-muted max-w-sm mb-5">
                {search ||
                filterStatus !== "All" ||
                selectedCategory !== "All"
                  ? "No sets match your current filters. Try resetting your search."
                  : "No model sets have been created yet. Create your first exam bundle now."}
              </p>
              <Link
                href="/model-sets/create"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold rounded-full transition-colors"
              >
                <Plus className="h-4 w-4" />
                Create First Set
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full min-w-[680px] text-left">
                <thead>
                  <tr className="border-b border-border bg-subtle/60">
                    <th className="px-5 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                      Set ID
                    </th>
                    <th className="px-5 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                      Exam Title &amp; Category
                    </th>
                    <th className="px-5 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                      Questions
                    </th>
                    <th className="px-5 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                      Duration
                    </th>
                    <th className="px-5 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted">
                      Status
                    </th>
                    <th className="px-5 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredSets.map((set) => {
                    const isPublished = set.status === "Published";
                    return (
                      <tr
                        key={set.id}
                        className="hover:bg-subtle/40 transition-colors group"
                      >
                        <td className="px-5 py-4">
                          <span className="inline-flex px-2.5 py-1 rounded-full bg-pill-inactive text-xs font-mono font-bold text-pill-inactive-fg tabular-nums">
                            {set.setId}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <p className="text-sm font-bold text-fg-primary font-nepali">
                            {set.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <Badge variant="brand">
                              {set.category || "General"}
                            </Badge>
                            {set.premium && (
                              <Badge variant="warning">PRO</Badge>
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => handleViewQuestions(set)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pill-inactive hover:bg-brand hover:text-on-brand text-xs font-mono font-semibold text-pill-inactive-fg transition-colors tabular-nums"
                            title="Inspect Linked Questions"
                          >
                            <HelpCircle className="h-3.5 w-3.5" />
                            <span>{set.questionsCount} items</span>
                          </button>
                        </td>
                        <td className="px-5 py-4 text-sm font-mono text-fg-secondary font-medium tabular-nums">
                          {set.duration} mins
                        </td>
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(set)}
                            title="Click to toggle status"
                            className="cursor-pointer transition-transform active:scale-95"
                          >
                            <Badge
                              variant={isPublished ? "success" : "warning"}
                              dot
                            >
                              {set.status}
                            </Badge>
                          </button>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <div className="inline-flex items-center justify-end gap-1">
                            <Link
                              href={`/model-sets/create?id=${set.id}`}
                              className="p-2 rounded-full text-fg-muted hover:text-fg-primary hover:bg-subtle transition-colors"
                              title="Edit Set & Questions"
                              aria-label="Edit Set"
                            >
                              <Pencil className="h-4 w-4" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleDelete(set.id, set.title)}
                              className="p-2 rounded-full text-fg-muted hover:text-danger-fg hover:bg-danger-soft transition-colors"
                              title="Delete Model Set"
                              aria-label="Delete Set"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Printed Paper Questions Inspection Modal */}
      {viewingSet && (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-[24px] w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-subtle/60">
              <div className="min-w-0 pr-4">
                <h3 className="text-base font-bold text-fg-primary truncate">
                  {viewingSet.title}
                </h3>
                <p className="text-xs text-fg-muted font-mono mt-0.5 tabular-nums">
                  {viewingSet.setId} · {viewingSet.category} ·{" "}
                  {viewQuestions.length} Questions
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewingSet(null)}
                className="p-1.5 rounded-full text-fg-muted hover:text-fg-primary hover:bg-subtle transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-border">
              {loadingQuestions ? (
                <div className="py-12 flex flex-col items-center justify-center">
                  <Loader2 className="h-8 w-8 text-brand-fg animate-spin mb-2" />
                  <p className="text-xs text-fg-muted">Loading questions...</p>
                </div>
              ) : viewQuestions.length === 0 ? (
                <div className="py-12 text-center text-fg-muted">
                  <p className="text-sm">No questions linked to this set.</p>
                </div>
              ) : (
                viewQuestions.map((q, idx) => (
                  <div key={q.id || idx} className="p-6">
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <Badge variant="brand">
                        <span className="font-mono">
                          Q{(idx + 1).toString().padStart(2, "0")}
                        </span>
                      </Badge>
                      <Badge variant="neutral">{q.difficulty || "Easy"}</Badge>
                      <span className="text-xs text-fg-muted font-mono">
                        Answer:{" "}
                        <strong className="text-fg-primary">
                          {q.correct_option_id}
                        </strong>
                      </span>
                    </div>

                    <p className="text-[15px] font-bold text-fg-primary font-nepali leading-relaxed mb-1">
                      {q.text_np}
                    </p>
                    {q.text_en && (
                      <p className="text-xs text-fg-secondary italic mb-3">
                        {q.text_en}
                      </p>
                    )}

                    {/* Printed OMR Option Rows (no icons inside option rows) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                      {(q.options || []).map((opt) => {
                        const isCorrect = q.correct_option_id === opt.id;
                        return (
                          <div
                            key={opt.id}
                            style={
                              isCorrect
                                ? {
                                    backgroundColor: semantic.correctSoftFill,
                                    color: semantic.correctText,
                                  }
                                : undefined
                            }
                            className={`p-3 rounded-xl text-xs flex items-center gap-2.5 ${
                              isCorrect
                                ? "font-semibold"
                                : "bg-subtle/60 text-fg-secondary"
                            }`}
                          >
                            <span
                              style={
                                isCorrect
                                  ? {
                                      backgroundColor: semantic.correctSolid,
                                      color: "#FFFFFF",
                                    }
                                  : undefined
                              }
                              className={`h-6 w-6 rounded-full flex items-center justify-center font-mono text-[11px] font-bold shrink-0 ${
                                isCorrect
                                  ? ""
                                  : "bg-surface text-fg-primary border border-border"
                              }`}
                            >
                              {opt.id}
                            </span>
                            <span className="font-nepali text-sm">
                              {opt.textNp || opt.textEn}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {q.note && (
                      <div className="mt-3.5 px-4 py-3 bg-subtle rounded-xl">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted mb-1">
                          Explanation
                        </p>
                        <p className="text-xs text-fg-secondary font-nepali leading-relaxed">
                          {q.note}
                        </p>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="px-6 py-3.5 border-t border-border bg-subtle/60 flex justify-between items-center">
              <Link
                href={`/model-sets/create?id=${viewingSet.id}`}
                className="px-5 py-2 bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold rounded-full transition-colors"
              >
                Edit in Exam Builder
              </Link>
              <button
                type="button"
                onClick={() => setViewingSet(null)}
                className="px-4 py-2 text-xs font-semibold text-fg-secondary hover:text-fg-primary transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
