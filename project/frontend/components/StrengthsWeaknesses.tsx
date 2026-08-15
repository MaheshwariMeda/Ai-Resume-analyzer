import { ThumbsUp, AlertTriangle } from "lucide-react";

export default function StrengthsWeaknesses({
  strengths,
  weaknesses,
}: {
  strengths: string[];
  weaknesses: string[];
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
        <div className="flex items-center gap-2">
          <ThumbsUp size={18} className="text-signal-good" />
          <h3 className="font-display text-lg font-bold text-ink">Strengths</h3>
        </div>
        <ul className="mt-4 space-y-2.5">
          {strengths.map((s, i) => (
            <li key={i} className="flex gap-2 text-sm text-ink/80">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-good" />
              {s}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
        <div className="flex items-center gap-2">
          <AlertTriangle size={18} className="text-signal-warn" />
          <h3 className="font-display text-lg font-bold text-ink">
            Areas to Improve
          </h3>
        </div>
        <ul className="mt-4 space-y-2.5">
          {weaknesses.map((s, i) => (
            <li key={i} className="flex gap-2 text-sm text-ink/80">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-warn" />
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
