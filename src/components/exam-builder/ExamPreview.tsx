"use client";

import { HelpCircle, Menu, Timer } from "lucide-react";
import { Question, MarkingLogic } from "@/types/exam";

interface ExamPreviewProps {
  questions: Question[];
  metadata: {
    title: string;
    category: string;
    marking: MarkingLogic;
  };
}

export default function ExamPreview({ questions, metadata }: ExamPreviewProps) {
  const maxScore = questions.length * metadata.marking.positive;
  const minScore = questions.length * -metadata.marking.negative;

  return (
    <div className="flex flex-col gap-8">
      {/* Score Calculations */}
      <div className="flex flex-col gap-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-fg-muted">
          Live Calculations
        </label>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-success-soft border border-success/20 p-4 rounded-xl">
            <p className="text-[11px] font-semibold text-success-fg uppercase mb-1">
              Max Score
            </p>
            <p className="text-2xl font-bold font-headline text-success-fg tabular-nums leading-none">
              +{maxScore.toFixed(1)}
            </p>
          </div>
          <div className="bg-danger-soft border border-danger/20 p-4 rounded-xl">
            <p className="text-[11px] font-semibold text-danger-fg uppercase mb-1">
              Min Score
            </p>
            <p className="text-2xl font-bold font-headline text-danger-fg tabular-nums leading-none">
              {minScore.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Frame Simulation */}
      <div className="flex flex-col gap-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-fg-muted">
          Mobile View Mockup
        </label>
        <div className="relative mx-auto w-[280px] h-[560px] bg-canvas rounded-[36px] border-8 border-border-strong shadow-dropdown overflow-hidden flex flex-col">
          <div className="pt-6 px-4 pb-4 bg-brand text-on-brand">
            <div className="flex justify-between items-center mb-3">
              <Menu className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-90">
                Mock Exam
              </span>
              <Timer className="h-4 w-4" />
            </div>
            <h4 className="text-sm font-bold truncate leading-tight">
              {metadata.title || "Loading Title..."}
            </h4>
          </div>

          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-5 custom-scrollbar">
            {questions.map((q, i) => (
              <div
                key={q.id}
                className="flex flex-col gap-3 border-b border-border pb-5 last:border-0"
              >
                <div className="flex gap-2">
                  <span className="text-xs font-bold text-brand-fg shrink-0 mt-0.5">
                    Q.{i + 1}
                  </span>
                  <div className="flex flex-col gap-1">
                    <p className="text-xs font-semibold text-fg-primary leading-snug">
                      {q.textEn || (
                        <span className="text-fg-muted text-[11px] italic">
                          No English text entered
                        </span>
                      )}
                    </p>
                    <p className="text-xs font-medium font-nepali text-fg-secondary leading-relaxed border-t border-border pt-1 mt-1">
                      {q.textNp || (
                        <span className="text-fg-muted text-[11px] italic">
                          नेपालीमा पाठ छैन
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  {q.options.map((opt) => (
                    <div
                      key={opt.id}
                      className={`p-2.5 rounded-lg border text-xs font-medium transition-all ${
                        q.correctOptionId === opt.id
                          ? "bg-brand-soft border-brand text-brand-fg"
                          : "bg-surface border-border text-fg-secondary"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span className="font-bold shrink-0">{opt.id}.</span>
                        <div className="flex flex-col gap-0.5">
                          <span>{opt.textEn || "..."}</span>
                          <span className="font-nepali opacity-90">
                            {opt.textNp}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {questions.length === 0 && (
              <div className="flex-1 flex flex-col items-center justify-center text-center text-fg-muted mt-16">
                <HelpCircle className="h-8 w-8 mb-2 opacity-50" />
                <p className="text-xs font-semibold">
                  Add questions to see preview
                </p>
              </div>
            )}
          </div>

          <div className="p-3.5 border-t border-border bg-surface flex gap-2">
            <button
              type="button"
              className="flex-1 py-2 bg-subtle text-xs font-semibold rounded-lg text-fg-secondary"
            >
              Skip
            </button>
            <button
              type="button"
              className="flex-1 py-2 bg-brand text-on-brand text-xs font-semibold rounded-full"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
