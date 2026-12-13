"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  ClipboardCheck,
  Clock,
  Cpu,
  Globe,
  GraduationCap,
  HelpCircle,
  Landmark,
  Loader2,
  Mountain,
  Play,
  Scale,
  TrendingUp,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { PillSearchBar } from "@/components/ui/PillSearchBar";
import {
  DynamicGreetingBanner,
  TargetBullseyeIllustration,
} from "@/components/editorial/HomeGraphics";

interface ModelSetItem {
  id: string;
  setId: string;
  title: string;
  category: string;
  duration: number;
  questionsCount: number;
  positiveMark?: number;
  negativeMark?: number;
  status: string;
  premium?: boolean;
}

interface CurriculumSubject {
  name: string;
  icon: LucideIcon;
}

export default function PracticeHomePage() {
  const [dbSets, setDbSets] = useState<ModelSetItem[]>([]);
  const [dbCategories, setDbCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [mockTab, setMockTab] = useState<"all" | "level4" | "level5">("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [setsRes, catsRes] = await Promise.all([
          fetch("/api/model-sets"),
          fetch("/api/categories"),
        ]);

        const setsJson = await setsRes.json();
        const catsJson = await catsRes.json();

        if (setsRes.ok && Array.isArray(setsJson.data)) {
          setDbSets(setsJson.data);
        }
        if (catsRes.ok && Array.isArray(catsJson.data)) {
          const filtered = catsJson.data.filter(
            (c: string) =>
              !c.toLowerCase().includes("level 4") &&
              !c.toLowerCase().includes("level 5") &&
              !c.toLowerCase().includes("खरिदार") &&
              !c.toLowerCase().includes("सुब्बा")
          );
          setDbCategories(filtered);
        }
      } catch (err) {
        console.error("Failed to load practice data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const curriculumSubjects: CurriculumSubject[] = [
    { name: "General Knowledge", icon: Globe },
    { name: "IQ & Logical Reasoning", icon: Brain },
    { name: "Constitution & Law", icon: Scale },
    { name: "Geography & Environment", icon: Mountain },
    { name: "History & Culture", icon: Landmark },
    { name: "Economics & Planning", icon: TrendingUp },
    { name: "Public Administration", icon: BookOpen },
    { name: "Science & IT", icon: Cpu },
  ];

  const allCategoryPills = useMemo(() => {
    const names = new Set(curriculumSubjects.map((c) => c.name));
    dbCategories.forEach((cat) => names.add(cat));
    return ["All", ...Array.from(names)];
  }, [dbCategories]);

  // Filter Practice Sets (excluding Level 4 and 5)
  const filteredPracticeSets = useMemo(() => {
    return dbSets.filter((s) => {
      const isLevelSet =
        s.category.toLowerCase().includes("level 4") ||
        s.category.toLowerCase().includes("level 5") ||
        s.category.toLowerCase().includes("खरिदार") ||
        s.category.toLowerCase().includes("सुब्बा") ||
        s.title.toLowerCase().includes("खरिदार") ||
        s.title.toLowerCase().includes("सुब्बा");

      if (isLevelSet) return false;

      const matchesSearch =
        search === "" ||
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.category.toLowerCase().includes(search.toLowerCase()) ||
        s.setId.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        s.category.toLowerCase() === selectedCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [dbSets, search, selectedCategory]);

  // Live Level 4 Sets
  const level4Sets = useMemo(() => {
    return dbSets.filter(
      (s) =>
        s.category.toLowerCase().includes("4") ||
        s.category.toLowerCase().includes("kharidar") ||
        s.title.toLowerCase().includes("खरिदार") ||
        s.title.toLowerCase().includes("kharidar") ||
        s.title.toLowerCase().includes("level 4")
    );
  }, [dbSets]);

  // Live Level 5 Sets
  const level5Sets = useMemo(() => {
    return dbSets.filter(
      (s) =>
        s.category.toLowerCase().includes("5") ||
        s.category.toLowerCase().includes("subba") ||
        s.title.toLowerCase().includes("सुब्बा") ||
        s.title.toLowerCase().includes("subba") ||
        s.title.toLowerCase().includes("level 5")
    );
  }, [dbSets]);

  const displayedMockSets = useMemo(() => {
    const source =
      mockTab === "level4"
        ? level4Sets
        : mockTab === "level5"
        ? level5Sets
        : [...level4Sets, ...level5Sets];

    if (!search.trim()) return source;
    return source.filter(
      (s) =>
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.category.toLowerCase().includes(search.toLowerCase()) ||
        s.setId.toLowerCase().includes(search.toLowerCase())
    );
  }, [mockTab, level4Sets, level5Sets, search]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-canvas">
      <PageHeader
        title="Practice & Mock Exams"
        subtitle="Loksewa PSC Interactive Drills & Examinations"
        actions={
          <Link
            href="/quiz?category=General%20Knowledge&mode=practice"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold rounded-full transition-all active:scale-[0.98]"
          >
            <Zap className="h-3.5 w-3.5" />
            Daily 10-Q Drill
          </Link>
        }
      />

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 max-w-7xl mx-auto w-full pb-20 space-y-8">
        <DynamicGreetingBanner userName="Aspirant" />

        {/* Daily 10-Question Drill Hero Card (DESIGN.md §5 & §6.1) */}
        <section className="animate-settle rounded-[24px] bg-surface border border-border p-6 sm:p-7 shadow-card dark:shadow-none">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <Badge variant="brand">Daily Drill</Badge>
                <Badge variant="neutral">Level 4 &amp; Level 5</Badge>
              </div>
              <h2 className="text-[26px] sm:text-[30px] font-extrabold text-fg-primary tracking-[-0.025em] leading-[1.15]">
                Daily 10-Question Drill
              </h2>
              <p className="text-sm text-fg-secondary mt-2 font-nepali leading-relaxed max-w-xl">
                विषयगत अभ्यास मार्फत कमजोर क्षेत्रमा सुधार गर्नुहोस् वा तह ४ (खरिदार) र तह ५ (नायब सुब्बा) का समयसीमा सहितका नमुना परीक्षा दिनुहोस्।
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-5">
                <Link
                  href="/quiz?category=General%20Knowledge&mode=practice"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold transition-all active:scale-[0.98]"
                >
                  <Play className="h-3.5 w-3.5" />
                  Start Quick Drill
                </Link>
                {dbSets.length > 0 && (
                  <span className="text-xs font-mono font-medium text-fg-muted tabular-nums">
                    {dbSets.length} live sets in database
                  </span>
                )}
              </div>
            </div>

            <div className="shrink-0 self-center md:self-auto bg-subtle/60 rounded-[20px] p-4 border border-border">
              <TargetBullseyeIllustration className="w-24 h-24 sm:w-28 sm:h-28" />
            </div>
          </div>
        </section>

        {/* PillSearchBar (DESIGN.md §5) */}
        <div className="max-w-xl">
          <PillSearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search practice topics, model sets, or Set ID..."
          />
        </div>

        {/* SECTION 1: Practice by Subject */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-fg-primary tracking-tight">
                Practice by Subject (विषयगत अभ्यास)
              </h3>
              <p className="text-xs text-fg-muted mt-0.5">
                Targeted practice categories and live bundles from database.
              </p>
            </div>
          </div>

          {/* Borderless Soft-Gray Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {allCategoryPills.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full border-0 text-xs font-semibold whitespace-nowrap transition-colors ${
                    isSelected
                      ? "bg-brand text-on-brand"
                      : "bg-pill-inactive text-pill-inactive-fg hover:bg-muted"
                  }`}
                >
                  {cat === "All" ? "All" : cat}
                </button>
              );
            })}
          </div>

          {loading ? (
            <div className="p-12 text-center bg-surface rounded-[20px] border border-border shadow-card dark:shadow-none">
              <Loader2 className="h-7 w-7 text-brand-fg animate-spin mx-auto mb-2" />
              <p className="text-xs text-fg-muted">
                Loading practice sets from database...
              </p>
            </div>
          ) : filteredPracticeSets.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPracticeSets.map((set) => (
                <div
                  key={set.id}
                  className="bg-surface border border-border hover:border-border-strong rounded-[20px] p-5 flex flex-col justify-between transition-all group shadow-card dark:shadow-none hover:shadow-card-hover"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-full bg-pill-inactive font-mono text-xs font-bold text-pill-inactive-fg tabular-nums">
                        {set.setId}
                      </span>
                      <Badge variant="brand">
                        {set.category || "Practice"}
                      </Badge>
                    </div>

                    <h4 className="text-[15px] font-bold text-fg-primary font-nepali leading-snug mb-3">
                      {set.title}
                    </h4>

                    <div className="flex items-center gap-4 text-xs text-fg-muted font-mono tabular-nums mb-4">
                      <span className="flex items-center gap-1.5">
                        <HelpCircle className="h-3.5 w-3.5" />
                        {set.questionsCount} Qs
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {set.duration}m
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/quiz?setId=${encodeURIComponent(
                      set.id
                    )}&title=${encodeURIComponent(set.title)}&mode=practice`}
                    className="w-full py-2.5 bg-brand hover:bg-brand-hover text-on-brand rounded-full text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Practice Set
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {curriculumSubjects
                .filter((cat) => {
                  const matchesCat =
                    selectedCategory === "All" ||
                    cat.name.toLowerCase() === selectedCategory.toLowerCase();
                  const matchesQuery =
                    !search.trim() ||
                    cat.name.toLowerCase().includes(search.toLowerCase());
                  return matchesCat && matchesQuery;
                })
                .map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <Link
                      key={cat.name}
                      href={`/quiz?category=${encodeURIComponent(
                        cat.name
                      )}&mode=practice`}
                      className="bg-surface border border-border hover:border-border-strong rounded-[20px] p-5 flex flex-col justify-between transition-all group shadow-card dark:shadow-none hover:shadow-card-hover"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="h-10 w-10 rounded-xl bg-brand-soft text-brand-fg flex items-center justify-center">
                          <Icon className="h-5 w-5" />
                        </div>
                        <ArrowRight className="h-4 w-4 text-fg-muted group-hover:text-fg-primary group-hover:translate-x-0.5 transition-all" />
                      </div>

                      <div>
                        <h4 className="text-[15px] font-bold text-fg-primary tracking-tight leading-snug mb-1">
                          {cat.name}
                        </h4>
                        <p className="text-xs text-fg-muted">
                          10-question timed drill
                        </p>
                      </div>
                    </Link>
                  );
                })}
            </div>
          )}

          {/* Editorial Pill Banner (DESIGN.md §6.2) */}
          <div className="rounded-full bg-subtle border border-border px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-bold text-fg-primary tracking-tight">
              Practice Smart. Score Better.
            </p>
            <Link
              href="/quiz?category=General%20Knowledge&mode=practice"
              className="text-xs font-bold text-brand-fg hover:underline inline-flex items-center gap-1"
            >
              Quick Practice
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* SECTION 2: Mock Exams (DESIGN.md §6.3) */}
        <section className="space-y-4 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-fg-primary tracking-tight">
                Mock Exams (तहगत नमुना परीक्षा)
              </h3>
              <p className="text-xs text-fg-muted mt-0.5">
                Timed Loksewa mock papers with negative marking rules.
              </p>
            </div>

            {/* Borderless Level Pills */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => setMockTab("all")}
                className={`px-4 py-2 rounded-full border-0 text-xs font-semibold transition-colors ${
                  mockTab === "all"
                    ? "bg-brand text-on-brand"
                    : "bg-pill-inactive text-pill-inactive-fg hover:bg-muted"
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setMockTab("level4")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-0 text-xs font-semibold transition-colors ${
                  mockTab === "level4"
                    ? "bg-brand text-on-brand"
                    : "bg-pill-inactive text-pill-inactive-fg hover:bg-muted"
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5" />
                Level 4 (खरिदार)
              </button>
              <button
                type="button"
                onClick={() => setMockTab("level5")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-0 text-xs font-semibold transition-colors ${
                  mockTab === "level5"
                    ? "bg-brand text-on-brand"
                    : "bg-pill-inactive text-pill-inactive-fg hover:bg-muted"
                }`}
              >
                <Award className="h-3.5 w-3.5" />
                Level 5 (नायब सुब्बा)
              </button>
            </div>
          </div>

          {/* Bundled Level Summary Cards when on "All" */}
          {mockTab === "all" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  key: "level4" as const,
                  tag: "Level 4 · खरिदार",
                  title: "Kharidar Mock Exam Bundle",
                  sets: level4Sets,
                },
                {
                  key: "level5" as const,
                  tag: "Level 5 · नायब सुब्बा",
                  title: "Nayab Subba Mock Exam Bundle",
                  sets: level5Sets,
                },
              ].map((bundle) => {
                const qTotal = bundle.sets.reduce(
                  (sum, s) => sum + (s.questionsCount || 0),
                  0
                );
                const avgDuration =
                  bundle.sets.length > 0
                    ? Math.round(
                        bundle.sets.reduce(
                          (sum, s) => sum + (s.duration || 45),
                          0
                        ) / bundle.sets.length
                      )
                    : 45;

                return (
                  <button
                    key={bundle.key}
                    type="button"
                    onClick={() => setMockTab(bundle.key)}
                    className="text-left bg-surface border border-border hover:border-border-strong rounded-[20px] p-5 shadow-card dark:shadow-none hover:shadow-card-hover transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between w-full">
                      <Badge variant="brand">{bundle.tag}</Badge>
                      <span className="text-xs font-mono font-bold text-fg-muted tabular-nums">
                        {bundle.sets.length} papers
                      </span>
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-fg-primary tracking-tight">
                        {bundle.title}
                      </h4>
                      <p className="text-xs text-fg-muted font-mono tabular-nums mt-1">
                        {qTotal} total questions · ~{avgDuration} min / paper
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Individual Mock Sets */}
          {displayedMockSets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayedMockSets.map((set) => (
                <div
                  key={set.id}
                  className="bg-surface border border-border hover:border-border-strong rounded-[20px] p-5 flex flex-col justify-between transition-all shadow-card dark:shadow-none hover:shadow-card-hover"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                      <Badge variant="neutral">
                        <span className="font-mono">{set.setId || "SET"}</span>
                      </Badge>
                      <Badge variant={set.premium ? "warning" : "success"}>
                        {set.premium ? "PRO" : "FREE"}
                      </Badge>
                    </div>

                    <h4 className="text-[15px] font-bold text-fg-primary font-nepali leading-snug mb-3">
                      {set.title}
                    </h4>

                    <div className="grid grid-cols-2 gap-2.5 bg-subtle/70 p-3 rounded-xl border border-border mb-4">
                      <div>
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted block">
                          Questions
                        </span>
                        <span className="text-xs font-bold font-mono text-fg-primary tabular-nums">
                          {set.questionsCount || 0} Qs
                        </span>
                      </div>
                      <div>
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted block">
                          Duration
                        </span>
                        <span className="text-xs font-bold font-mono text-fg-primary tabular-nums">
                          {set.duration || 45} mins
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/quiz?setId=${encodeURIComponent(
                      set.id
                    )}&title=${encodeURIComponent(set.title)}`}
                    className="w-full py-2.5 bg-brand hover:bg-brand-hover text-on-brand rounded-full text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <ClipboardCheck className="h-4 w-4" />
                    Start Mock Exam
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            !loading && (
              <div className="bg-surface border border-border rounded-[20px] p-8 text-center shadow-card dark:shadow-none">
                <p className="text-sm font-semibold text-fg-primary">
                  No mock exam papers match this filter yet.
                </p>
                <p className="text-xs text-fg-muted mt-1 mb-4">
                  Publish a Level 4 or Level 5 set in Exam Sets or start a quick mock simulation below.
                </p>
                <Link
                  href={`/quiz?level=${mockTab === "level5" ? "5" : "4"}`}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-brand hover:bg-brand-hover text-on-brand rounded-full text-xs font-semibold transition-colors"
                >
                  <Play className="h-3.5 w-3.5" />
                  Launch Sample Mock Paper
                </Link>
              </div>
            )
          )}
        </section>
      </div>
    </div>
  );
}
