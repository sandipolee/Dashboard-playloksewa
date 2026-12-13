"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  AlignLeft,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronUp,
  Code2,
  Download,
  FileUp,
  GripVertical,
  HelpCircle,
  Lightbulb,
  ListOrdered,
  Loader2,
  Pencil,
  Plus,
  PlusCircle,
  Rocket,
  Save,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import QuestionBuilder from "@/components/exam-builder/QuestionBuilder";
import ExamMetadataForm from "@/components/exam-builder/ExamMetadataForm";
import { Badge } from "@/components/ui/Badge";

import { Option, Question, MarkingLogic } from "@/types/exam";
export type { Option, Question, MarkingLogic };

function CreateModelSetForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setId = searchParams.get("id");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error" | null;
  }>({ message: "", type: null });
  const [isEditingMetadata, setIsEditingMetadata] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [importTab, setImportTab] = useState<"file" | "paste">("paste");
  const [pastedText, setPastedText] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent, _index: number) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const reordered = [...questions];
    const [removed] = reordered.splice(draggedIndex, 1);
    reordered.splice(index, 0, removed);

    setQuestions(reordered);
    setDraggedIndex(null);
  };

  const [optionShuffling, setOptionShuffling] = useState(true);
  const [antiCheat, setAntiCheat] = useState(false);
  const [immediateResults, setImmediateResults] = useState(true);

  const [metadata, setMetadata] = useState({
    title: "",
    category: "",
    duration: 45,
    marking: {
      positive: 2.0,
      negative: 0.4,
    },
  });

  const [questions, setQuestions] = useState<Question[]>([]);
  const [activeQuestion, setActiveQuestion] = useState<string>("");
  const [editingQuestion, setEditingQuestion] = useState<string | null>(null);
  const [showLivePreview, setShowLivePreview] = useState<boolean>(false);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast({ message: "", type: null });
    }, 4500);
  };

  useEffect(() => {
    if (!setId) return;
    const loadModelSet = async () => {
      try {
        const res = await fetch(`/api/model-sets/${setId}`);
        const json = await res.json();
        if (res.ok && json.data) {
          const set = json.data;
          setMetadata({
            title: set.title || "",
            category: set.category || "",
            duration: set.duration || 45,
            marking: {
              positive:
                typeof set.positive_mark === "number"
                  ? set.positive_mark
                  : parseFloat(set.positive_mark) || 2.0,
              negative:
                typeof set.negative_mark === "number"
                  ? set.negative_mark
                  : parseFloat(set.negative_mark) || 0.4,
            },
          });
          if (typeof set.option_shuffling === "boolean")
            setOptionShuffling(set.option_shuffling);
          if (typeof set.anti_cheat === "boolean")
            setAntiCheat(set.anti_cheat);
          if (typeof set.immediate_results === "boolean")
            setImmediateResults(set.immediate_results);

          if (Array.isArray(set.questions) && set.questions.length > 0) {
            const mappedQuestions = set.questions.map((q: any, idx: number) => ({
              id: (idx + 1).toString(),
              difficulty: q.difficulty || "Easy",
              subject: q.subject || set.category || "GENERAL",
              textNp: q.text_np || q.textNp || "",
              textEn: q.text_en || q.textEn || "",
              options:
                Array.isArray(q.options) && q.options.length > 0
                  ? q.options
                  : [
                      { id: "A", textEn: "", textNp: "" },
                      { id: "B", textEn: "", textNp: "" },
                      { id: "C", textEn: "", textNp: "" },
                      { id: "D", textEn: "", textNp: "" },
                    ],
              correctOptionId: q.correct_option_id || q.correctOptionId || "A",
              note: q.note || q.note_np || q.noteNp || "",
            }));
            setQuestions(mappedQuestions);
            setActiveQuestion(mappedQuestions[0].id);
          } else {
            setQuestions([]);
            setActiveQuestion("");
          }
          showToast(
            `Loaded "${set.title || "Model Set"}" for editing`,
            "success"
          );
        }
      } catch (err) {
        console.error("Failed to load model set:", err);
        showToast("Failed to load model set details", "error");
      }
    };
    loadModelSet();
  }, [setId]);

  const handleAppendQuestion = () => {
    const maxId = questions.reduce(
      (max, q) => Math.max(max, parseInt(q.id) || 0),
      0
    );
    const nextNum = (maxId + 1).toString();
    const newQ: Question = {
      id: nextNum,
      difficulty: "Easy",
      subject: (metadata.category || "GENERAL").toUpperCase(),
      textNp: "",
      textEn: "",
      options: [
        { id: "A", textEn: "", textNp: "" },
        { id: "B", textEn: "", textNp: "" },
        { id: "C", textEn: "", textNp: "" },
        { id: "D", textEn: "", textNp: "" },
      ],
      correctOptionId: "A",
      note: "",
    };
    const updated = [...questions, newQ];
    setQuestions(updated);
    setActiveQuestion(newQ.id);
    setEditingQuestion(newQ.id);
    showToast(`Added Question Q${nextNum.padStart(2, "0")}`, "success");
  };

  const handleDeleteQuestion = (id: string) => {
    const updated = questions.filter((q) => q.id !== id);
    setQuestions(updated);
    if (activeQuestion === id) {
      setActiveQuestion(updated.length > 0 ? updated[0].id : "");
    }
    if (editingQuestion === id) {
      setEditingQuestion(null);
    }
    showToast("Question removed", "success");
  };

  const parseCSV = (text: string): Question[] => {
    const lines = text.split(/\r?\n/);
    if (lines.length < 2) return [];

    const headers = lines[0]
      .split(",")
      .map((h) => h.trim().replace(/^"|"$/g, "").toLowerCase());
    const parsedQuestions: Question[] = [];

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      const values: string[] = [];
      let current = "";
      let inQuotes = false;
      for (let j = 0; j < line.length; j++) {
        const char = line[j];
        if (char === '"') {
          inQuotes = !inQuotes;
        } else if (char === "," && !inQuotes) {
          values.push(current.trim().replace(/^"|"$/g, ""));
          current = "";
        } else {
          current += char;
        }
      }
      values.push(current.trim().replace(/^"|"$/g, ""));

      const row: Record<string, string> = {};
      headers.forEach((header, idx) => {
        if (values[idx] !== undefined) {
          row[header] = values[idx];
        }
      });

      const options = [
        {
          id: "A",
          textEn: row.optiona_en || row.optiona || "",
          textNp: row.optiona_np || "",
        },
        {
          id: "B",
          textEn: row.optionb_en || row.optionb || "",
          textNp: row.optionb_np || "",
        },
        {
          id: "C",
          textEn: row.optionc_en || row.optionc || "",
          textNp: row.optionc_np || "",
        },
        {
          id: "D",
          textEn: row.optiond_en || row.optiond || "",
          textNp: row.optiond_np || "",
        },
      ];

      const difficulty = (row.difficulty || "Easy") as
        | "Easy"
        | "Medium"
        | "Hard";
      const correctOptionId = (row.correctoptionid || row.correctoption || "A")
        .trim()
        .toUpperCase();

      parsedQuestions.push({
        id: `temp-${Date.now()}-${i}`,
        difficulty: ["Easy", "Medium", "Hard"].includes(difficulty)
          ? difficulty
          : "Easy",
        subject: (row.subject || metadata.category || "GENERAL").toUpperCase(),
        textEn: row.texten || row.text || "",
        textNp: row.textnp || "",
        options,
        correctOptionId: ["A", "B", "C", "D"].includes(correctOptionId)
          ? correctOptionId
          : "A",
        note: row.note || row.explanation || row.notenp || row.noteen || "",
      });
    }

    return parsedQuestions;
  };

  const parseJSON = (text: string): Question[] => {
    const data = JSON.parse(text);
    const list = Array.isArray(data) ? data : [data];

    return list.map((item: any, idx: number) => {
      const options = [
        { id: "A", textEn: "", textNp: "" },
        { id: "B", textEn: "", textNp: "" },
        { id: "C", textEn: "", textNp: "" },
        { id: "D", textEn: "", textNp: "" },
      ];

      if (Array.isArray(item.options)) {
        item.options.forEach((opt: any, oIdx: number) => {
          if (oIdx < 4) {
            options[oIdx].textEn = opt.textEn || opt.text_en || "";
            options[oIdx].textNp = opt.textNp || opt.text_np || "";
          }
        });
      } else {
        options[0].textEn =
          item.optionA_En || item.optiona_en || item.optionA || "";
        options[0].textNp = item.optionA_Np || item.optiona_np || "";
        options[1].textEn =
          item.optionB_En || item.optionb_en || item.optionB || "";
        options[1].textNp = item.optionB_Np || item.optionb_np || "";
        options[2].textEn =
          item.optionC_En || item.optionc_en || item.optionC || "";
        options[2].textNp = item.optionC_Np || item.optionc_np || "";
        options[3].textEn =
          item.optionD_En || item.optiond_en || item.optionD || "";
        options[3].textNp = item.optionD_Np || item.optiond_np || "";
      }

      const difficulty = item.difficulty || "Easy";
      const correctOptionId = (
        item.correctOptionId ||
        item.correct_option_id ||
        item.correctOption ||
        item.answer ||
        "A"
      )
        .toString()
        .trim()
        .toUpperCase();

      return {
        id: `temp-${Date.now()}-${idx}`,
        difficulty: ["Easy", "Medium", "Hard"].includes(difficulty)
          ? difficulty
          : "Easy",
        subject: (item.subject || metadata.category || "GENERAL").toUpperCase(),
        textEn: item.textEn || item.text_en || item.text || "",
        textNp: item.textNp || item.text_np || "",
        options,
        correctOptionId: ["A", "B", "C", "D"].includes(correctOptionId)
          ? correctOptionId
          : "A",
        note: item.note || item.explanation || item.noteNp || item.noteEn || "",
      };
    });
  };

  const parseRawTextQuestions = (text: string): Question[] => {
    const trimmed = text.trim();
    if (!trimmed) return [];

    if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
      try {
        const parsed = parseJSON(
          trimmed.startsWith("{") ? `[${trimmed}]` : trimmed
        );
        if (parsed.length > 0) return parsed;
      } catch {}
    }

    const firstLine = trimmed.split(/\r?\n/)[0].toLowerCase();
    if (
      firstLine.includes("optiona") ||
      firstLine.includes("texten") ||
      firstLine.includes("textnp") ||
      (firstLine.includes(",") && firstLine.split(",").length >= 4)
    ) {
      try {
        const parsed = parseCSV(trimmed);
        if (parsed.length > 0) return parsed;
      } catch {}
    }

    const lines = trimmed.split(/\r?\n/);
    const blocks: string[][] = [];
    let currentBlock: string[] = [];

    const isQuestionStart = (line: string) => {
      return /^(\d+[\.\)]|Q\s*\d+[\.\:\)]|प्रश्न\s*\d+[\.\:\)]|\#\s*\d+)/i.test(
        line.trim()
      );
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        if (currentBlock.length > 0) {
          blocks.push(currentBlock);
          currentBlock = [];
        }
        continue;
      }
      if (isQuestionStart(line) && currentBlock.length > 0) {
        blocks.push(currentBlock);
        currentBlock = [line];
      } else {
        currentBlock.push(line);
      }
    }
    if (currentBlock.length > 0) {
      blocks.push(currentBlock);
    }

    const parsedQuestions: Question[] = [];

    const optMap: Record<string, string> = {
      a: "A",
      "1": "A",
      क: "A",
      b: "B",
      "2": "B",
      ख: "B",
      c: "C",
      "3": "C",
      ग: "C",
      d: "D",
      "4": "D",
      घ: "D",
    };

    const optRegex =
      /^(\(?([A-Da-dक-घ1-4])[\.\)\:\-]\s*|\b([A-Da-d])\s*[\:\.\)]\s*)(.*)$/;
    const ansRegex =
      /^(Ans(?:wer)?|Correct(?:\s*Option)?|उत्तर|Correct)[\:\=\s]+([A-Da-dक-घ1-4])/i;
    const noteRegex = /^(Note|Explanation|व्याख्या|टिपोट|द्रष्टव्य)[\:\=\s]+(.*)/i;

    blocks.forEach((block, idx) => {
      let questionText = "";
      const options: { id: string; textEn: string; textNp: string }[] = [
        { id: "A", textEn: "", textNp: "" },
        { id: "B", textEn: "", textNp: "" },
        { id: "C", textEn: "", textNp: "" },
        { id: "D", textEn: "", textNp: "" },
      ];
      let correctOptionId = "A";
      let note = "";

      block.forEach((line) => {
        const cleanLine = line.trim();
        if (!cleanLine) return;

        const ansMatch = cleanLine.match(ansRegex);
        if (ansMatch) {
          const rawAns = ansMatch[2].toLowerCase();
          correctOptionId = optMap[rawAns] || rawAns.toUpperCase() || "A";
          return;
        }

        const noteMatch = cleanLine.match(noteRegex);
        if (noteMatch) {
          note = (noteMatch[2] || "").trim();
          return;
        }

        const optMatch = cleanLine.match(optRegex);
        if (optMatch) {
          const rawLetter = (optMatch[2] || optMatch[3] || "").toLowerCase();
          const letter = optMap[rawLetter] || rawLetter.toUpperCase();
          const content = (optMatch[4] || "").trim();
          const targetOpt = options.find((o) => o.id === letter);
          if (targetOpt) {
            const isNepali = /[\u0900-\u097F]/.test(content);
            if (isNepali) {
              targetOpt.textNp = content;
            } else {
              targetOpt.textEn = content;
            }
          }
          return;
        }

        const cleanStem = cleanLine.replace(
          /^(\d+[\.\)]|Q\s*\d+[\.\:\)]|प्रश्न\s*\d+[\.\:\)]|\#\s*\d+)\s*/i,
          ""
        );
        if (questionText) {
          questionText += "\n" + cleanStem;
        } else {
          questionText = cleanStem;
        }
      });

      if (questionText.trim()) {
        const isNepaliStem = /[\u0900-\u097F]/.test(questionText);
        parsedQuestions.push({
          id: `temp-${Date.now()}-${idx}`,
          difficulty: "Easy",
          subject: (metadata.category || "GENERAL").toUpperCase(),
          textNp: isNepaliStem ? questionText : "",
          textEn: isNepaliStem ? "" : questionText,
          options,
          correctOptionId: ["A", "B", "C", "D"].includes(correctOptionId)
            ? correctOptionId
            : "A",
          note: note.trim(),
        });
      }
    });

    return parsedQuestions;
  };

  const handleFileUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      try {
        let imported: Question[] = [];
        if (file.name.endsWith(".json")) {
          imported = parseJSON(text);
        } else if (file.name.endsWith(".csv")) {
          imported = parseCSV(text);
        } else {
          imported = parseRawTextQuestions(text);
        }

        if (imported.length === 0) {
          showToast("No valid questions found in file.", "error");
          return;
        }

        let maxId = questions.reduce(
          (max, q) => Math.max(max, parseInt(q.id) || 0),
          0
        );
        const mapped = imported.map((q) => {
          maxId++;
          return {
            ...q,
            id: maxId.toString(),
          };
        });

        setQuestions([...questions, ...mapped]);
        setActiveQuestion(mapped[0].id);
        showToast(
          `Successfully imported ${mapped.length} questions from file!`,
          "success"
        );
      } catch (err: any) {
        showToast(`Parsing error: ${err.message || err}`, "error");
      }
    };
    reader.readAsText(file);
  };

  const handlePasteImport = () => {
    if (!pastedText.trim()) {
      showToast("Please paste question JSON or text before importing.", "error");
      return;
    }
    try {
      const imported = parseRawTextQuestions(pastedText);
      if (imported.length === 0) {
        showToast(
          "Could not parse questions. Please check the JSON format.",
          "error"
        );
        return;
      }

      let maxId = questions.reduce(
        (max, q) => Math.max(max, parseInt(q.id) || 0),
        0
      );
      const mapped = imported.map((q) => {
        maxId++;
        return {
          ...q,
          id: maxId.toString(),
        };
      });

      setQuestions([...questions, ...mapped]);
      setActiveQuestion(mapped[0].id);
      setPastedText("");
      showToast(`Successfully imported ${mapped.length} questions!`, "success");
    } catch (err: any) {
      showToast(`Parsing error: ${err.message || err}`, "error");
    }
  };

  const sampleJsonData = [
    {
      subject: metadata.category || "GENERAL",
      difficulty: "Easy",
      textNp: "नेपालको संविधान कहिले जारी भएको हो?",
      textEn: "When was the Constitution of Nepal promulgated?",
      options: [
        { id: "A", textNp: "२०७२ असोज ३", textEn: "2072 Ashoj 3" },
        { id: "B", textNp: "२०७२ असोज ४", textEn: "2072 Ashoj 4" },
        { id: "C", textNp: "२०७२ असोज ५", textEn: "2072 Ashoj 5" },
        { id: "D", textNp: "२०७२ असोज ६", textEn: "2072 Ashoj 6" },
      ],
      correctOptionId: "A",
      note: "नेपालको संविधान २०७२ साल असोज ३ गते राष्ट्रपति डा. रामवरण यादवद्वारा जारी गरिएको हो। यसमा ३५ भाग, ३०८ धारा र ९ अनुसूचीहरू रहेका छन्।",
    },
    {
      subject: metadata.category || "GENERAL",
      difficulty: "Medium",
      textNp: "नेपालको सबैभन्दा ठूलो ताल कुन हो?",
      textEn: "Which is the largest lake in Nepal?",
      options: [
        { id: "A", textNp: "रारा ताल", textEn: "Rara Lake" },
        { id: "B", textNp: "फेवा ताल", textEn: "Phewa Lake" },
        { id: "C", textNp: "से-फोक्सुण्डो ताल", textEn: "Shey-Phoksundo Lake" },
        { id: "D", textNp: "बेग्नास ताल", textEn: "Begnas Lake" },
      ],
      correctOptionId: "A",
      note: "रारा ताल नेपालको सबैभन्दा ठूलो ताल हो। यो मुगु जिल्लामा अवस्थित छ। यसको लम्बाई करिब ५.१ कि.मी. र चौडाई २.७ कि.मी. रहेको छ।",
    },
  ];

  const loadSampleJson = () => {
    setPastedText(JSON.stringify(sampleJsonData, null, 2));
    showToast("Sample JSON loaded into editor", "success");
  };

  const handleFormatJson = () => {
    if (!pastedText.trim()) return;
    try {
      const parsed = JSON.parse(pastedText);
      setPastedText(JSON.stringify(parsed, null, 2));
      showToast("JSON formatted cleanly", "success");
    } catch {
      showToast("Invalid JSON syntax. Cannot format.", "error");
    }
  };

  const downloadJSONTemplate = () => {
    const blob = new Blob([JSON.stringify(sampleJsonData, null, 2)], {
      type: "application/json;charset=utf-8;",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", "loksewa_questions_template.json");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadCSVTemplate = () => {
    const headers =
      "Subject,Difficulty,TextNp,TextEn,OptionA_En,OptionA_Np,OptionB_En,OptionB_Np,OptionC_En,OptionC_Np,OptionD_En,OptionD_Np,CorrectOptionId,Note\n";
    const row =
      "GENERAL,Easy,नेपालको संविधान कहिले जारी भएको हो?,When was the Constitution of Nepal promulgated?,2072 Ashoj 3,२०७२ असोज ३,2072 Ashoj 4,२०७२ असोज ४,2072 Ashoj 5,२०७२ असोज ५,2072 Ashoj 6,२०७२ असोज ६,A,नेपालको संविधान २०७२ असोज ३ गते जारी भएको हो।\n";
    const blob = new Blob([headers + row], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", "loksewa_questions_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleValidate = () => {
    if (questions.length === 0) {
      showToast(
        "No questions to validate. Please add or import questions.",
        "error"
      );
      return;
    }
    const errors: string[] = [];
    questions.forEach((q, idx) => {
      const num = idx + 1;
      if (!q.textNp.trim() && !q.textEn.trim()) {
        errors.push(`Q${num}: Question stem is missing.`);
      }
      const emptyOpts = q.options.filter(
        (o) => !o.textEn.trim() && !o.textNp.trim()
      );
      if (emptyOpts.length > 0) {
        errors.push(`Q${num}: Empty option fields found.`);
      }
      if (!q.correctOptionId) {
        errors.push(`Q${num}: No correct answer selected.`);
      }
    });

    if (errors.length > 0) {
      showToast(`Validation: ${errors[0]}`, "error");
    } else {
      showToast("All validation checks passed successfully!", "success");
    }
  };

  const saveSetToDb = async (status: "Draft" | "Published") => {
    if (!metadata.title.trim()) {
      showToast("Please enter an Exam Title.", "error");
      setIsEditingMetadata(true);
      return;
    }
    if (!metadata.category.trim()) {
      showToast("Please select or enter a Subject Category.", "error");
      setIsEditingMetadata(true);
      return;
    }

    try {
      setIsSaving(true);
      const url = setId ? `/api/model-sets/${setId}` : "/api/model-sets";
      const method = setId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          metadata,
          questions,
          status,
          optionShuffling,
          antiCheat,
          immediateResults,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        showToast(json.error || "Failed to save model set to DB", "error");
        setIsSaving(false);
        return;
      }

      showToast(
        setId
          ? `Model Set ${
              status === "Published" ? "Updated & Published" : "Draft Saved"
            }!`
          : `Model Set ${
              status === "Published"
                ? "Published to Database"
                : "Saved as Draft"
            }!`,
        "success"
      );
      setTimeout(() => router.push("/model-sets"), 1200);
    } catch {
      showToast("Error saving to database", "error");
      setIsSaving(false);
    }
  };

  const handleSaveDraft = () => {
    saveSetToDb("Draft");
  };

  const handlePublish = () => {
    if (questions.length === 0) {
      showToast(
        "Cannot publish an empty model set. Please add questions first.",
        "error"
      );
      return;
    }
    const invalid = questions.some(
      (q) =>
        (!q.textNp.trim() && !q.textEn.trim()) ||
        q.options.some((o) => !o.textEn.trim() && !o.textNp.trim())
    );
    if (invalid) {
      showToast(
        "Cannot publish. Some questions have empty text or options.",
        "error"
      );
      return;
    }
    saveSetToDb("Published");
  };

  const activeQ =
    questions.find((q) => q.id === activeQuestion) || questions[0];
  const activeQIndex = questions.findIndex((q) => q.id === activeQuestion);

  const maxScore = questions.length * metadata.marking.positive;
  const minScore = questions.length * -metadata.marking.negative;

  return (
    <div className="flex h-screen overflow-hidden bg-canvas text-fg-primary">
      {/* Toast Alert */}
      {toast.type && (
        <div
          className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl border shadow-dropdown flex items-center gap-2 max-w-md text-xs font-semibold backdrop-blur-md ${
            toast.type === "success"
              ? "bg-success-soft border-success/30 text-success-fg"
              : "bg-danger-soft border-danger/30 text-danger-fg"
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

      {/* Center Workspace */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Top Studio Bar */}
        <header className="min-h-[64px] border-b border-border bg-surface/90 backdrop-blur-md flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-2.5 shrink-0 select-none">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/model-sets"
              className="flex items-center justify-center h-9 w-9 rounded-lg bg-subtle hover:bg-muted/70 text-fg-secondary hover:text-fg-primary transition-colors border border-border shrink-0"
              title="Back to Model Sets"
              aria-label="Back to Model Sets"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>

            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-fg-primary font-headline truncate max-w-[220px] sm:max-w-xs">
                  {metadata.title ||
                    (setId ? "Edit Model Set" : "Create New Model Set")}
                </span>
                <Badge variant={setId ? "brand" : "success"}>
                  {setId ? "Edit Mode" : "New Set"}
                </Badge>
              </div>
              <span className="text-xs text-fg-muted truncate">
                {metadata.category
                  ? `Subject: ${metadata.category}`
                  : "Define metadata and questions below"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setShowLivePreview(!showLivePreview)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors border ${
                showLivePreview
                  ? "bg-brand-soft border-brand/30 text-brand-fg"
                  : "bg-surface border-border text-fg-secondary hover:text-fg-primary hover:bg-subtle"
              }`}
              title={
                showLivePreview ? "Close Mobile Preview" : "Open Mobile Preview"
              }
            >
              <Smartphone className="h-4 w-4" />
              <span className="hidden sm:inline">Preview</span>
            </button>

            <div className="hidden sm:block h-5 w-px bg-border mx-1" />

            <Link
              href="/model-sets"
              className="px-3 py-2 text-xs font-semibold text-fg-secondary hover:text-fg-primary hover:bg-subtle rounded-lg transition-colors"
            >
              Cancel
            </Link>

            <button
              type="button"
              onClick={handleSaveDraft}
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-surface hover:bg-subtle border border-border-strong text-fg-primary rounded-lg text-xs font-semibold transition-colors disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              {setId ? "Save Changes" : "Save Draft"}
            </button>

            <button
              type="button"
              onClick={handlePublish}
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-all active:scale-[0.98] disabled:opacity-50"
            >
              <Rocket className="h-3.5 w-3.5" />
              {setId ? "Update & Publish" : "Publish Set"}
            </button>
          </div>
        </header>

        {/* Scrollable Builder Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 max-w-6xl mx-auto w-full pb-20 space-y-6">
          {/* Metadata Card */}
          <section className="bg-surface rounded-xl p-5 border border-border shadow-card">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-brand-soft text-brand-fg flex items-center justify-center shrink-0">
                  <SlidersHorizontal className="h-4 w-4" />
                </div>
                <h2 className="text-sm font-bold text-fg-primary font-headline">
                  Exam Information &amp; Marking Rules
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsEditingMetadata(!isEditingMetadata)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${
                  isEditingMetadata
                    ? "bg-brand border-brand text-white"
                    : "bg-subtle border-border text-fg-secondary hover:text-fg-primary hover:bg-muted/60"
                }`}
              >
                {isEditingMetadata ? (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" />
                    Collapse
                  </>
                ) : (
                  <>
                    <Pencil className="h-3.5 w-3.5" />
                    Edit Details
                  </>
                )}
              </button>
            </div>

            {isEditingMetadata ? (
              <div className="border-t border-border pt-4 mt-3">
                <ExamMetadataForm
                  metadata={metadata}
                  setMetadata={setMetadata}
                />
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="bg-subtle/70 p-3 rounded-lg border border-border">
                  <span className="text-[11px] font-medium text-fg-muted block mb-1">
                    Subject Category
                  </span>
                  <span className="text-xs font-semibold text-fg-primary truncate block">
                    {metadata.category || (
                      <span className="text-fg-muted italic font-normal">
                        Not Selected
                      </span>
                    )}
                  </span>
                </div>
                <div className="bg-subtle/70 p-3 rounded-lg border border-border">
                  <span className="text-[11px] font-medium text-fg-muted block mb-1">
                    Duration
                  </span>
                  <span className="text-xs font-semibold text-fg-primary tabular-nums block">
                    {metadata.duration} Minutes
                  </span>
                </div>
                <div className="bg-subtle/70 p-3 rounded-lg border border-border">
                  <span className="text-[11px] font-medium text-fg-muted block mb-1">
                    Marking (Correct)
                  </span>
                  <span className="text-xs font-bold text-success-fg tabular-nums block">
                    +{metadata.marking.positive} marks
                  </span>
                </div>
                <div className="bg-subtle/70 p-3 rounded-lg border border-border">
                  <span className="text-[11px] font-medium text-fg-muted block mb-1">
                    Marking (Negative)
                  </span>
                  <span className="text-xs font-bold text-danger-fg tabular-nums block">
                    -{metadata.marking.negative} marks
                  </span>
                </div>
              </div>
            )}
          </section>

          {/* Question Pipeline Section */}
          <section>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-brand-soft text-brand-fg flex items-center justify-center shrink-0">
                  <ListOrdered className="h-4 w-4" />
                </div>
                <h2 className="text-sm font-bold text-fg-primary font-headline">
                  Question Pipeline
                </h2>
                <Badge variant="brand">
                  {questions.length}{" "}
                  {questions.length === 1 ? "Question" : "Questions"}
                </Badge>
              </div>

              <button
                type="button"
                onClick={handleAppendQuestion}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-brand-soft hover:bg-brand text-brand-fg hover:text-white border border-brand/25 rounded-lg text-xs font-semibold transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Question
              </button>
            </div>

            {questions.length === 0 ? (
              <div className="bg-surface border-2 border-dashed border-border-strong rounded-xl p-10 flex flex-col items-center justify-center text-center">
                <div className="h-12 w-12 rounded-xl bg-brand-soft text-brand-fg flex items-center justify-center mb-4">
                  <HelpCircle className="h-6 w-6" />
                </div>
                <h3 className="text-base font-bold text-fg-primary font-headline mb-1.5">
                  No Questions in Pipeline
                </h3>
                <p className="text-xs text-fg-secondary max-w-md mb-6 leading-relaxed">
                  Start building your model set by creating a question or importing your question bank using JSON or CSV below.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleAppendQuestion}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg transition-colors shadow-sm"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Create Single Question
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setImportTab("paste");
                      loadSampleJson();
                      const element =
                        document.getElementById("importer-section");
                      element?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-subtle hover:bg-muted/70 border border-border text-fg-primary text-xs font-semibold rounded-lg transition-colors"
                  >
                    <Code2 className="h-4 w-4" />
                    Load JSON Sample
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {questions.map((q, index) => {
                  const isEditing = editingQuestion === q.id;
                  const isActive = activeQuestion === q.id;
                  const diffVariant =
                    q.difficulty === "Easy"
                      ? "success"
                      : q.difficulty === "Medium"
                      ? "warning"
                      : "danger";

                  return (
                    <div
                      key={q.id}
                      draggable={!isEditing}
                      onDragStart={(e) => handleDragStart(e, index)}
                      onDragOver={(e) => handleDragOver(e, index)}
                      onDrop={(e) => handleDrop(e, index)}
                      className={`transition-all duration-150 ${
                        draggedIndex === index ? "opacity-40 scale-[0.99]" : ""
                      }`}
                    >
                      {isEditing ? (
                        <QuestionBuilder
                          index={index}
                          question={q}
                          updateQuestion={(updatedQ) => {
                            const list = questions.map((item) =>
                              item.id === q.id ? updatedQ : item
                            );
                            setQuestions(list);
                          }}
                          deleteQuestion={() => handleDeleteQuestion(q.id)}
                          onClose={() => setEditingQuestion(null)}
                        />
                      ) : (
                        <div
                          onClick={() => setActiveQuestion(q.id)}
                          onDoubleClick={() => {
                            setActiveQuestion(q.id);
                            setEditingQuestion(q.id);
                          }}
                          className={`bg-surface rounded-xl p-4 border cursor-pointer transition-all group shadow-card ${
                            isActive
                              ? "border-brand ring-2 ring-brand/15"
                              : "border-border hover:border-border-strong"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-start gap-3 flex-1 min-w-0">
                              <GripVertical
                                className="h-4 w-4 text-fg-muted group-hover:text-brand-fg cursor-grab active:cursor-grabbing mt-1 shrink-0 transition-colors"
                                aria-label="Drag to reorder"
                              />

                              <Badge variant="brand" className="shrink-0 mt-0.5">
                                Q{(index + 1).toString().padStart(2, "0")}
                              </Badge>

                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-2 flex-wrap">
                                  <Badge variant={diffVariant}>
                                    {q.difficulty || "Easy"}
                                  </Badge>
                                  <Badge variant="neutral">
                                    {q.subject || "GENERAL"}
                                  </Badge>
                                  <span className="text-xs text-fg-muted">
                                    Ans:{" "}
                                    <span className="text-brand-fg font-bold">
                                      {q.correctOptionId}
                                    </span>
                                  </span>
                                </div>

                                <p className="text-sm font-semibold text-fg-primary leading-relaxed mb-1 font-nepali">
                                  {q.textNp || (
                                    <span className="text-fg-muted italic text-xs font-normal">
                                      नेपालीमा प्रश्न थपिएको छैन
                                    </span>
                                  )}
                                </p>
                                {q.textEn && (
                                  <p className="text-xs text-fg-secondary leading-relaxed italic mb-2">
                                    {q.textEn}
                                  </p>
                                )}

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 mt-2.5">
                                  {q.options.map((opt) => {
                                    const isCorrect =
                                      q.correctOptionId === opt.id;
                                    return (
                                      <div
                                        key={opt.id}
                                        className={`px-2.5 py-1.5 rounded-lg text-xs truncate flex items-center gap-1.5 border ${
                                          isCorrect
                                            ? "bg-success-soft border-success/35 text-success-fg font-semibold"
                                            : "bg-subtle/60 border-border text-fg-secondary"
                                        }`}
                                      >
                                        <span className="font-bold shrink-0">
                                          {opt.id}.
                                        </span>
                                        <span className="truncate font-nepali">
                                          {opt.textNp || opt.textEn || "..."}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>

                                {q.note && (
                                  <div className="mt-3 flex items-start gap-2 px-3 py-2 bg-warning-soft border border-warning/25 rounded-lg">
                                    <Lightbulb className="h-3.5 w-3.5 text-warning shrink-0 mt-0.5" />
                                    <p className="text-xs text-warning-fg font-nepali leading-relaxed line-clamp-2">
                                      {q.note}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </div>

                            <div
                              className="flex items-center gap-1 shrink-0"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveQuestion(q.id);
                                  setEditingQuestion(q.id);
                                }}
                                className="p-2 rounded-lg text-fg-muted hover:text-fg-primary hover:bg-subtle transition-colors"
                                title="Edit Question"
                                aria-label="Edit Question"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteQuestion(q.id);
                                }}
                                className="p-2 rounded-lg text-fg-muted hover:text-danger-fg hover:bg-danger-soft transition-colors"
                                title="Delete Question"
                                aria-label="Delete Question"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Bulk Question Importer */}
          <section
            id="importer-section"
            className="bg-surface rounded-xl p-5 sm:p-6 border border-border shadow-card"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-lg bg-brand-soft text-brand-fg flex items-center justify-center shrink-0">
                  <Code2 className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-fg-primary font-headline">
                    Bulk Question Importer
                  </h3>
                  <p className="text-xs text-fg-muted mt-0.5">
                    Import entire question sets instantly using JSON, CSV, or formatted text.
                  </p>
                </div>
              </div>

              <div className="flex bg-subtle p-1 rounded-xl border border-border">
                <button
                  type="button"
                  onClick={() => setImportTab("paste")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    importTab === "paste"
                      ? "bg-surface text-fg-primary shadow-card"
                      : "text-fg-muted hover:text-fg-primary"
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5" />
                  Paste JSON / Text
                </button>
                <button
                  type="button"
                  onClick={() => setImportTab("file")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    importTab === "file"
                      ? "bg-surface text-fg-primary shadow-card"
                      : "text-fg-muted hover:text-fg-primary"
                  }`}
                >
                  <FileUp className="h-3.5 w-3.5" />
                  Upload File
                </button>
              </div>
            </div>

            {importTab === "paste" ? (
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-fg-secondary font-medium">
                    Paste your JSON array or formatted questions below:
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={loadSampleJson}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-brand-soft border border-brand/20 text-brand-fg hover:bg-brand/15 transition-colors"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Load JSON Sample
                    </button>
                    <button
                      type="button"
                      onClick={handleFormatJson}
                      disabled={!pastedText.trim()}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-subtle border border-border text-fg-secondary hover:text-fg-primary disabled:opacity-40 transition-colors"
                    >
                      <AlignLeft className="h-3.5 w-3.5" />
                      Beautify
                    </button>
                  </div>
                </div>

                <textarea
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder={`[\n  {\n    "subject": "GENERAL",\n    "difficulty": "Easy",\n    "textNp": "नेपालको संविधान कहिले जारी भएको हो?",\n    "textEn": "When was the Constitution of Nepal promulgated?",\n    "options": [\n      { "id": "A", "textNp": "२०७२ असोज ३", "textEn": "2072 Ashoj 3" },\n      { "id": "B", "textNp": "२०७२ असोज ४", "textEn": "2072 Ashoj 4" },\n      { "id": "C", "textNp": "२०७२ असोज ५", "textEn": "2072 Ashoj 5" },\n      { "id": "D", "textNp": "२०७२ असोज ६", "textEn": "2072 Ashoj 6" }\n    ],\n    "correctOptionId": "A"\n  }\n]`}
                  className="w-full h-52 bg-subtle/50 border border-border-strong rounded-xl p-3.5 text-xs text-fg-primary font-mono leading-relaxed placeholder:text-fg-muted resize-y transition-all"
                />

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => setPastedText("")}
                    disabled={!pastedText}
                    className="px-3 py-1.5 text-xs font-semibold text-fg-muted hover:text-fg-primary disabled:opacity-30 transition-colors"
                  >
                    Clear Editor
                  </button>

                  <button
                    type="button"
                    onClick={handlePasteImport}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand hover:bg-brand-hover text-white text-xs font-semibold rounded-lg transition-colors shadow-sm"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Parse &amp; Import Questions
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    if (e.dataTransfer.files?.[0])
                      handleFileUpload(e.dataTransfer.files[0]);
                  }}
                  className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all ${
                    isDragging
                      ? "border-brand bg-brand-soft/60"
                      : "border-border-strong hover:border-brand/60 hover:bg-subtle/50"
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept=".json,.csv,.txt"
                    onChange={(e) => {
                      if (e.target.files?.[0])
                        handleFileUpload(e.target.files[0]);
                    }}
                  />
                  <div className="h-12 w-12 rounded-xl bg-brand-soft flex items-center justify-center text-brand-fg mb-3">
                    <FileUp className="h-6 w-6" />
                  </div>
                  <p className="text-sm text-fg-primary font-semibold mb-1">
                    Click to browse or drag &amp; drop file here
                  </p>
                  <p className="text-xs text-fg-muted">
                    Accepts JSON, CSV, and formatted Text (up to 10MB)
                  </p>
                </div>

                <div className="flex flex-wrap justify-between items-center gap-2 mt-4 pt-4 border-t border-border">
                  <span className="text-xs text-fg-muted">
                    Download standard templates:
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={downloadJSONTemplate}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-soft border border-brand/20 text-xs font-semibold text-brand-fg hover:bg-brand/15 transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                      JSON Template (Recommended)
                    </button>
                    <button
                      type="button"
                      onClick={downloadCSVTemplate}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-subtle border border-border text-xs font-semibold text-fg-secondary hover:text-fg-primary transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                      CSV Template
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Right Pane: Live Preview & Calculations */}
      {showLivePreview && (
        <aside className="w-[320px] bg-surface border-l border-border flex flex-col h-full overflow-hidden shrink-0">
          <div className="h-16 border-b border-border px-5 flex items-center justify-between shrink-0 select-none">
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-brand-fg" />
              <h3 className="text-xs font-bold text-fg-primary uppercase tracking-wider">
                Live Preview
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowLivePreview(false)}
              className="p-1.5 rounded-lg text-fg-muted hover:text-fg-primary hover:bg-subtle transition-colors"
              title="Close Preview"
              aria-label="Close Preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-5 flex flex-col gap-5">
            {/* Phone Frame */}
            <div className="bg-canvas rounded-2xl border border-border overflow-hidden shadow-card">
              <div className="px-3.5 pt-3 pb-2 flex items-center justify-between border-b border-border bg-surface">
                <span className="text-xs font-bold text-brand-fg tabular-nums">
                  Q
                  {activeQIndex !== -1
                    ? (activeQIndex + 1).toString().padStart(2, "0")
                    : "01"}{" "}
                  / {questions.length.toString().padStart(2, "0")}
                </span>
                <span className="text-xs font-bold text-danger-fg tabular-nums">
                  {metadata.duration}:00
                </span>
              </div>

              <div className="p-4">
                {activeQ ? (
                  <>
                    <p className="text-sm font-semibold text-fg-primary leading-relaxed font-nepali mb-1">
                      {activeQ.textNp || (
                        <span className="text-fg-muted italic font-normal text-xs">
                          नेपालीमा प्रश्न राखिएको छैन
                        </span>
                      )}
                    </p>
                    {activeQ.textEn && (
                      <p className="text-xs text-fg-secondary leading-relaxed italic mb-3">
                        {activeQ.textEn}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="text-xs text-fg-muted italic py-4 text-center">
                    No question added yet.
                  </p>
                )}

                <div className="flex flex-col gap-2 mt-2">
                  {(activeQ?.options || []).map((opt) => {
                    const isCorrect = activeQ.correctOptionId === opt.id;
                    return (
                      <div
                        key={opt.id}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all ${
                          isCorrect
                            ? "bg-brand-soft border-brand text-brand-fg"
                            : "bg-surface border-border text-fg-secondary"
                        }`}
                      >
                        <span className="font-bold shrink-0">{opt.id}</span>
                        <div className="flex-1 flex flex-col min-w-0">
                          <span className="font-nepali truncate">
                            {opt.textNp || "..."}
                          </span>
                          {opt.textEn && (
                            <span className="text-[11px] opacity-80 truncate">
                              {opt.textEn}
                            </span>
                          )}
                        </div>
                        {isCorrect && (
                          <Check className="h-3.5 w-3.5 text-brand-fg shrink-0" />
                        )}
                      </div>
                    );
                  })}

                  {activeQ?.note && (
                    <div className="mt-2 flex items-start gap-1.5 p-2.5 bg-warning-soft border border-warning/25 rounded-lg">
                      <Lightbulb className="h-3.5 w-3.5 text-warning shrink-0 mt-0.5" />
                      <p className="text-xs text-warning-fg font-nepali leading-relaxed">
                        {activeQ.note}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Score Estimates */}
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-fg-muted mb-2.5">
                Score Estimates
              </h4>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-success-soft border border-success/20 rounded-xl p-3 flex flex-col items-center">
                  <span className="text-[11px] font-semibold text-success-fg mb-0.5">
                    Max Score
                  </span>
                  <span className="text-lg font-bold text-success-fg tabular-nums">
                    +{maxScore.toFixed(1)}
                  </span>
                </div>
                <div className="bg-danger-soft border border-danger/20 rounded-xl p-3 flex flex-col items-center">
                  <span className="text-[11px] font-semibold text-danger-fg mb-0.5">
                    Min Score
                  </span>
                  <span className="text-lg font-bold text-danger-fg tabular-nums">
                    -{Math.abs(minScore).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Configurations */}
            <div className="flex flex-col gap-2.5 pt-2 border-t border-border">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                Exam Features
              </h4>
              <div className="flex flex-col gap-2.5 bg-subtle/60 p-3.5 rounded-xl border border-border">
                {[
                  {
                    label: "Option Shuffling",
                    value: optionShuffling,
                    toggle: () => setOptionShuffling(!optionShuffling),
                  },
                  {
                    label: "Anti-Cheat Mode",
                    value: antiCheat,
                    toggle: () => setAntiCheat(!antiCheat),
                  },
                  {
                    label: "Immediate Results",
                    value: immediateResults,
                    toggle: () => setImmediateResults(!immediateResults),
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between"
                  >
                    <span className="text-xs text-fg-primary font-medium">
                      {item.label}
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={item.value}
                      aria-label={item.label}
                      onClick={item.toggle}
                      className={`w-9 h-5 rounded-full relative transition-colors ${
                        item.value ? "bg-brand" : "bg-muted"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 h-4 w-4 bg-white rounded-full shadow-sm transition-transform ${
                          item.value ? "translate-x-4 left-0.5" : "left-0.5"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleValidate}
              className="w-full py-2.5 bg-subtle hover:bg-muted/70 border border-border text-xs font-semibold text-fg-primary rounded-lg transition-colors mt-auto"
            >
              Validate All Questions
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}

export default function CreateModelSet() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center bg-canvas">
          <Loader2 className="h-8 w-8 text-brand animate-spin" />
        </div>
      }
    >
      <CreateModelSetForm />
    </Suspense>
  );
}
