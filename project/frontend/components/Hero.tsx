import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="scan-field absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="animate-fadeUp">
          <span className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary-light px-3 py-1 text-xs font-semibold text-primary-dark">
            <Sparkles size={13} />
            AI-powered resume intelligence
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Turn Your Resume Into Your{" "}
            <span className="text-primary">Competitive Advantage</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Paste a job description, upload your resume, and get an instant
            ATS score, skill-gap breakdown, rewritten bullet points, and a
            tailored interview prep kit &mdash; all in under a minute.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/analyzer"
              className="focus-ring group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-base font-semibold text-white shadow-pop transition hover:bg-primary-dark"
            >
              Analyze My Resume
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-0.5"
              />
            </Link>
            <span className="text-sm text-muted">
              No account needed &middot; Works in Demo Mode
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm animate-fadeUp [animation-delay:120ms]">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 shadow-card">
            <div
              className="pointer-events-none absolute inset-x-0 h-24 bg-gradient-to-b from-primary/15 to-transparent animate-scan"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                Overall Score
              </span>
              <span className="rounded-full bg-signal-goodBg px-2.5 py-1 text-xs font-bold text-signal-good">
                Strong Match
              </span>
            </div>
            <div className="mt-6 flex items-end gap-2">
              <span className="font-mono text-6xl font-bold tabular-nums text-ink">
                87
              </span>
              <span className="mb-2 text-lg text-muted">/100</span>
            </div>
            <div className="mt-6 space-y-3">
              {[
                ["ATS Score", 91],
                ["Skills Match", 82],
                ["Experience Match", 88],
              ].map(([label, val]) => (
                <div key={label as string}>
                  <div className="mb-1 flex justify-between text-xs font-medium text-muted">
                    <span>{label}</span>
                    <span className="font-mono text-ink">{val}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${val}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
