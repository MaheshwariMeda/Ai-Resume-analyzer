"use client";

import { useState } from "react";
import { ChevronDown, MessagesSquare } from "lucide-react";
import { InterviewQuestion } from "@/types/analysis";
import { cx } from "@/lib/utils";

const CATEGORY_LABEL: Record<string, string> = {
  technical: "Technical Questions",
  project: "Project Questions",
  behavioral: "Behavioral Questions",
  job_specific: "Job-Specific Questions",
};

const DIFFICULTY_COLOR: Record<string, string> = {
  Easy: "text-signal-good bg-signal-goodBg",
  Medium: "text-signal-warn bg-signal-warnBg",
  Hard: "text-signal-bad bg-signal-badBg",
};

function QuestionRow({ q, id }: { q: InterviewQuestion; id: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-lg border border-line bg-canvas">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        className="focus-ring flex w-full items-center justify-between gap-3 rounded-lg px-4 py-3 text-left"
      >
        <span className="text-sm font-medium text-ink">{q.question}</span>
        <span className="flex shrink-0 items-center gap-2">
          <span
            className={cx(
              "rounded-full px-2 py-0.5 text-[11px] font-bold",
              DIFFICULTY_COLOR[q.difficulty] ?? "bg-line text-muted"
            )}
          >
            {q.difficulty}
          </span>
          <ChevronDown
            size={16}
            className={cx(
              "text-muted transition-transform",
              open && "rotate-180"
            )}
          />
        </span>
      </button>
      {open && (
        <div id={id} className="border-t border-line px-4 py-3 text-sm">
          <p className="font-semibold text-ink">Suggested approach</p>
          <p className="mt-1 leading-relaxed text-ink/80">
            {q.suggested_answer}
          </p>
          {q.key_points.length > 0 && (
            <>
              <p className="mt-3 font-semibold text-ink">Key points to mention</p>
              <ul className="mt-1 space-y-1">
                {q.key_points.map((k, i) => (
                  <li key={i} className="flex gap-2 text-ink/80">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {k}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default function InterviewQuestions({
  questions,
}: {
  questions: InterviewQuestion[];
}) {
  const [activeTab, setActiveTab] = useState<string>("technical");
  const categories = ["technical", "project", "behavioral", "job_specific"];
  const grouped = categories.map((c) => ({
    key: c,
    items: questions.filter((q) => q.category === c),
  }));

  if (questions.length === 0) return null;

  return (
    <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
      <div className="flex items-center gap-2">
        <MessagesSquare size={18} className="text-primary" />
        <h3 className="font-display text-lg font-bold text-ink">
          AI Interview Preparation
        </h3>
      </div>

      <div
        role="tablist"
        aria-label="Interview question categories"
        className="mt-4 flex flex-wrap gap-2 border-b border-line pb-3"
      >
        {grouped.map(({ key, items }) => (
          <button
            key={key}
            role="tab"
            aria-selected={activeTab === key}
            onClick={() => setActiveTab(key)}
            className={cx(
              "focus-ring rounded-md px-3 py-1.5 text-sm font-semibold transition",
              activeTab === key
                ? "bg-primary text-white"
                : "bg-canvas text-muted hover:text-ink"
            )}
          >
            {CATEGORY_LABEL[key]} ({items.length})
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-2.5">
        {grouped
          .find((g) => g.key === activeTab)
          ?.items.map((q, i) => (
            <QuestionRow key={i} q={q} id={`${activeTab}-${i}`} />
          ))}
      </div>
    </div>
  );
}
