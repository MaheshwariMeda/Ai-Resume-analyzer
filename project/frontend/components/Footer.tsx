import Link from "next/link";
import { ScanLine } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-white">
              <ScanLine size={14} strokeWidth={2.5} />
            </span>
            <span className="font-display text-sm font-bold text-ink">
              Scanpath
            </span>
          </div>
          <div className="flex gap-6 text-sm text-muted">
            <Link href="/" className="focus-ring rounded hover:text-ink">
              Home
            </Link>
            <Link
              href="/analyzer"
              className="focus-ring rounded hover:text-ink"
            >
              Analyzer
            </Link>
            <Link
              href="/history"
              className="focus-ring rounded hover:text-ink"
            >
              History
            </Link>
          </div>
        </div>
        <p className="mt-6 text-xs text-muted">
          Built as a portfolio project. Resume data stays on your own machine
          when run locally in Demo Mode.
        </p>
      </div>
    </footer>
  );
}
