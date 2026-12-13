"use client";

import { Check, CheckCircle2, Lightbulb, Trash2 } from "lucide-react";
import { Question } from "@/types/exam";
import { Badge } from "@/components/ui/Badge";

interface QuestionBuilderProps {
  index: number;
  question: Question;
  updateQuestion: (question: Question) => void;
  deleteQuestion: () => void;
  onClose: () => void;
}

export default function QuestionBuilder({
  index,
  question,
  updateQuestion,
  deleteQuestion,
  onClose,
}: QuestionBuilderProps) {
  const handleUpdate = (field: keyof Question, value: any) => {
    updateQuestion({ ...question, [field]: value });
  };

  const updateOption = (optId: string, lang: "En" | "Np", text: string) => {
    const newOptions = question.options.map((opt) =>
      opt.id === optId ? { ...opt, [`text${lang}`]: text } : opt
    );
    handleUpdate("options", newOptions);
  };

  const difficulties: Array<"Easy" | "Medium" | "Hard"> = [
    "Easy",
    "Medium",
    "Hard",
  ];

  return (
    <div className="p-5 rounded-xl bg-surface border-2 border-brand/30 shadow-card-hover relative transition-all">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-border">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="brand">
            Q{(index + 1).toString().padStart(2, "0")}
          </Badge>

          {/* Difficulty Selector */}
          <div className="flex items-center bg-subtle p-1 rounded-lg border border-border">
            {difficulties.map((diff) => {
              const isSelected = (question.difficulty || "Easy") === diff;
              const activeClass =
                diff === "Easy"
                  ? "bg-success-soft text-success-fg shadow-card"
                  : diff === "Medium"
                  ? "bg-warning-soft text-warning-fg shadow-card"
                  : "bg-danger-soft text-danger-fg shadow-card";

              return (
                <button
                  key={diff}
                  type="button"
                  onClick={() => handleUpdate("difficulty", diff)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                    isSelected
                      ? activeClass
                      : "text-fg-muted hover:text-fg-primary"
                  }`}
                >
                  {diff}
                </button>
              );
            })}
          </div>

          {/* Subject tag */}
          <div className="flex items-center bg-subtle px-3 py-1 rounded-lg border border-border">
            <span className="text-[11px] font-semibold text-fg-muted uppercase tracking-wider mr-1.5">
              Subject:
            </span>
            <input
              type="text"
              value={question.subject || ""}
              onChange={(e) =>
                handleUpdate("subject", e.target.value.toUpperCase())
              }
              placeholder="GENERAL"
              className="!bg-transparent !border-0 !ring-0 p-0 text-xs font-bold text-fg-primary uppercase w-24 placeholder:text-fg-muted"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={deleteQuestion}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-danger-fg hover:bg-danger-soft border border-danger/20 transition-colors"
            title="Delete this question"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-brand hover:bg-brand-hover text-white shadow-sm transition-colors"
            title="Save and close question editor"
          >
            <Check className="h-3.5 w-3.5" />
            Done
          </button>
        </div>
      </div>

      {/* Bilingual Question Stems */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-fg-secondary">
              Question Stem (नेपाली) <span className="text-danger">*</span>
            </label>
            <span className="text-[11px] text-fg-muted">Primary</span>
          </div>
          <textarea
            className="w-full bg-surface border border-border-strong rounded-xl p-3 text-sm text-fg-primary font-nepali leading-relaxed resize-y min-h-[88px] placeholder:text-fg-muted transition-all"
            placeholder="नेपालीमा प्रश्न यहाँ लेख्नुहोस्..."
            value={question.textNp}
            onChange={(e) => handleUpdate("textNp", e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-fg-secondary">
              Question Stem (English)
            </label>
            <span className="text-[11px] text-fg-muted">Optional</span>
          </div>
          <textarea
            className="w-full bg-surface border border-border-strong rounded-xl p-3 text-sm text-fg-primary leading-relaxed resize-y min-h-[88px] placeholder:text-fg-muted transition-all"
            placeholder="Enter question in English (optional)..."
            value={question.textEn}
            onChange={(e) => handleUpdate("textEn", e.target.value)}
          />
        </div>
      </div>

      {/* Answer Options */}
      <div className="bg-subtle/60 p-4 rounded-xl border border-border">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <label className="text-xs font-semibold text-fg-secondary">
            Answer Options (A / B / C / D)
          </label>
          <span className="text-xs text-brand-fg font-medium flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Click letter button to set correct answer
          </span>
        </div>

        <div className="flex flex-col gap-2.5">
          {question.options.map((opt) => {
            const isCorrect = question.correctOptionId === opt.id;
            return (
              <div
                key={opt.id}
                className={`flex items-center gap-3 p-2 rounded-xl border transition-all ${
                  isCorrect
                    ? "bg-brand-soft/60 border-brand/40"
                    : "bg-surface border-border hover:border-border-strong"
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleUpdate("correctOptionId", opt.id)}
                  className={`h-9 w-9 rounded-lg shrink-0 flex items-center justify-center font-bold text-xs transition-all border ${
                    isCorrect
                      ? "bg-brand border-brand text-white shadow-sm"
                      : "bg-subtle border-border text-fg-secondary hover:text-fg-primary"
                  }`}
                  title={
                    isCorrect
                      ? "Correct Answer"
                      : `Click to set ${opt.id} as correct answer`
                  }
                >
                  {isCorrect ? (
                    <span className="flex items-center gap-0.5">
                      {opt.id}
                      <Check className="h-3 w-3" />
                    </span>
                  ) : (
                    opt.id
                  )}
                </button>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-2">
                  <input
                    type="text"
                    className="w-full bg-surface border border-border-strong rounded-lg px-3 py-1.5 text-sm font-nepali text-fg-primary placeholder:text-fg-muted transition-all"
                    placeholder={`विकल्प ${opt.id} (नेपाली)...`}
                    value={opt.textNp}
                    onChange={(e) => updateOption(opt.id, "Np", e.target.value)}
                  />
                  <input
                    type="text"
                    className="w-full bg-surface border border-border-strong rounded-lg px-3 py-1.5 text-xs text-fg-primary placeholder:text-fg-muted transition-all"
                    placeholder={`Option ${opt.id} (English)...`}
                    value={opt.textEn}
                    onChange={(e) => updateOption(opt.id, "En", e.target.value)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Answer Note */}
      <div className="mt-4 bg-subtle/60 p-4 rounded-xl border border-border">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-warning" />
            <label className="text-xs font-semibold text-fg-secondary">
              Answer Explanation / Note (उत्तरको व्याख्या वा टिपोट)
            </label>
          </div>
          <span className="text-[11px] text-fg-muted">
            Shown during practice &amp; exam review
          </span>
        </div>
        <textarea
          className="w-full bg-surface border border-border-strong rounded-xl p-3 text-sm text-fg-primary font-nepali leading-relaxed resize-y min-h-[72px] placeholder:text-fg-muted transition-all"
          placeholder="सहि उत्तरको व्याख्या, स्रोत वा मुख्य जानकारी यहाँ लेख्नुहोस्..."
          value={question.note || ""}
          onChange={(e) => handleUpdate("note", e.target.value)}
        />
      </div>
    </div>
  );
}
