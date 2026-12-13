"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Frown,
  Home,
  LayoutGrid,
  Lightbulb,
  Loader2,
  RefreshCw,
  Timer,
  Trophy,
  Upload,
  X,
} from "lucide-react";
import { Question } from "@/types/exam";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Badge } from "@/components/ui/Badge";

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

function QuizPlayerContent() {
  const searchParams = useSearchParams();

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
    "ALL" | "CORRECT" | "INCORRECT" | "SKIPPED"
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
  };

  const handleRetake = () => {
    setUserAnswers({});
    setFlaggedQuestions({});
    setCurrentIndex(0);
    setSecondsRemaining(durationMinutes * 60);
    setIsSubmitted(false);
  };

  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const isTimeCritical = secondsRemaining <= 300;

  const totalQuestionsCount = questions.length;
  let correctCount = 0;
  let incorrectCount = 0;
  let skippedCount = 0;

  questions.forEach((q) => {
    const ans = userAnswers[q.id];
    if (!ans) {
      skippedCount++;
    } else if (ans.toUpperCase() === q.correctOptionId.toUpperCase()) {
      correctCount++;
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

  const currentQ = questions[currentIndex];
  const progressPct =
    totalQuestionsCount > 0
      ? ((currentIndex + 1) / totalQuestionsCount) * 100
      : 0;

  // -------------------------------------------------------------
  // RESULT SCREEN
  // -------------------------------------------------------------
  if (isSubmitted) {
    const filteredReviewQuestions = questions.filter((q) => {
      const ans = userAnswers[q.id];
      if (reviewFilter === "CORRECT")
        return ans && ans.toUpperCase() === q.correctOptionId.toUpperCase();
      if (reviewFilter === "INCORRECT")
        return ans && ans.toUpperCase() !== q.correctOptionId.toUpperCase();
      if (reviewFilter === "SKIPPED") return !ans;
      return true;
    });

    return (
      <div className="min-h-screen bg-canvas text-fg-primary flex flex-col w-full overflow-x-hidden">
        {/* Result Header */}
        <header className="h-16 border-b border-border bg-surface/90 backdrop-blur-md flex items-center justify-between px-4 sm:px-6 shrink-0 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/practice"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-subtle hover:bg-muted/70 border border-border text-fg-secondary hover:text-fg-primary text-xs font-semibold transition-colors shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Practice Arena</span>
            </Link>
            <h1 className="text-sm font-bold text-fg-primary font-headline truncate max-w-[180px] sm:max-w-md">
              {examTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle className="h-9 w-9 p-0" />
            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-surface hover:bg-subtle border border-border text-fg-primary text-xs font-semibold rounded-lg shadow-card transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Retake</span>
            </button>
            <Link
              href="/practice"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-colors"
            >
              <Home className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Return</span>
            </Link>
          </div>
        </header>

        {/* Result Body */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 max-w-4xl mx-auto w-full pb-20 space-y-6">
          {/* Scorecard Hero */}
          <div
            className={`p-6 sm:p-8 rounded-2xl border shadow-card text-center flex flex-col items-center justify-center bg-surface ${
              isPassed ? "border-success/35" : "border-danger/35"
            }`}
          >
            <div
              className={`h-14 w-14 rounded-2xl flex items-center justify-center mb-3 border ${
                isPassed
                  ? "bg-success-soft text-success-fg border-success/25"
                  : "bg-danger-soft text-danger-fg border-danger/25"
              }`}
            >
              {isPassed ? (
                <Trophy className="h-7 w-7" />
              ) : (
                <Frown className="h-7 w-7" />
              )}
            </div>

            <Badge variant={isPassed ? "success" : "danger"} className="mb-2">
              {isPassed
                ? "PASSED (उत्तीर्ण)"
                : "NEEDS IMPROVEMENT (अनुत्तीर्ण)"}
            </Badge>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-fg-primary font-headline tabular-nums my-1">
              {finalScore.toFixed(2)}{" "}
              <span className="text-lg sm:text-2xl text-fg-muted font-medium">
                / {maxPossibleScore.toFixed(1)} Marks
              </span>
            </h2>

            <p className="text-sm text-fg-secondary max-w-md mt-1 font-nepali">
              {isPassed
                ? "उत्कृष्ट प्रदर्शन! तपाईंले निर्धारित उत्तीर्ण अंक प्राप्त गर्नुभएको छ।"
                : "पुनः अभ्यास गर्नुहोस्। कमजोर विषयहरूमा थप ध्यान दिनुहोस्।"}
            </p>

            {/* Breakdown */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl mt-6 pt-6 border-t border-border">
              <div className="bg-subtle/70 p-3 rounded-xl border border-border">
                <span className="text-[11px] font-medium text-fg-muted block mb-0.5">
                  Correct (+2.0)
                </span>
                <span className="text-lg font-bold text-success-fg tabular-nums">
                  {correctCount} Qs
                </span>
              </div>
              <div className="bg-subtle/70 p-3 rounded-xl border border-border">
                <span className="text-[11px] font-medium text-fg-muted block mb-0.5">
                  Wrong (-0.4)
                </span>
                <span className="text-lg font-bold text-danger-fg tabular-nums">
                  {incorrectCount} Qs
                </span>
              </div>
              <div className="bg-subtle/70 p-3 rounded-xl border border-border">
                <span className="text-[11px] font-medium text-fg-muted block mb-0.5">
                  Skipped
                </span>
                <span className="text-lg font-bold text-fg-secondary tabular-nums">
                  {skippedCount} Qs
                </span>
              </div>
              <div className="bg-subtle/70 p-3 rounded-xl border border-border">
                <span className="text-[11px] font-medium text-fg-muted block mb-0.5">
                  Accuracy
                </span>
                <span className="text-lg font-bold text-brand-fg tabular-nums">
                  {percentage.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          {/* Review Section */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5 text-brand-fg" />
                <h3 className="text-base font-bold text-fg-primary font-headline">
                  Question Review (उत्तर समीक्षा)
                </h3>
              </div>

              <div className="flex bg-subtle p-1 rounded-xl border border-border overflow-x-auto">
                {(["ALL", "CORRECT", "INCORRECT", "SKIPPED"] as const).map(
                  (f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setReviewFilter(f)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                        reviewFilter === f
                          ? "bg-surface text-fg-primary shadow-card"
                          : "text-fg-muted hover:text-fg-primary"
                      }`}
                    >
                      {f}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="space-y-3.5">
              {filteredReviewQuestions.map((q, idx) => {
                const userChoice = userAnswers[q.id];
                const isCorrect =
                  userChoice &&
                  userChoice.toUpperCase() === q.correctOptionId.toUpperCase();
                const isSkipped = !userChoice;

                return (
                  <div
                    key={q.id}
                    className={`bg-surface p-5 rounded-xl border shadow-card transition-all ${
                      isCorrect
                        ? "border-success/35"
                        : isSkipped
                        ? "border-border"
                        : "border-danger/35"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
                      <div className="flex items-center gap-2">
                        <Badge variant="brand">
                          Q{(idx + 1).toString().padStart(2, "0")}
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

                    <h4 className="text-base font-bold text-fg-primary font-nepali leading-relaxed mb-1">
                      {q.textNp}
                    </h4>
                    {q.textEn && (
                      <p className="text-xs text-fg-secondary italic mb-3">
                        {q.textEn}
                      </p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                      {q.options.map((opt) => {
                        const isThisCorrect =
                          q.correctOptionId.toUpperCase() ===
                          opt.id.toUpperCase();
                        const isThisUserChoice =
                          userChoice &&
                          userChoice.toUpperCase() === opt.id.toUpperCase();

                        let optStyle =
                          "bg-subtle/60 border-border text-fg-secondary";
                        if (isThisCorrect) {
                          optStyle =
                            "bg-success-soft border-success/50 text-success-fg font-semibold";
                        } else if (isThisUserChoice && !isCorrect) {
                          optStyle =
                            "bg-danger-soft border-danger/50 text-danger-fg font-semibold line-through";
                        }

                        return (
                          <div
                            key={opt.id}
                            className={`p-3 rounded-lg border text-xs flex items-center justify-between gap-2 ${optStyle}`}
                          >
                            <div className="flex items-center gap-2">
                              <span className="font-bold">{opt.id}.</span>
                              <span className="font-nepali text-sm">
                                {opt.textNp || opt.textEn}
                              </span>
                            </div>
                            {isThisCorrect && (
                              <span className="text-[11px] font-bold uppercase text-success-fg shrink-0">
                                Correct
                              </span>
                            )}
                            {isThisUserChoice && !isThisCorrect && (
                              <span className="text-[11px] font-bold uppercase text-danger-fg shrink-0">
                                Selected
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {q.note && (
                      <div className="mt-3.5 flex items-start gap-2.5 px-3.5 py-3 bg-warning-soft border border-warning/25 rounded-lg">
                        <Lightbulb className="h-4 w-4 text-warning shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[11px] font-bold uppercase text-warning-fg tracking-wider mb-0.5">
                            Note / व्याख्या
                          </p>
                          <p className="text-xs text-warning-fg font-nepali leading-relaxed">
                            {q.note}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // LIVE QUIZ INTERFACE
  // -------------------------------------------------------------
  return (
    <div className="min-h-screen bg-canvas text-fg-primary flex flex-col select-none w-full overflow-x-hidden">
      {/* Top Quiz Header */}
      <header className="h-16 border-b border-border bg-surface/90 backdrop-blur-md flex items-center justify-between gap-2 px-3 sm:px-6 shrink-0 sticky top-0 z-20">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            href="/practice"
            className="flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-subtle hover:bg-muted/70 text-fg-secondary hover:text-fg-primary transition-colors border border-border shrink-0"
            title="Exit Exam"
            aria-label="Exit Exam"
          >
            <X className="h-4 w-4" />
          </Link>
          <div className="flex flex-col min-w-0">
            <span className="text-xs sm:text-sm font-bold text-fg-primary font-headline truncate max-w-[100px] sm:max-w-xs">
              {examTitle}
            </span>
            <span className="text-[11px] sm:text-xs text-fg-muted tabular-nums whitespace-nowrap">
              <span className="sm:hidden">
                Q{currentIndex + 1}/{totalQuestionsCount}
              </span>
              <span className="hidden sm:inline">
                Question {currentIndex + 1} of {totalQuestionsCount}
              </span>
            </span>
          </div>
        </div>

        {/* Countdown Timer */}
        <div
          className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border transition-all shrink-0 tabular-nums ${
            isTimeCritical
              ? "bg-danger-soft border-danger/50 text-danger-fg animate-pulse"
              : "bg-subtle border-border text-fg-primary"
          }`}
        >
          <Timer
            className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
              isTimeCritical ? "text-danger-fg" : "text-brand-fg"
            }`}
          />
          <span className="text-xs sm:text-sm font-mono font-bold tracking-wider">
            {minutes.toString().padStart(2, "0")}:
            {seconds.toString().padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <ThemeToggle className="h-8 w-8 sm:h-9 sm:w-9 p-0" />

          <button
            type="button"
            onClick={() => setShowPaletteDrawer(!showPaletteDrawer)}
            aria-label="Toggle Question Palette"
            title="Question Palette"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-subtle hover:bg-muted/70 border border-border text-fg-primary text-xs font-semibold transition-colors"
          >
            <LayoutGrid className="h-4 w-4" />
            <span className="hidden sm:inline">Palette</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSubmitModal(true)}
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-all active:scale-[0.98]"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Submit</span>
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

      {/* Main Body */}
      <div className="flex-1 flex overflow-hidden relative">
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-8 flex flex-col justify-between max-w-3xl mx-auto w-full">
          {/* Question Card */}
          <div className="bg-surface border border-border rounded-2xl p-5 sm:p-7 shadow-card space-y-5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="brand">
                  Q{(currentIndex + 1).toString().padStart(2, "0")}
                </Badge>
                <Badge variant="neutral">
                  {currentQ?.subject || "GENERAL"}
                </Badge>
                <Badge variant="success">
                  {currentQ?.difficulty || "Easy"}
                </Badge>
              </div>

              <span className="text-xs font-semibold text-fg-muted tabular-nums">
                +2.0 / -0.4
              </span>
            </div>

            <div>
              <h2 className="text-lg sm:text-xl font-bold text-fg-primary font-nepali leading-relaxed mb-1.5">
                {currentQ?.textNp}
              </h2>
              {currentQ?.textEn && (
                <p className="text-sm text-fg-secondary leading-relaxed italic">
                  {currentQ?.textEn}
                </p>
              )}
            </div>

            {/* Answer Choices */}
            <div className="flex flex-col gap-3 pt-1">
              {(currentQ?.options || []).map((opt) => {
                const isSelected = userAnswers[currentQ.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt.id)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-center justify-between gap-3 group ${
                      isSelected
                        ? "bg-brand-soft border-brand text-fg-primary ring-2 ring-brand/20"
                        : "bg-surface border-border hover:border-border-strong hover:bg-subtle/50 text-fg-primary"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 flex-1 min-w-0">
                      <div
                        className={`h-8 w-8 rounded-lg flex items-center justify-center font-bold text-xs transition-colors border shrink-0 ${
                          isSelected
                            ? "bg-brand border-brand text-white"
                            : "bg-subtle border-border text-fg-secondary group-hover:text-fg-primary"
                        }`}
                      >
                        {opt.id}
                      </div>

                      <div className="flex-1 min-w-0">
                        <span className="text-sm sm:text-base font-medium font-nepali block leading-snug break-words">
                          {opt.textNp}
                        </span>
                        {opt.textEn && (
                          <span className="text-xs text-fg-secondary block mt-0.5 break-words">
                            {opt.textEn}
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      className={`h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ${
                        isSelected
                          ? "border-brand bg-brand"
                          : "border-border-strong"
                      }`}
                    >
                      {isSelected && (
                        <span className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="pt-5 mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleFlag}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors border ${
                  flaggedQuestions[currentQ?.id]
                    ? "bg-warning-soft border-warning/40 text-warning-fg"
                    : "bg-surface border-border text-fg-secondary hover:text-fg-primary hover:bg-subtle"
                }`}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${
                    flaggedQuestions[currentQ?.id] ? "fill-current" : ""
                  }`}
                />
                <span>
                  {flaggedQuestions[currentQ?.id] ? "Flagged" : "Flag"}
                </span>
              </button>

              {userAnswers[currentQ?.id] && (
                <button
                  type="button"
                  onClick={handleClearChoice}
                  className="px-3 py-2 rounded-lg text-xs font-semibold text-fg-muted hover:text-danger-fg hover:bg-danger-soft transition-colors"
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
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-surface hover:bg-subtle border border-border text-fg-primary text-xs font-semibold rounded-lg shadow-card transition-colors disabled:opacity-40 disabled:pointer-events-none"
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
                  className="inline-flex items-center gap-1.5 px-5 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-all active:scale-[0.98]"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="inline-flex items-center gap-1.5 px-5 py-2 bg-success hover:opacity-95 text-white font-semibold text-xs rounded-lg shadow-sm transition-all active:scale-[0.98]"
                >
                  Finish
                  <Check className="h-3.5 w-3.5" />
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
              className="lg:hidden fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-30"
            />
            <aside className="fixed lg:static inset-y-0 right-0 z-40 w-[290px] bg-surface border-l border-border p-5 flex flex-col justify-between shrink-0 overflow-y-auto custom-scrollbar shadow-dropdown lg:shadow-none">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xs font-bold text-fg-primary uppercase tracking-wider">
                      Question Grid
                    </h3>
                    <span className="text-xs text-brand-fg font-semibold tabular-nums">
                      {Object.keys(userAnswers).length} / {totalQuestionsCount}{" "}
                      Answered
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPaletteDrawer(false)}
                    className="lg:hidden p-1.5 rounded-lg text-fg-muted hover:text-fg-primary hover:bg-subtle"
                    aria-label="Close palette"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 gap-2 text-xs text-fg-secondary bg-subtle/70 p-3 rounded-xl border border-border mb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-success" />
                    <span>Answered</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-warning" />
                    <span>Flagged</span>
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

                {/* Grid */}
                <div className="grid grid-cols-5 gap-2 max-h-[320px] overflow-y-auto custom-scrollbar pr-0.5">
                  {questions.map((q, idx) => {
                    const isCurrent = currentIndex === idx;
                    const isAnswered = !!userAnswers[q.id];
                    const isFlagged = !!flaggedQuestions[q.id];

                    let btnStyle =
                      "bg-subtle border-border text-fg-secondary hover:text-fg-primary";
                    if (isCurrent) {
                      btnStyle =
                        "bg-brand border-brand text-white ring-2 ring-brand/25";
                    } else if (isFlagged) {
                      btnStyle =
                        "bg-warning-soft border-warning/40 text-warning-fg";
                    } else if (isAnswered) {
                      btnStyle =
                        "bg-success-soft border-success/40 text-success-fg";
                    }

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => {
                          setCurrentIndex(idx);
                          setShowPaletteDrawer(false);
                        }}
                        className={`h-9 rounded-lg font-mono text-xs font-bold border transition-all tabular-nums ${btnStyle}`}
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
                  className="w-full py-2.5 bg-subtle hover:bg-brand border border-border hover:border-brand text-fg-primary hover:text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Early Submission (बुझाउनुहोस्)
                </button>
              </div>
            </aside>
          </>
        )}
      </div>

      {/* Submission Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-brand-soft border border-brand/20 text-brand-fg flex items-center justify-center shrink-0">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-fg-primary font-headline">
                  Submit Examination?
                </h3>
                <p className="text-xs text-fg-muted">
                  Review your answered question count.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 bg-subtle/70 p-3 rounded-xl border border-border text-center">
              <div>
                <span className="text-[11px] font-medium text-fg-muted block">
                  Answered
                </span>
                <span className="text-base font-bold text-success-fg tabular-nums">
                  {Object.keys(userAnswers).length}
                </span>
              </div>
              <div>
                <span className="text-[11px] font-medium text-fg-muted block">
                  Skipped
                </span>
                <span className="text-base font-bold text-danger-fg tabular-nums">
                  {totalQuestionsCount - Object.keys(userAnswers).length}
                </span>
              </div>
              <div>
                <span className="text-[11px] font-medium text-fg-muted block">
                  Flagged
                </span>
                <span className="text-base font-bold text-warning-fg tabular-nums">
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
                className="flex-1 py-2.5 bg-subtle hover:bg-muted/70 border border-border text-fg-primary text-xs font-semibold rounded-lg transition-colors"
              >
                Continue
              </button>
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="flex-1 py-2.5 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-colors"
              >
                Confirm Submit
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
          <Loader2 className="h-8 w-8 text-brand animate-spin" />
        </div>
      }
    >
      <QuizPlayerContent />
    </Suspense>
  );
}
