"use client";

import { useState, useEffect } from "react";
import { Clock, FileText } from "lucide-react";
import { MarkingLogic } from "@/types/exam";
import CategorySelector from "./CategorySelector";

interface ExamMetadataFormProps {
  metadata: {
    title: string;
    category: string;
    duration: number;
    marking: MarkingLogic;
  };
  setMetadata: (metadata: any) => void;
}

export default function ExamMetadataForm({
  metadata,
  setMetadata,
}: ExamMetadataFormProps) {
  const [dbCategories, setDbCategories] = useState<string[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true);
        const res = await fetch("/api/categories");
        const json = await res.json();
        if (res.ok && Array.isArray(json.data)) {
          setDbCategories(json.data);
        } else {
          setDbCategories([]);
        }
      } catch (err) {
        console.error("Failed to fetch categories:", err);
        setDbCategories([]);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (field: string, value: any) => {
    setMetadata({ ...metadata, [field]: value });
  };

  const handleMarkingChange = (field: keyof MarkingLogic, value: string) => {
    setMetadata({
      ...metadata,
      marking: { ...metadata.marking, [field]: parseFloat(value) || 0 },
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {/* Title */}
      <div className="col-span-1 md:col-span-2 flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-fg-secondary flex items-center gap-1.5">
          <FileText className="h-3.5 w-3.5 text-brand-fg" />
          Exam Title <span className="text-danger">*</span>
        </label>
        <input
          type="text"
          className="w-full bg-surface border border-border-strong rounded-xl px-3.5 py-2.5 text-sm font-medium text-fg-primary placeholder:text-fg-muted transition-all"
          placeholder="e.g. Kharidar First Paper Mock Test - Set 01"
          value={metadata.title}
          onChange={(e) => handleChange("title", e.target.value)}
        />
      </div>

      {/* Category Selection */}
      <div className="col-span-1 md:col-span-2">
        <CategorySelector
          value={metadata.category}
          onChange={(cat) => handleChange("category", cat)}
          categories={dbCategories}
          loading={loadingCategories}
        />
      </div>

      {/* Duration */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-fg-secondary flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-brand-fg" />
          Duration (Minutes)
        </label>
        <div className="relative">
          <input
            type="number"
            className="w-full bg-surface border border-border-strong rounded-xl pl-3.5 pr-12 py-2.5 text-sm font-medium text-fg-primary tabular-nums placeholder:text-fg-muted transition-all"
            placeholder="45"
            value={metadata.duration}
            onChange={(e) =>
              handleChange("duration", parseInt(e.target.value) || 0)
            }
          />
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-fg-muted uppercase">
            Min
          </span>
        </div>
      </div>

      {/* Marking Scheme */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-fg-secondary">
            Marks / Correct
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.25"
              className="w-full bg-surface border border-success/40 focus:border-success focus:ring-success/20 rounded-xl pl-3.5 pr-9 py-2.5 text-sm font-medium text-fg-primary tabular-nums transition-all"
              placeholder="+2.0"
              value={metadata.marking.positive}
              onChange={(e) => handleMarkingChange("positive", e.target.value)}
            />
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 h-5 w-5 rounded bg-success-soft text-success-fg flex items-center justify-center text-xs font-bold">
              +
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-fg-secondary">
            Negative Penalty
          </label>
          <div className="relative">
            <input
              type="number"
              step="0.05"
              className="w-full bg-surface border border-danger/40 focus:border-danger focus:ring-danger/20 rounded-xl pl-3.5 pr-9 py-2.5 text-sm font-medium text-fg-primary tabular-nums transition-all"
              placeholder="-0.4"
              value={metadata.marking.negative}
              onChange={(e) => handleMarkingChange("negative", e.target.value)}
            />
            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 h-5 w-5 rounded bg-danger-soft text-danger-fg flex items-center justify-center text-xs font-bold">
              -
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
