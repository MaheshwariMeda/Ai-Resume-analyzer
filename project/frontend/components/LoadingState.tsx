"use client";

import { useEffect, useState } from "react";
import { ScanLine } from "lucide-react";

const STAGES = [
  "Reading your resume...",
  "Comparing your skills...",
  "Analyzing job requirements...",
  "Preparing your personalized recommendations...",
];

export default function LoadingState() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStage((s) => Math.min(s + 1, STAGES.length - 1));
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-line bg-surface px-6 py-20 text-center shadow-card">
      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary-light">
        <ScanLine size={28} className="text-primary" />
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
      </div>
      <p className="mt-6 font-display text-lg font-bold text-ink">
        {STAGES[stage]}
      </p>
      <div className="mt-5 flex gap-2">
        {STAGES.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 w-8 rounded-full transition-colors ${
              i <= stage ? "bg-primary" : "bg-line"
            }`}
          />
        ))}
      </div>
      <p className="mt-4 max-w-xs text-sm text-muted">
        This usually takes 10&ndash;30 seconds.
      </p>
    </div>
  );
}
