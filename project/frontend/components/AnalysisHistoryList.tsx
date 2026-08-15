"use client";

import Link from "next/link";
import { Eye, Trash2, FileText } from "lucide-react";
import { HistoryItem } from "@/types/analysis";
import { formatDate, scoreTone, cx } from "@/lib/utils";

const TONE_TEXT: Record<string, string> = {
  good: "text-signal-good",
  warn: "text-signal-warn",
  bad: "text-signal-bad",
};

export default function AnalysisHistoryList({
  items,
  onDelete,
}: {
  items: HistoryItem[];
  onDelete: (id: string) => void;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
      <div className="hidden grid-cols-[1fr_auto_auto_auto_auto] gap-4 border-b border-line bg-canvas px-5 py-3 text-xs font-semibold uppercase tracking-wide text-muted sm:grid">
        <span>Resume / Job</span>
        <span>ATS Score</span>
        <span>Match</span>
        <span>Date</span>
        <span className="text-right">Actions</span>
      </div>
      <ul>
        {items.map((item) => (
          <li
            key={item.id}
            className="grid grid-cols-1 gap-3 border-b border-line px-5 py-4 last:border-b-0 sm:grid-cols-[1fr_auto_auto_auto_auto] sm:items-center sm:gap-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
                <FileText size={16} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">
                  {item.job_title || "Untitled role"}
                </p>
                <p className="truncate text-xs text-muted">
                  {item.resume_filename}
                </p>
              </div>
            </div>
            <span
              className={cx(
                "font-mono text-sm font-bold",
                TONE_TEXT[scoreTone(item.overall_score)]
              )}
            >
              {item.overall_score}/100
            </span>
            <span className="font-mono text-sm text-ink">
              {item.match_percentage}%
            </span>
            <span className="text-sm text-muted">
              {formatDate(item.created_at)}
            </span>
            <div className="flex justify-end gap-2">
              <Link
                href={`/analysis/${item.id}`}
                aria-label="View analysis"
                className="focus-ring flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-primary hover:text-primary"
              >
                <Eye size={13} />
                View
              </Link>
              <button
                onClick={() => onDelete(item.id)}
                aria-label="Delete analysis"
                className="focus-ring flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-signal-bad hover:text-signal-bad"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
