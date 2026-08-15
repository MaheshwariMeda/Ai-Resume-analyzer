import { AlertCircle, RotateCcw } from "lucide-react";

export default function ErrorMessage({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-xl border border-signal-bad/25 bg-signal-badBg px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <AlertCircle size={20} className="mt-0.5 shrink-0 text-signal-bad" />
        <p className="text-sm font-medium text-signal-bad">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="focus-ring flex shrink-0 items-center gap-1.5 rounded-md border border-signal-bad/30 bg-surface px-3 py-1.5 text-xs font-semibold text-signal-bad transition hover:bg-signal-bad hover:text-white"
        >
          <RotateCcw size={13} />
          Try again
        </button>
      )}
    </div>
  );
}
