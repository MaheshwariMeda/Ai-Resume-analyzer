import { LucideIcon } from "lucide-react";
import { scoreTone } from "@/lib/utils";

const TONE_BAR: Record<string, string> = {
  good: "bg-signal-good",
  warn: "bg-signal-warn",
  bad: "bg-signal-bad",
};

export default function ScoreCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: number;
  icon: LucideIcon;
}) {
  const tone = scoreTone(value);
  return (
    <div className="rounded-xl border border-line bg-surface p-4 shadow-card">
      <div className="flex items-center gap-2 text-muted">
        <Icon size={16} />
        <span className="text-xs font-semibold uppercase tracking-wide">
          {label}
        </span>
      </div>
      <div className="mt-2 font-mono text-2xl font-bold text-ink">
        {value}
        <span className="text-sm font-normal text-muted">%</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line">
        <div
          className={`h-full rounded-full ${TONE_BAR[tone]}`}
          style={{ width: `${value}%`, transition: "width 0.8s ease-out" }}
        />
      </div>
    </div>
  );
}
