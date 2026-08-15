"use client";

import { useState } from "react";
import { Copy, Check, Wand2, ArrowRight } from "lucide-react";
import { ImprovementItem } from "@/types/analysis";

export default function ResumeImprovement({
  improvements,
}: {
  improvements: ImprovementItem[];
}) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  async function handleCopy(text: string, index: number) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex((cur) => (cur === index ? null : cur)), 1800);
    } catch {
      // clipboard API can fail in insecure contexts -- fail silently, button just won't confirm
    }
  }

  if (improvements.length === 0) return null;

  return (
    <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
      <div className="flex items-center gap-2">
        <Wand2 size={18} className="text-primary" />
        <h3 className="font-display text-lg font-bold text-ink">
          Improve My Resume
        </h3>
      </div>
      <p className="mt-1 text-sm text-muted">
        AI-rewritten bullet points, tailored to this job description.
      </p>

      <div className="mt-5 space-y-5">
        {improvements.map((item, i) => (
          <div
            key={i}
            className="rounded-lg border border-line bg-canvas p-4"
          >
            <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-signal-bad">
                  Current
                </p>
                <p className="mt-1 text-sm text-ink/70 line-through decoration-signal-bad/40">
                  {item.current}
                </p>
              </div>
              <ArrowRight
                size={18}
                className="mx-auto hidden text-muted md:block"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-signal-good">
                  Improved
                </p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {item.improved}
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
              <p className="text-xs text-muted">{item.reason}</p>
              <button
                onClick={() => handleCopy(item.improved, i)}
                className="focus-ring flex shrink-0 items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink transition hover:border-primary hover:text-primary"
              >
                {copiedIndex === i ? (
                  <>
                    <Check size={13} className="text-signal-good" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
