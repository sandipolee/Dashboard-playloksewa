"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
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
  PlayCircle,
  Scale,
  Search,
  TrendingUp,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";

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

interface DefaultCategory {
  name: string;
  icon: LucideIcon;
  count: string;
  tint: string;
}

export default function PracticeHomePage() {
  const [dbSets, setDbSets] = useState<ModelSetItem[]>([]);
  const [dbCategories, setDbCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [mockTab, setMockTab] = useState<"level4" | "level5">("level4");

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

  const defaultCategories: DefaultCategory[] = [
    {
      name: "General Knowledge",
      icon: Globe,
      count: "2.4k Qs",
      tint: "bg-info-soft text-info-fg border-info/20",
    },
    {
      name: "IQ & Logical Reasoning",
      icon: Brain,
      count: "1.8k Qs",
      tint: "bg-brand-soft text-brand-fg border-brand/20",
    },
    {
      name: "Constitution & Law",
      icon: Scale,
      count: "1.2k Qs",
      tint: "bg-success-soft text-success-fg border-success/20",
    },
    {
      name: "Geography & Environment",
      icon: Mountain,
      count: "1.1k Qs",
      tint: "bg-success-soft text-success-fg border-success/20",
    },
    {
      name: "History & Culture",
      icon: Landmark,
      count: "950 Qs",
      tint: "bg-warning-soft text-warning-fg border-warning/20",
    },
    {
      name: "Economics & Planning",
      icon: TrendingUp,
      count: "890 Qs",
      tint: "bg-danger-soft text-danger-fg border-danger/20",
    },
    {
      name: "Public Administration",
      icon: BookOpen,
      count: "780 Qs",
      tint: "bg-brand-soft text-brand-fg border-brand/20",
    },
    {
      name: "Science & IT",
      icon: Cpu,
      count: "650 Qs",
      tint: "bg-info-soft text-info-fg border-info/20",
    },
  ];

  const allCategoryPills = useMemo(() => {
    const names = new Set(defaultCategories.map((c) => c.name));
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

  // Level 4 Sets
  const level4Sets = useMemo(() => {
    const fromDb = dbSets.filter(
      (s) =>
        s.category.toLowerCase().includes("4") ||
        s.category.toLowerCase().includes("kharidar") ||
        s.title.toLowerCase().includes("खरिदार") ||
        s.title.toLowerCase().includes("kharidar") ||
        s.title.toLowerCase().includes("level 4")
    );
    if (fromDb.length > 0) return fromDb;

    return [
      {
        id: "l4-01",
        setId: "SET-401",
        title: "खरिदार प्रथम पत्र नमुना सेट ०१ (Kharidar Full Model Test)",
        category: "Level 4 (खरिदार)",
        duration: 45,
        questionsCount: 50,
        positiveMark: 2.0,
        negativeMark: 0.4,
        status: "Published",
      },
      {
        id: "l4-02",
        setId: "SET-402",
        title: "खरिदार सामान्य ज्ञान तथा आधारभूत बौद्धिक परीक्षण सेट ०२",
        category: "Level 4 (खरिदार)",
        duration: 45,
        questionsCount: 50,
        positiveMark: 2.0,
        negativeMark: 0.4,
        status: "Published",
      },
      {
        id: "l4-03",
        setId: "SET-403",
        title: "खरिदार नयाँ पाठ्यक्रम विशेष ग्रान्ड मोडल टेस्ट - सेट ०३",
        category: "Level 4 (खरिदार)",
        duration: 45,
        questionsCount: 50,
        positiveMark: 2.0,
        negativeMark: 0.4,
        status: "Published",
      },
    ];
  }, [dbSets]);

  // Level 5 Sets
  const level5Sets = useMemo(() => {
    const fromDb = dbSets.filter(
      (s) =>
        s.category.toLowerCase().includes("5") ||
        s.category.toLowerCase().includes("subba") ||
        s.title.toLowerCase().includes("सुब्बा") ||
        s.title.toLowerCase().includes("subba") ||
        s.title.toLowerCase().includes("level 5")
    );
    if (fromDb.length > 0) return fromDb;

    return [
      {
        id: "l5-01",
        setId: "SET-501",
        title: "नायब सुब्बा प्रथम पत्र संयुक्त नमुना परीक्षा सेट ०१",
        category: "Level 5 (नायब सुब्बा)",
        duration: 45,
        questionsCount: 50,
        positiveMark: 2.0,
        negativeMark: 0.4,
        status: "Published",
      },
      {
        id: "l5-02",
        setId: "SET-502",
        title: "नायब सुब्बा सामान्य सचेतना तथा बौद्धिक परीक्षण सेट ०२",
        category: "Level 5 (नायब सुब्बा)",
        duration: 45,
        questionsCount: 50,
        positiveMark: 2.0,
        negativeMark: 0.4,
        status: "Published",
      },
      {
        id: "l5-03",
        setId: "SET-503",
        title: "नायब सुब्बा कम्प्रिहेन्सिभ मोडल एक्जाम - सेट ०३",
        category: "Level 5 (नायब सुब्बा)",
        duration: 45,
        questionsCount: 50,
        positiveMark: 2.0,
        negativeMark: 0.4,
        status: "Published",
      },
    ];
  }, [dbSets]);

  const totalAvailableSets = dbSets.length;
  const totalQuestionsInDb = dbSets.reduce(
    (sum, s) => sum + (s.questionsCount || 0),
    0
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-canvas">
      <PageHeader
        title="Practice & Mock Test Arena"
        subtitle="Loksewa PSC Interactive Drills & Examinations"
        actions={
          <Link
            href="/quiz?category=General%20Knowledge&mode=practice"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-all active:scale-[0.98]"
          >
            <Zap className="h-3.5 w-3.5" />
            Instant 10-Q Drill
          </Link>
        }
      />

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 max-w-7xl mx-auto w-full pb-20 space-y-10">
        {/* Hero Summary Banner */}
        <div className="relative overflow-hidden rounded-2xl bg-surface border border-border p-6 shadow-card">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-soft/60 via-transparent to-transparent pointer-events-none" />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <Badge variant="success" dot className="mb-3">
                Official Loksewa Syllabus Format
              </Badge>
              <h2 className="text-xl sm:text-2xl font-bold text-fg-primary font-headline tracking-tight">
                तयारी र नमुना परीक्षा केन्द्र (Examination Hub)
              </h2>
              <p className="text-sm text-fg-secondary mt-1.5 font-nepali leading-relaxed">
                विषयगत अभ्यास मार्फत कमजोर क्षेत्रमा सुधार गर्नुहोस् वा तह ४ र ५ का समयसीमा सहितका नमुना परीक्षा दिनुहोस्।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-subtle/80 px-4 py-2.5 rounded-xl border border-border text-center min-w-[96px]">
                <span className="text-[11px] font-medium text-fg-muted block">
                  Exam Sets
                </span>
                <span className="text-base font-bold text-fg-primary font-headline tabular-nums">
                  {totalAvailableSets || 6} Sets
                </span>
              </div>
              <div className="bg-subtle/80 px-4 py-2.5 rounded-xl border border-border text-center min-w-[96px]">
                <span className="text-[11px] font-medium text-fg-muted block">
                  Questions
                </span>
                <span className="text-base font-bold text-brand-fg font-headline tabular-nums">
                  {totalQuestionsInDb || "1,200+"}
                </span>
              </div>
              <div className="bg-subtle/80 px-4 py-2.5 rounded-xl border border-border text-center min-w-[106px]">
                <span className="text-[11px] font-medium text-fg-muted block">
                  Marking
                </span>
                <span className="text-base font-bold text-success-fg font-headline tabular-nums">
                  +2.0 / -0.4
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 1: Subject-wise Practice */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-info-soft border border-info/20 flex items-center justify-center text-info-fg shrink-0">
                <BookOpen className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-fg-primary font-headline">
                  Section 1: विषयगत अभ्यास (Subject-wise Practice)
                </h3>
                <p className="text-xs text-fg-muted">
                  Targeted practice categories from database (excluding Level 4 &amp; 5).
                </p>
              </div>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-fg-muted" />
              <input
                type="text"
                placeholder="Search topic or set..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-surface border border-border-strong rounded-lg pl-9 pr-3 py-2 text-xs text-fg-primary placeholder:text-fg-muted transition-all"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-1">
            {allCategoryPills.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                    isSelected
                      ? "bg-brand border-brand text-white shadow-sm"
                      : "bg-surface border-border text-fg-secondary hover:text-fg-primary hover:bg-subtle"
                  }`}
                >
                  {cat === "All" ? "All Categories (सबै)" : cat}
                </button>
              );
            })}
          </div>

          {loading ? (
            <div className="p-12 text-center bg-surface rounded-2xl border border-border shadow-card">
              <Loader2 className="h-7 w-7 text-brand animate-spin mx-auto mb-2" />
              <p className="text-xs text-fg-muted">
                Loading practice sets from database...
              </p>
            </div>
          ) : filteredPracticeSets.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPracticeSets.map((set) => (
                <div
                  key={set.id}
                  className="bg-surface border border-border hover:border-brand/40 rounded-xl p-5 flex flex-col justify-between transition-all group shadow-card hover:shadow-card-hover"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2 py-0.5 rounded-md bg-subtle border border-border font-mono text-xs font-semibold text-brand-fg">
                        {set.setId}
                      </span>
                      <Badge variant="brand">
                        {set.category || "Practice"}
                      </Badge>
                    </div>

                    <h4 className="text-sm font-bold text-fg-primary font-nepali leading-snug group-hover:text-brand-fg transition-colors mb-3">
                      {set.title}
                    </h4>

                    <div className="flex items-center gap-4 text-xs text-fg-muted mb-4">
                      <span className="flex items-center gap-1.5 tabular-nums">
                        <HelpCircle className="h-3.5 w-3.5 text-brand-fg" />
                        {set.questionsCount || 10} Questions
                      </span>
                      <span className="flex items-center gap-1.5 tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-brand-fg" />
                        {set.duration || 15} mins
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/quiz?setId=${encodeURIComponent(
                      set.id
                    )}&title=${encodeURIComponent(set.title)}&mode=practice`}
                    className="w-full py-2.5 bg-subtle hover:bg-brand border border-border hover:border-brand text-fg-primary hover:text-white rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Start Practice Quiz
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {defaultCategories
                .filter(
                  (cat) =>
                    selectedCategory === "All" ||
                    cat.name.toLowerCase() === selectedCategory.toLowerCase()
                )
                .map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <div
                      key={cat.name}
                      className="bg-surface border border-border hover:border-brand/40 rounded-xl p-5 flex flex-col justify-between transition-all group shadow-card hover:shadow-card-hover"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3.5">
                          <div
                            className={`h-10 w-10 rounded-xl border flex items-center justify-center ${cat.tint}`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <Badge variant="neutral">{cat.count}</Badge>
                        </div>

                        <h4 className="text-sm font-bold text-fg-primary font-headline group-hover:text-brand-fg transition-colors leading-snug mb-1">
                          {cat.name}
                        </h4>
                        <p className="text-xs text-fg-muted">
                          Standard 10-question timed drill
                        </p>
                      </div>

                      <div className="mt-4 pt-3.5 border-t border-border">
                        <Link
                          href={`/quiz?category=${encodeURIComponent(
                            cat.name
                          )}&mode=practice`}
                          className="w-full py-2 bg-subtle hover:bg-brand border border-border hover:border-brand text-fg-primary hover:text-white rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                        >
                          <Play className="h-3.5 w-3.5" />
                          Practice Topic
                        </Link>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </section>

        {/* SECTION 2: Timed Mock Tests */}
        <section className="space-y-4 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-brand-soft border border-brand/20 flex items-center justify-center text-brand-fg shrink-0">
                <ClipboardCheck className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-fg-primary font-headline">
                  Section 2: तहगत नमुना परीक्षा (Full Mock Test Sets)
                </h3>
                <p className="text-xs text-fg-muted">
                  Full 50-question mock exams with real exam rules and negative mark calculation.
                </p>
              </div>
            </div>

            {/* Level 4 vs Level 5 Switcher */}
            <div className="flex bg-subtle p-1 rounded-xl border border-border">
              <button
                type="button"
                onClick={() => setMockTab("level4")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  mockTab === "level4"
                    ? "bg-surface text-fg-primary shadow-card"
                    : "text-fg-muted hover:text-fg-primary"
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5" />
                Part A: तह ४ (खरिदार)
              </button>
              <button
                type="button"
                onClick={() => setMockTab("level5")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  mockTab === "level5"
                    ? "bg-surface text-fg-primary shadow-card"
                    : "text-fg-muted hover:text-fg-primary"
                }`}
              >
                <Award className="h-3.5 w-3.5" />
                Part B: तह ५ (नायब सुब्बा)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(mockTab === "level4" ? level4Sets : level5Sets).map((set) => (
              <div
                key={set.id}
                className="bg-surface border border-border hover:border-brand/50 rounded-xl p-5 flex flex-col justify-between transition-all group shadow-card hover:shadow-card-hover"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded-md font-mono text-xs font-semibold bg-brand-soft border border-brand/20 text-brand-fg">
                      {set.setId || "SET"}
                    </span>
                    <Badge variant="success">
                      +{set.positiveMark || 2.0} / -{set.negativeMark || 0.4} Mark
                    </Badge>
                  </div>

                  <h4 className="text-sm font-bold text-fg-primary font-nepali leading-snug group-hover:text-brand-fg transition-colors mb-4">
                    {set.title}
                  </h4>

                  <div className="grid grid-cols-2 gap-2.5 bg-subtle/70 p-3 rounded-lg border border-border mb-4">
                    <div>
                      <span className="text-[11px] font-medium text-fg-muted block">
                        Total Items
                      </span>
                      <span className="text-xs font-bold text-fg-primary tabular-nums">
                        {set.questionsCount || 50} Questions
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] font-medium text-fg-muted block">
                        Time Limit
                      </span>
                      <span className="text-xs font-bold text-fg-primary tabular-nums">
                        {set.duration || 45} Minutes
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href={`/quiz?setId=${encodeURIComponent(
                    set.id
                  )}&title=${encodeURIComponent(set.title)}&level=${
                    mockTab === "level4" ? "4" : "5"
                  }`}
                  className="w-full py-2.5 bg-brand hover:bg-brand-hover text-white rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98]"
                >
                  <PlayCircle className="h-4 w-4" />
                  Start {mockTab === "level4" ? "Level 4" : "Level 5"} Exam
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
