"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ClipboardCheck,
  Home,
  LayoutGrid,
  Loader2,
  RefreshCw,
  Timer,
  X,
} from "lucide-react";
import { Question } from "@/types/exam";
import { ColorStyleToggle, ThemeToggle } from "@/components/ui/ThemeToggle";
import { Badge } from "@/components/ui/Badge";
import { useTheme } from "@/components/ThemeContext";
import {
  getReviewSemanticColors,
  getSpectrumColor,
} from "@/lib/scoreColor";
import { ScoreCircle } from "@/components/quiz/ScoreCircle";
import { AnimatedScoreBar } from "@/components/quiz/AnimatedScoreBar";

const LOKSEWA_MASTER_QUESTIONS: Question[] = [
  {
    id: "1",
    difficulty: "Easy",
    subject: "CONSTITUTION",
    textNp: "नेपालको संविधान २०७२ मा कति भाग, धारा र अनुसूचीहरू रहेका छन्?",
    textEn:
      "How many parts, articles, and schedules are there in the Constitution of Nepal 2072?",
    options: [
      {
        id: "A",
        textNp: "३५ भाग, ३०८ धारा र ९ अनुसूची",
        textEn: "35 Parts, 308 Articles and 9 Schedules",
      },
      {
        id: "B",
        textNp: "३२ भाग, ३०५ धारा र ८ अनुसूची",
        textEn: "32 Parts, 305 Articles and 8 Schedules",
      },
      {
        id: "C",
        textNp: "३० भाग, २५० धारा र ७ अनुसूची",
        textEn: "30 Parts, 250 Articles and 7 Schedules",
      },
      {
        id: "D",
        textNp: "३६ भाग, ३१० धारा र १० अनुसूची",
        textEn: "36 Parts, 310 Articles and 10 Schedules",
      },
    ],
    correctOptionId: "A",
    note: "नेपालको संविधान २०७२ मा ३५ भाग, ३०८ धारा र ९ अनुसूचीहरू रहेका छन्। यो संविधान २०७२ असोज ३ गते जारी भएको थियो।",
  },
  {
    id: "2",
    difficulty: "Medium",
    subject: "GEOGRAPHY",
    textNp: "नेपालको नयाँ आधिकारिक क्षेत्रफल कति वर्ग किलोमिटर कायम गरिएको छ?",
    textEn:
      "What is the officially declared total area of Nepal in square kilometers?",
    options: [
      { id: "A", textNp: "१,४७,१८१ वर्ग कि.मि.", textEn: "147,181 sq km" },
      { id: "B", textNp: "१,४७,५१६ वर्ग कि.मि.", textEn: "147,516 sq km" },
      { id: "C", textNp: "१,४८,००० वर्ग कि.मि.", textEn: "148,000 sq km" },
      { id: "D", textNp: "१,४६,९०० वर्ग कि.मि.", textEn: "146,900 sq km" },
    ],
    correctOptionId: "A",
  },
  {
    id: "3",
    difficulty: "Hard",
    subject: "ECONOMY",
    textNp:
      "नेपालको १५औं योजनाको अन्त्यसम्ममा प्रतिव्यक्ति कुल राष्ट्रिय आय (GNI per capita) कति पुर्‍याउने लक्ष्य छ?",
    textEn:
      "What is the per capita GNI target by the end of Nepal's 15th Five Year Plan?",
    options: [
      { id: "A", textNp: "१,४०० अमेरिकी डलर", textEn: "USD 1,400" },
      { id: "B", textNp: "१,५९५ अमेरिकी डलर", textEn: "USD 1,595" },
      { id: "C", textNp: "१,७०० अमेरिकी डलर", textEn: "USD 1,700" },
      { id: "D", textNp: "१,८५० अमेरिकी डलर", textEn: "USD 1,850" },
    ],
    correctOptionId: "B",
  },
  {
    id: "4",
    difficulty: "Easy",
    subject: "HISTORY",
    textNp:
      "नेपाल एकीकरणको क्रममा कीर्तिपुरमाथि कुन युद्धमा विजय हासिल भएको थियो?",
    textEn:
      "In which attempt/battle was Kirtipur finally conquered during the unification of Nepal?",
    options: [
      { id: "A", textNp: "पहिलो आक्रमणमा", textEn: "First Attack" },
      { id: "B", textNp: "दोस्रो आक्रमणमा", textEn: "Second Attack" },
      {
        id: "C",
        textNp: "तेस्रो आक्रमणमा (वि.सं. १८२२)",
        textEn: "Third Attack (1822 BS)",
      },
      { id: "D", textNp: "चौथो आक्रमणमा", textEn: "Fourth Attack" },
    ],
    correctOptionId: "C",
  },
  {
    id: "5",
    difficulty: "Medium",
    subject: "IQ",
    textNp: "अनुक्रम पूरा गर्नुहोस्: २, ६, १२, २०, ३०, ?",
    textEn: "Complete the sequence: 2, 6, 12, 20, 30, ?",
    options: [
      { id: "A", textNp: "४०", textEn: "40" },
      { id: "B", textNp: "४२", textEn: "42" },
      { id: "C", textNp: "४४", textEn: "44" },
      { id: "D", textNp: "४८", textEn: "48" },
    ],
    correctOptionId: "B",
  },
  {
    id: "6",
    difficulty: "Easy",
    subject: "GOVERNANCE",
    textNp:
      "नेपालको निजामती सेवा ऐन, २०४९ अनुसार निजामती कर्मचारीले अवकाश पाउने उमेर कति वर्ष हो?",
    textEn:
      "According to the Civil Service Act 2049, what is the retirement age for civil servants?",
    options: [
      { id: "A", textNp: "५८ वर्ष", textEn: "58 Years" },
      { id: "B", textNp: "६० वर्ष", textEn: "60 Years" },
      { id: "C", textNp: "६२ वर्ष", textEn: "62 Years" },
      { id: "D", textNp: "६५ वर्ष", textEn: "65 Years" },
    ],
    correctOptionId: "A",
  },
  {
    id: "7",
    difficulty: "Hard",
    subject: "ENVIRONMENT",
    textNp: "जैविक विविधता महासन्धि (CBD) नेपालले कहिले अनुमोदन गरेको हो?",
    textEn:
      "When did Nepal officially ratify the Convention on Biological Diversity (CBD)?",
    options: [
      { id: "A", textNp: "१९९२ नोभेम्बर २३", textEn: "23 November 1992" },
      { id: "B", textNp: "१९९३ नोभेम्बर २३", textEn: "23 November 1993" },
      { id: "C", textNp: "१९९४ फेब्रुअरी २१", textEn: "21 February 1994" },
      { id: "D", textNp: "१९९५ मार्च १५", textEn: "15 March 1995" },
    ],
    correctOptionId: "C",
  },
  {
    id: "8",
    difficulty: "Easy",
    subject: "SCIENCE",
    textNp: "सूर्यको प्रकाश पृथ्वीसम्म आइपुग्न कति समय लाग्छ?",
    textEn: "How long does sunlight take to reach the Earth?",
    options: [
      {
        id: "A",
        textNp: "करिब ८ मिनेट २० सेकेन्ड",
        textEn: "Approx. 8 minutes 20 seconds",
      },
      {
        id: "B",
        textNp: "करिब ५ मिनेट १० सेकेन्ड",
        textEn: "Approx. 5 minutes 10 seconds",
      },
      {
        id: "C",
        textNp: "करिब १० मिनेट ३० सेकेन्ड",
        textEn: "Approx. 10 minutes 30 seconds",
      },
      { id: "D", textNp: "करिब १२ मिनेट", textEn: "Approx. 12 minutes" },
    ],
    correctOptionId: "A",
  },
  {
    id: "9",
    difficulty: "Medium",
    subject: "IQ",
    textNp: "यदि DOG = 26 भए, CAT = ?",
    textEn: "If DOG = 26 (4+15+7), then CAT = ?",
    options: [
      { id: "A", textNp: "२४ (3+1+20)", textEn: "24 (3+1+20)" },
      { id: "B", textNp: "२६", textEn: "26" },
      { id: "C", textNp: "२२", textEn: "22" },
      { id: "D", textNp: "२८", textEn: "28" },
    ],
    correctOptionId: "A",
  },
  {
    id: "10",
    difficulty: "Medium",
    subject: "GENERAL",
    textNp: "सार्क (SAARC) को वडापत्रमा कतिवटा धाराहरू रहेका छन्?",
    textEn: "How many articles are there in the SAARC Charter?",
    options: [
      { id: "A", textNp: "८ धारा", textEn: "8 Articles" },
      { id: "B", textNp: "१० धारा", textEn: "10 Articles" },
      { id: "C", textNp: "१२ धारा", textEn: "12 Articles" },
      { id: "D", textNp: "१५ धारा", textEn: "15 Articles" },
    ],
    correctOptionId: "B",
  },
];

