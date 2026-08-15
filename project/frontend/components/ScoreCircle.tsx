import { scoreLabel, scoreTone } from "@/lib/utils";

const TONE_COLOR: Record<string, string> = {
  good: "#0FA968",
  warn: "#D97706",
  bad: "#DC4545",
};

export default function ScoreCircle({
  score,
  size = 168,
}: {
  score: number;
  size?: number;
}) {
  const tone = scoreTone(score);
  const color = TONE_COLOR[tone];
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div
      className="flex flex-col items-center justify-center"
      role="img"
      aria-label={`Overall score ${score} out of 100, ${scoreLabel(score)}`}
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E4E6EF"
            strokeWidth={12}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1s ease-out" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-4xl font-bold tabular-nums text-ink">
            {score}
          </span>
          <span className="text-xs text-muted">/ 100</span>
        </div>
      </div>
      <span
        className="mt-3 rounded-full px-3 py-1 text-sm font-bold"
        style={{
          color,
          backgroundColor:
            tone === "good" ? "#E7F8F0" : tone === "warn" ? "#FDF3E3" : "#FCEAEA",
        }}
      >
        {scoreLabel(score)}
      </span>
    </div>
  );
}
