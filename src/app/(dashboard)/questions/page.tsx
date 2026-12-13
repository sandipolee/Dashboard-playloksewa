"use client";

import { useState } from "react";
import Link from "next/link";
import { Pencil, PlusCircle, Search, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";

interface QuestionRow {
  id: string;
  stemNp: string;
  stemEn: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  status: "Verified" | "Draft" | "Needs Review";
  correctOption: string;
}

export default function QuestionsPage() {
  const [search, setSearch] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");

  const sampleQuestions: QuestionRow[] = [
    {
      id: "Q-8842",
      stemNp: "विश्वको सर्वोच्च शिखर सगरमाथा कुन हिमश्रृंखलामा पर्दछ?",
      stemEn:
        "In which mountain range is Mount Everest, the world's highest peak, located?",
      category: "Geography",
      difficulty: "Easy",
      status: "Verified",
      correctOption: "Mahalangur (A)",
    },
    {
      id: "Q-8843",
      stemNp: "नेपालको पहिलो लिखित संविधान कुन सालमा जारी भएको थियो?",
      stemEn:
        "In which year was the first written constitution of Nepal promulgated?",
      category: "Constitution & Law",
      difficulty: "Medium",
      status: "Draft",
      correctOption: "2004 BS (B)",
    },
    {
      id: "Q-8844",
      stemNp:
        "नेपालको १५औं योजनाको दीर्घकालीन लक्ष्य वि.सं. २१०० सम्ममा प्रतिव्यक्ति आय कति पुर्‍याउने हो?",
      stemEn:
        "What is the long-term target per capita income by 2100 BS according to Nepal's 15th Plan?",
      category: "Economics",
      difficulty: "Hard",
      status: "Verified",
      correctOption: "USD 12,100 (C)",
    },
    {
      id: "Q-8845",
      stemNp: "एसियाको प्रकाश (Light of Asia) भनेर कसलाई चिनिन्छ?",
      stemEn: 'Who is widely known as the "Light of Asia"?',
      category: "Culture & History",
      difficulty: "Easy",
      status: "Needs Review",
      correctOption: "Gautam Buddha (A)",
    },
    {
      id: "Q-8846",
      stemNp: "नेपालमा सर्वप्रथम कागजी नोटको निष्काशन कहिले भएको थियो?",
      stemEn: "When were paper banknotes first issued in Nepal?",
      category: "Banking & Finance",
      difficulty: "Medium",
      status: "Verified",
      correctOption: "2002 Ashoj 1 (A)",
    },
  ];

  const filteredQuestions = sampleQuestions.filter((q) => {
    const matchesSearch =
      q.id.toLowerCase().includes(search.toLowerCase()) ||
      q.stemNp.toLowerCase().includes(search.toLowerCase()) ||
      q.stemEn.toLowerCase().includes(search.toLowerCase()) ||
      q.category.toLowerCase().includes(search.toLowerCase());

    const matchesDiff =
      selectedDifficulty === "All" ? true : q.difficulty === selectedDifficulty;

    return matchesSearch && matchesDiff;
  });

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-canvas">
      <PageHeader
        title="Question Bank Repository"
        breadcrumb={[
          { label: "Dashboard", href: "/" },
          { label: "Question Bank" },
        ]}
        actions={
          <Link
            href="/model-sets/create"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-all active:scale-[0.98]"
          >
            <PlusCircle className="h-4 w-4" />
            Add to Model Set
          </Link>
        }
      />

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 max-w-7xl mx-auto w-full pb-16 space-y-6">
        {/* Search & Filter Bar */}
        <div className="bg-surface border border-border rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-card">
          <div className="relative flex-1 min-w-[240px] max-w-md">
            <Search className="h-4 w-4 text-fg-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by ID, Nepali text, English keyword, or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-surface border border-border-strong rounded-lg pl-10 pr-4 py-2 text-sm text-fg-primary placeholder:text-fg-muted transition-all"
            />
          </div>

          <div className="flex items-center gap-1 bg-subtle p-1 rounded-lg border border-border">
            {(["All", "Easy", "Medium", "Hard"] as const).map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  selectedDifficulty === diff
                    ? "bg-surface text-fg-primary shadow-card"
                    : "text-fg-muted hover:text-fg-primary"
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* Questions Table */}
        <div className="bg-surface border border-border rounded-xl overflow-hidden shadow-card">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full min-w-[680px] text-left">
              <thead>
                <tr className="border-b border-border bg-subtle/60">
                  <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                    ID
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                    Question Content
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                    Category
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                    Difficulty
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                    Status
                  </th>
                  <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-fg-muted text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredQuestions.map((q) => {
                  const diffVariant =
                    q.difficulty === "Easy"
                      ? "success"
                      : q.difficulty === "Medium"
                      ? "warning"
                      : "danger";

                  const statusVariant =
                    q.status === "Verified"
                      ? "success"
                      : q.status === "Draft"
                      ? "warning"
                      : "danger";

                  return (
                    <tr
                      key={q.id}
                      className="hover:bg-subtle/40 transition-colors group"
                    >
                      <td className="px-5 py-4 align-top">
                        <span className="inline-flex px-2 py-0.5 rounded-md bg-subtle border border-border text-xs font-mono font-semibold text-brand-fg">
                          {q.id}
                        </span>
                      </td>

                      <td className="px-5 py-4 max-w-lg">
                        <p className="text-sm font-semibold text-fg-primary font-nepali leading-relaxed mb-0.5">
                          {q.stemNp}
                        </p>
                        <p className="text-xs text-fg-secondary italic leading-relaxed">
                          {q.stemEn}
                        </p>
                        <p className="text-xs text-fg-muted mt-1.5">
                          Correct:{" "}
                          <span className="text-brand-fg font-semibold">
                            {q.correctOption}
                          </span>
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <Badge variant="brand">{q.category}</Badge>
                      </td>

                      <td className="px-5 py-4">
                        <Badge variant={diffVariant}>{q.difficulty}</Badge>
                      </td>

                      <td className="px-5 py-4">
                        <Badge variant={statusVariant} dot>
                          {q.status}
                        </Badge>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center justify-end gap-1">
                          <button
                            type="button"
                            className="p-2 rounded-lg text-fg-muted hover:text-fg-primary hover:bg-subtle transition-colors"
                            title="Edit Question"
                            aria-label="Edit Question"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            className="p-2 rounded-lg text-fg-muted hover:text-danger-fg hover:bg-danger-soft transition-colors"
                            title="Delete"
                            aria-label="Delete"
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
        </div>
      </div>
    </div>
  );
}