function formatDuration(totalSeconds: number) {
  const safe = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}m ${s.toString().padStart(2, "0")}s`;
}

function QuizPlayerContent() {
  const searchParams = useSearchParams();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const semantic = getReviewSemanticColors(isDark);

  const setId = searchParams.get("setId");
  const category = searchParams.get("category");
  const level = searchParams.get("level");

  const [examTitle, setExamTitle] = useState(
    "लोकसेवा नमुना परीक्षा (Loksewa Mock Exam)"
  );
  const [questions, setQuestions] = useState<Question[]>(
    LOKSEWA_MASTER_QUESTIONS
  );
  const [currentIndex, setCurrentIndex] = useState(0);

  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<
    Record<string, boolean>
  >({});

  const [durationMinutes, setDurationMinutes] = useState(45);
  const [secondsRemaining, setSecondsRemaining] = useState(45 * 60);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showPaletteDrawer, setShowPaletteDrawer] = useState(false);

  const [reviewFilter, setReviewFilter] = useState<
    "ALL" | "CORRECT" | "WRONG" | "SKIPPED" | "SAVED"
  >("ALL");

  useEffect(() => {
    const loadExam = async () => {
      if (setId) {
        try {
          const res = await fetch(`/api/model-sets/${setId}`);
          const json = await res.json();
          if (res.ok && json.data) {
            const set = json.data;
            if (set.title) setExamTitle(set.title);
            if (set.duration) {
              setDurationMinutes(set.duration);
              setSecondsRemaining(set.duration * 60);
            }
            if (Array.isArray(set.questions) && set.questions.length > 0) {
              const mapped = set.questions.map((q: any, idx: number) => ({
                id: (idx + 1).toString(),
                difficulty: q.difficulty || "Easy",
                subject: q.subject || set.category || "GENERAL",
                textNp: q.text_np || q.textNp || "",
                textEn: q.text_en || q.textEn || "",
                options: q.options || [],
                correctOptionId:
                  q.correct_option_id || q.correctOptionId || "A",
                note: q.note || "",
              }));
              setQuestions(mapped);
            }
          }
        } catch (err) {
          console.warn("Using master question bank:", err);
        }
      } else if (category) {
        setExamTitle(`${category} - विषयगत अभ्यास`);
        setDurationMinutes(15);
        setSecondsRemaining(15 * 60);
      } else if (level) {
        setExamTitle(`तह ${level} - Loksewa Full Mock Exam`);
      }
    };
    loadExam();
  }, [setId, category, level]);

  useEffect(() => {
    if (isSubmitted) return;

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleFinalSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isSubmitted]);

  const handleSelectOption = (optionId: string) => {
    const qId = questions[currentIndex].id;
    setUserAnswers((prev) => ({
      ...prev,
      [qId]: optionId,
    }));
  };

  const handleClearChoice = () => {
    const qId = questions[currentIndex].id;
    setUserAnswers((prev) => {
      const updated = { ...prev };
      delete updated[qId];
      return updated;
    });
  };

  const handleToggleFlag = () => {
    const qId = questions[currentIndex].id;
    setFlaggedQuestions((prev) => ({
      ...prev,
      [qId]: !prev[qId],
    }));
  };

  const handleFinalSubmit = () => {
    setIsSubmitted(true);
    setShowSubmitModal(false);
    setShowPaletteDrawer(false);
  };

  const handleRetake = () => {
    setUserAnswers({});
    setFlaggedQuestions({});
    setCurrentIndex(0);
    setSecondsRemaining(durationMinutes * 60);
    setReviewFilter("ALL");
    setIsSubmitted(false);
  };

  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const timerRatio =
    durationMinutes > 0 ? secondsRemaining / (durationMinutes * 60) : 1;
  const timerColors = getSpectrumColor(timerRatio, isDark);

  const totalQuestionsCount = questions.length;
  let correctCount = 0;
  let incorrectCount = 0;
  let skippedCount = 0;

  const subjectStats: Record<string, { correct: number; total: number }> = {};

  questions.forEach((q) => {
    const subj = q.subject || "GENERAL";
    if (!subjectStats[subj]) {
      subjectStats[subj] = { correct: 0, total: 0 };
    }
    subjectStats[subj].total += 1;

    const ans = userAnswers[q.id];
    if (!ans) {
      skippedCount++;
    } else if (ans.toUpperCase() === q.correctOptionId.toUpperCase()) {
      correctCount++;
      subjectStats[subj].correct += 1;
    } else {
      incorrectCount++;
    }
  });

  const positiveMarksEarned = correctCount * 2.0;
  const negativeMarksDeducted = incorrectCount * 0.4;
  const finalScore = Math.max(0, positiveMarksEarned - negativeMarksDeducted);
  const maxPossibleScore = totalQuestionsCount * 2.0;
  const percentage =
    maxPossibleScore > 0 ? (finalScore / maxPossibleScore) * 100 : 0;
  const isPassed = percentage >= 40.0;
  const elapsedSeconds = Math.max(
    0,
    durationMinutes * 60 - secondsRemaining
  );

  // Compute lowest-accuracy subject (only display Weak Subject card if < 60%)
  const weakestSubject = Object.entries(subjectStats)
    .map(([name, stat]) => ({
      name,
      accuracy: stat.total > 0 ? (stat.correct / stat.total) * 100 : 100,
      correct: stat.correct,
      total: stat.total,
    }))
    .sort((a, b) => a.accuracy - b.accuracy)[0];

  const showWeakSubjectCard =
    weakestSubject && weakestSubject.accuracy < 60;

  const currentQ = questions[currentIndex];
  const progressPct =
    totalQuestionsCount > 0
      ? ((currentIndex + 1) / totalQuestionsCount) * 100
      : 0;

  // -------------------------------------------------------------
  // RESULT & PRINTED PAPER ANSWER REVIEW (DESIGN.md §6.6 & §7)
  // -------------------------------------------------------------
  if (isSubmitted) {
    const filteredReviewQuestions = questions.filter((q) => {
      const ans = userAnswers[q.id];
      if (reviewFilter === "CORRECT")
        return ans && ans.toUpperCase() === q.correctOptionId.toUpperCase();
      if (reviewFilter === "WRONG")
        return ans && ans.toUpperCase() !== q.correctOptionId.toUpperCase();
      if (reviewFilter === "SKIPPED") return !ans;
      if (reviewFilter === "SAVED") return !!flaggedQuestions[q.id];
      return true;
    });

    return (
      <div className="min-h-screen bg-canvas text-fg-primary flex flex-col w-full overflow-x-hidden">
        {/* Top Result Header */}
        <header className="h-16 border-b border-border bg-surface/95 backdrop-blur-md flex items-center justify-between px-4 sm:px-6 shrink-0 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/practice"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pill-inactive hover:bg-muted text-pill-inactive-fg text-xs font-semibold transition-colors shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Practice</span>
            </Link>
            <h1 className="text-sm font-bold text-fg-primary truncate max-w-[160px] sm:max-w-md">
              {examTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <ColorStyleToggle className="h-8 w-8 sm:h-9 sm:w-9 p-0 hidden sm:inline-flex" />
            <ThemeToggle className="h-8 w-8 sm:h-9 sm:w-9 p-0" />
            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-pill-inactive hover:bg-muted text-pill-inactive-fg text-xs font-semibold rounded-full transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Retake</span>
            </button>
            <Link
              href="/practice"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold rounded-full transition-colors"
            >
              <Home className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Done</span>
            </Link>
          </div>
        </header>

        {/* Result Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 max-w-4xl mx-auto w-full pb-20 space-y-6">
          {/* Centered Scorecard */}
          <section className="animate-settle p-6 sm:p-8 rounded-[24px] border border-border bg-surface shadow-card dark:shadow-none text-center flex flex-col items-center">
            <ScoreCircle percentage={percentage} />

            <div className="mt-4 mb-2">
              <Badge variant={isPassed ? "success" : "danger"}>
                {isPassed
                  ? "PASSED (उत्तीर्ण · >= 40%)"
                  : "BELOW CUTOFF (अनुत्तीर्ण)"}
              </Badge>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-fg-primary font-mono tabular-nums tracking-tight mt-1">
              {finalScore.toFixed(2)}{" "}
              <span className="text-base sm:text-lg text-fg-muted font-medium">
                / {maxPossibleScore.toFixed(1)} Marks
              </span>
            </h2>

            <p className="text-sm text-fg-secondary max-w-md mt-1 font-nepali">
              {isPassed
                ? "उत्कृष्ट प्रदर्शन! तपाईंले निर्धारित उत्तीर्ण अंक प्राप्त गर्नुभएको छ।"
                : "पुनः अभ्यास गर्नुहोस्। कमजोर विषयहरूमा थप ध्यान दिनुहोस्।"}
            </p>

            {/* 2x2 Semantic Metric Grid (DESIGN.md §6.6) */}
            <div className="grid grid-cols-2 gap-3 w-full max-w-md mt-6 pt-6 border-t border-border text-left">
              <div
                className="p-3.5 rounded-2xl"
                style={{ backgroundColor: semantic.correctSoftFill }}
              >
                <span
                  className="text-[10.5px] font-bold uppercase tracking-[0.09em] block mb-0.5"
                  style={{ color: semantic.correctText }}
                >
                  Correct (+2.0)
                </span>
                <span
                  className="text-xl font-bold font-mono tabular-nums"
                  style={{ color: semantic.correctText }}
                >
                  {correctCount}
                </span>
              </div>

              <div
                className="p-3.5 rounded-2xl"
                style={{ backgroundColor: semantic.wrongSoftFill }}
              >
                <span
                  className="text-[10.5px] font-bold uppercase tracking-[0.09em] block mb-0.5"
                  style={{ color: semantic.wrongText }}
                >
                  Incorrect (-0.4)
                </span>
                <span
                  className="text-xl font-bold font-mono tabular-nums"
                  style={{ color: semantic.wrongText }}
                >
                  {incorrectCount}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-subtle">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted block mb-0.5">
                  Skipped
                </span>
                <span className="text-xl font-bold font-mono text-fg-primary tabular-nums">
                  {skippedCount}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-subtle">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted block mb-0.5">
                  Duration
                </span>
                <span className="text-xl font-bold font-mono text-fg-primary tabular-nums">
                  {formatDuration(elapsedSeconds)}
                </span>
              </div>
            </div>
          </section>

          {/* Single Weak Subject Card (shown only when real accuracy < 60%) */}
          {showWeakSubjectCard && (
            <section className="bg-surface border border-border rounded-[20px] p-5 shadow-card dark:shadow-none">
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-danger-fg">
                    Focus Area · Weak Subject
                  </p>
                  <h3 className="text-base font-bold text-fg-primary mt-0.5">
                    {weakestSubject.name}
                  </h3>
                </div>
                <span className="text-sm font-bold font-mono text-fg-primary tabular-nums">
                  {weakestSubject.correct}/{weakestSubject.total} (
                  {weakestSubject.accuracy.toFixed(0)}%)
                </span>
              </div>
              <AnimatedScoreBar percentage={weakestSubject.accuracy} />
            </section>
          )}

          {/* Answer Review: Borderless Filter Chips + Continuous Printed Paper Sheet */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-bold text-fg-primary tracking-tight">
                Answer Review (उत्तर समीक्षा)
              </h3>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {(
                  [
                    { id: "ALL", label: "All" },
                    { id: "CORRECT", label: "Correct" },
                    { id: "WRONG", label: "Wrong" },
                    { id: "SKIPPED", label: "Skipped" },
                    { id: "SAVED", label: "Saved" },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setReviewFilter(f.id)}
                    className={`px-3.5 py-1.5 rounded-full border-0 text-xs font-semibold transition-colors whitespace-nowrap ${
                      reviewFilter === f.id
                        ? "bg-brand text-on-brand"
                        : "bg-pill-inactive text-pill-inactive-fg hover:bg-muted"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredReviewQuestions.length === 0 ? (
              <div className="bg-surface border border-border rounded-[20px] p-10 text-center shadow-card dark:shadow-none">
                <p className="text-sm font-medium text-fg-muted">
                  No questions match this filter.
                </p>
              </div>
            ) : (
              <div className="bg-surface border border-border rounded-[24px] divide-y divide-border overflow-hidden shadow-card dark:shadow-none">
                {filteredReviewQuestions.map((q) => {
                  const originalIndex = questions.findIndex(
                    (item) => item.id === q.id
                  );
                  const userChoice = userAnswers[q.id];
                  const isCorrect =
                    userChoice &&
                    userChoice.toUpperCase() ===
                      q.correctOptionId.toUpperCase();
                  const isSkipped = !userChoice;

                  return (
                    <article key={q.id} className="p-5 sm:p-7">
                      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                        <div className="flex items-center gap-2">
                          <Badge variant="brand">
                            <span className="font-mono">
                              Q
                              {(originalIndex + 1).toString().padStart(2, "0")}
                            </span>
                          </Badge>
                          <Badge variant="neutral">
                            {q.subject || "GENERAL"}
                          </Badge>
                        </div>

                        <Badge
                          variant={
                            isCorrect
                              ? "success"
                              : isSkipped
                              ? "neutral"
                              : "danger"
                          }
                        >
                          {isCorrect
                            ? "Correct (+2.0)"
                            : isSkipped
                            ? "Skipped"
                            : "Wrong (-0.4)"}
                        </Badge>
                      </div>

                      <h4 className="text-[16px] font-bold text-fg-primary font-nepali leading-[1.65] mb-1">
                        {q.textNp}
                      </h4>
                      {q.textEn && (
                        <p className="text-xs text-fg-secondary italic mb-4">
                          {q.textEn}
                        </p>
                      )}

                      {/* All Options A-D with OMR circular badges & NO icons inside option rows (DESIGN.md §7) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                        {q.options.map((opt) => {
                          const isThisCorrect =
                            q.correctOptionId.toUpperCase() ===
                            opt.id.toUpperCase();
                          const isThisUserChoice =
                            userChoice &&
                            userChoice.toUpperCase() === opt.id.toUpperCase();

                          let rowStyle: React.CSSProperties | undefined;
                          let badgeStyle: React.CSSProperties | undefined;

                          if (isThisCorrect) {
                            rowStyle = {
                              backgroundColor: semantic.correctSoftFill,
                              color: semantic.correctText,
                            };
                            badgeStyle = {
                              backgroundColor: semantic.correctSolid,
                              color: "#FFFFFF",
                            };
                          } else if (isThisUserChoice && !isCorrect) {
                            rowStyle = {
                              backgroundColor: semantic.wrongSoftFill,
                              color: semantic.wrongText,
                            };
                            badgeStyle = {
                              backgroundColor: semantic.wrongSolid,
                              color: "#FFFFFF",
                            };
                          }

                          return (
                            <div
                              key={opt.id}
                              style={rowStyle}
                              className={`p-3 rounded-xl text-xs flex items-center gap-3 ${
                                isThisCorrect || isThisUserChoice
                                  ? "font-semibold"
                                  : "bg-subtle/60 text-fg-secondary"
                              }`}
                            >
                              <span
                                style={badgeStyle}
                                className={`h-7 w-7 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                                  isThisCorrect || isThisUserChoice
                                    ? ""
                                    : "bg-surface text-fg-primary border border-border"
                                }`}
                              >
                                {opt.id}
                              </span>
                              <div className="min-w-0 flex-1">
                                <span className="font-nepali text-sm block leading-snug">
                                  {opt.textNp || opt.textEn}
                                </span>
                                {opt.textNp && opt.textEn && (
                                  <span className="text-[11px] opacity-80 block">
                                    {opt.textEn}
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Borderless Solution/Note Block rendered ONLY when DB provides note */}
                      {q.note && (
                        <div className="mt-4 px-4 py-3.5 bg-subtle rounded-xl">
                          <p className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-fg-muted mb-1">
                            Solution / व्याख्या
                          </p>
                          <p className="text-xs text-fg-primary font-nepali leading-relaxed">
                            {q.note}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // LIVE EXAM COCKPIT (DESIGN.md §6.5 & §7)
  // -------------------------------------------------------------
  return (
    <div className="min-h-screen bg-canvas text-fg-primary flex flex-col select-none w-full overflow-x-hidden">
      {/* Top Cockpit Header */}
      <header className="h-16 border-b border-border bg-surface/95 backdrop-blur-md flex items-center justify-between gap-2 px-3 sm:px-6 shrink-0 sticky top-0 z-20">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            href="/practice"
            className="flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-pill-inactive hover:bg-muted text-pill-inactive-fg transition-colors shrink-0"
            title="Exit Exam"
            aria-label="Exit Exam"
          >
            <X className="h-4 w-4" />
          </Link>
          <div className="flex flex-col min-w-0">
            <span className="text-xs sm:text-sm font-bold text-fg-primary truncate max-w-[100px] sm:max-w-xs">
              {examTitle}
            </span>
            <span className="text-[11px] sm:text-xs text-fg-muted font-mono tabular-nums whitespace-nowrap">
              <span className="sm:hidden">
                Q{currentIndex + 1}/{totalQuestionsCount}
              </span>
              <span className="hidden sm:inline">
                Question {currentIndex + 1} of {totalQuestionsCount}
              </span>
            </span>
          </div>
        </div>

        {/* Borderless Dynamic-Colored QuizTimer Pill (Green -> Amber -> Red) */}
        <div
          style={{
            backgroundColor: timerColors.bg,
            color: timerColors.color,
          }}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-0 shrink-0 tabular-nums"
        >
          <Timer className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span className="text-xs sm:text-sm font-mono font-bold tracking-wider">
            {minutes.toString().padStart(2, "0")}:
            {seconds.toString().padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <ColorStyleToggle className="h-8 w-8 sm:h-9 sm:w-9 p-0 hidden sm:inline-flex" />
          <ThemeToggle className="h-8 w-8 sm:h-9 sm:w-9 p-0" />

          <button
            type="button"
            onClick={() => setShowPaletteDrawer(!showPaletteDrawer)}
            aria-label="Toggle Question Palette"
            title="Question Palette"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-pill-inactive hover:bg-muted text-pill-inactive-fg text-xs font-semibold transition-colors"
          >
            <LayoutGrid className="h-4 w-4" />
            <span className="hidden sm:inline">Palette</span>
          </button>

          {/* Icon-free Submit Test button (DESIGN.md §6.5 & §7) */}
          <button
            type="button"
            onClick={() => setShowSubmitModal(true)}
            className="inline-flex items-center justify-center px-3.5 sm:px-4 py-1.5 sm:py-2 bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold rounded-full transition-all active:scale-[0.98] whitespace-nowrap"
          >
            Submit Test
          </button>
        </div>
      </header>

      {/* Thin Linear Progress Bar */}
      <div className="h-1 w-full bg-subtle shrink-0">
        <div
          className="h-full bg-brand transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Main Paper Body */}
      <div className="flex-1 flex overflow-hidden relative">
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-8 flex flex-col justify-between max-w-3xl mx-auto w-full">
          {/* Printed Paper Question Card */}
          <div className="bg-surface border border-border rounded-[24px] p-5 sm:p-8 shadow-card dark:shadow-none space-y-6">
            {/* Editorial Paper Masthead */}
            <div className="flex items-center justify-between gap-2 flex-wrap pb-4 border-b border-border">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="brand">
                  <span className="font-mono">
                    Q{(currentIndex + 1).toString().padStart(2, "0")}
                  </span>
                </Badge>
                <Badge variant="neutral">
                  {currentQ?.subject || "GENERAL"}
                </Badge>
                <Badge variant="neutral">
                  {currentQ?.difficulty || "Easy"}
                </Badge>
              </div>

              <span className="text-xs font-mono font-bold text-fg-muted tabular-nums">
                +2.0 / -0.4
              </span>
            </div>

            <div>
              <h2 className="text-lg sm:text-xl font-bold text-fg-primary font-nepali leading-[1.65] mb-2">
                {currentQ?.textNp}
              </h2>
              {currentQ?.textEn && (
                <p className="text-sm text-fg-secondary leading-relaxed italic">
                  {currentQ?.textEn}
                </p>
              )}
            </div>

            {/* OMR Option Rows */}
            <div className="flex flex-col gap-3 pt-1">
              {(currentQ?.options || []).map((opt) => {
                const isSelected = userAnswers[currentQ.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt.id)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all flex items-center gap-3.5 group ${
                      isSelected
                        ? "bg-brand-soft border-brand text-fg-primary"
                        : "bg-surface border-border hover:border-border-strong hover:bg-subtle/50 text-fg-primary"
                    }`}
                  >
                    <div
                      className={`h-8 w-8 rounded-full flex items-center justify-center font-mono font-bold text-xs transition-colors shrink-0 ${
                        isSelected
                          ? "bg-brand text-on-brand"
                          : "bg-pill-inactive text-pill-inactive-fg group-hover:bg-muted"
                      }`}
                    >
                      {opt.id}
                    </div>

                    <div className="flex-1 min-w-0">
                      <span className="text-[15px] sm:text-base font-medium font-nepali block leading-snug break-words">
                        {opt.textNp}
                      </span>
                      {opt.textEn && (
                        <span className="text-xs text-fg-secondary block mt-0.5 break-words">
                          {opt.textEn}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* End of Paper Rule on Last Question (DESIGN.md §6.5) */}
            {currentIndex === totalQuestionsCount - 1 && (
              <div className="pt-5 border-t border-border text-center space-y-4">
                <p className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-fg-muted">
                  — END OF PAPER —
                </p>
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="px-8 py-3 bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold rounded-full transition-all active:scale-[0.98]"
                >
                  Submit Test
                </button>
              </div>
            )}
          </div>

          {/* Bottom Controls */}
          <div className="pt-5 mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleFlag}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-0 text-xs font-semibold transition-colors ${
                  flaggedQuestions[currentQ?.id]
                    ? "bg-warning-soft text-warning-fg"
                    : "bg-pill-inactive text-pill-inactive-fg hover:bg-muted"
                }`}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${
                    flaggedQuestions[currentQ?.id] ? "fill-current" : ""
                  }`}
                />
                <span>
                  {flaggedQuestions[currentQ?.id] ? "Saved" : "Save"}
                </span>
              </button>

              {userAnswers[currentQ?.id] && (
                <button
                  type="button"
                  onClick={handleClearChoice}
                  className="px-3.5 py-2 rounded-full text-xs font-semibold text-fg-muted hover:text-danger-fg hover:bg-danger-soft transition-colors"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-pill-inactive hover:bg-muted text-pill-inactive-fg text-xs font-semibold rounded-full transition-colors disabled:opacity-40 disabled:pointer-events-none"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Prev
              </button>

              {currentIndex < totalQuestionsCount - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) =>
                      Math.min(totalQuestionsCount - 1, prev + 1)
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-5 py-2 bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold rounded-full transition-all active:scale-[0.98]"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="px-5 py-2 bg-brand hover:bg-brand-hover text-on-brand font-semibold text-xs rounded-full transition-all active:scale-[0.98]"
                >
                  Submit Test
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Question Palette Drawer */}
        {showPaletteDrawer && (
          <>
            <div
              onClick={() => setShowPaletteDrawer(false)}
              className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-xs z-30"
            />
            <aside className="fixed lg:static inset-y-0 right-0 z-40 w-[290px] bg-surface border-l border-border p-5 flex flex-col justify-between shrink-0 overflow-y-auto custom-scrollbar shadow-dropdown lg:shadow-none">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-[10.5px] font-bold text-fg-muted uppercase tracking-[0.09em]">
                      Question Grid
                    </h3>
                    <span className="text-xs font-mono text-brand-fg font-bold tabular-nums">
                      {Object.keys(userAnswers).length} / {totalQuestionsCount}{" "}
                      Answered
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPaletteDrawer(false)}
                    className="lg:hidden p-1.5 rounded-full text-fg-muted hover:text-fg-primary hover:bg-subtle"
                    aria-label="Close palette"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 gap-2 text-xs text-fg-secondary bg-subtle/70 p-3 rounded-2xl border border-border mb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-success" />
                    <span>Answered</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-warning" />
                    <span>Saved</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                    <span>Current</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-muted" />
                    <span>Unanswered</span>
                  </div>
                </div>

                {/* 5-Column Palette */}
                <div className="grid grid-cols-5 gap-2 max-h-[320px] overflow-y-auto custom-scrollbar pr-0.5">
                  {questions.map((q, idx) => {
                    const isCurrent = currentIndex === idx;
                    const isAnswered = !!userAnswers[q.id];
                    const isFlagged = !!flaggedQuestions[q.id];

                    let btnStyle =
                      "bg-pill-inactive text-pill-inactive-fg hover:bg-muted";
                    if (isCurrent) {
                      btnStyle = "bg-brand text-on-brand";
                    } else if (isFlagged) {
                      btnStyle = "bg-warning-soft text-warning-fg";
                    } else if (isAnswered) {
                      btnStyle = "bg-success-soft text-success-fg";
                    }

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setCurrentIndex(idx);
                          setShowPaletteDrawer(false);
                        }}
                        className={`h-9 rounded-full font-mono text-xs font-bold border-0 transition-all tabular-nums ${btnStyle}`}
                      >
                        {(idx + 1).toString().padStart(2, "0")}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-border mt-4">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="w-full py-2.5 bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold rounded-full transition-colors"
                >
                  Submit Test
                </button>
              </div>
            </aside>
          </>
        )}
      </div>

      {/* Submission Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-[24px] max-w-sm w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-brand-soft text-brand-fg flex items-center justify-center shrink-0">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-fg-primary">
                  Submit Examination?
                </h3>
                <p className="text-xs text-fg-muted">
                  Review your answered question count.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 bg-subtle/70 p-3 rounded-2xl border border-border text-center">
              <div>
                <span className="text-[10.5px] font-bold uppercase text-fg-muted block">
                  Answered
                </span>
                <span className="text-base font-bold font-mono text-success-fg tabular-nums">
                  {Object.keys(userAnswers).length}
                </span>
              </div>
              <div>
                <span className="text-[10.5px] font-bold uppercase text-fg-muted block">
                  Skipped
                </span>
                <span className="text-base font-bold font-mono text-danger-fg tabular-nums">
                  {totalQuestionsCount - Object.keys(userAnswers).length}
                </span>
              </div>
              <div>
                <span className="text-[10.5px] font-bold uppercase text-fg-muted block">
                  Saved
                </span>
                <span className="text-base font-bold font-mono text-warning-fg tabular-nums">
                  {Object.values(flaggedQuestions).filter(Boolean).length}
                </span>
              </div>
            </div>

            <p className="text-xs text-fg-secondary leading-relaxed">
              Are you sure you want to end this exam? Once submitted, your score
              will be calculated immediately.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 py-2.5 bg-pill-inactive hover:bg-muted text-pill-inactive-fg text-xs font-semibold rounded-full transition-colors"
              >
                Continue
              </button>
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="flex-1 py-2.5 bg-brand hover:bg-brand-hover text-on-brand text-xs font-semibold rounded-full transition-colors"
              >
                Submit Test
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas flex items-center justify-center">
          <Loader2 className="h-8 w-8 text-brand-fg animate-spin" />
        </div>
      }
    >
      <QuizPlayerContent />
    </Suspense>
  );
}
