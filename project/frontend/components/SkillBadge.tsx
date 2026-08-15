import { Check, X } from "lucide-react";
import { cx } from "@/lib/utils";

export default function SkillBadge({
  label,
  variant,
}: {
  label: string;
  variant: "match" | "missing";
}) {
  const isMatch = variant === "match";
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium",
        isMatch
          ? "border-signal-good/25 bg-signal-goodBg text-signal-good"
          : "border-signal-bad/25 bg-signal-badBg text-signal-bad"
      )}
    >
      {isMatch ? <Check size={13} /> : <X size={13} />}
      {label}
    </span>
  );
}
