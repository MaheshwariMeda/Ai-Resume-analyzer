import Link from "next/link";
import { ScanLine, History } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/80 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"
      >
        <Link
          href="/"
          className="focus-ring flex items-center gap-2 rounded-md"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
            <ScanLine className="h-4.5 w-4.5" size={18} strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            Scanpath
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/history"
            className="focus-ring hidden items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted transition hover:text-ink sm:flex"
          >
            <History size={16} />
            History
          </Link>
          <Link
            href="/analyzer"
            className="focus-ring rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-pop transition hover:bg-primary-dark"
          >
            Analyze My Resume
          </Link>
        </div>
      </nav>
    </header>
  );
}
