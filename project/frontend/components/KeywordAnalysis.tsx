import { Tags, Briefcase, GraduationCap } from "lucide-react";

export default function KeywordAnalysis({
  keywordsFound,
  keywordsMissing,
  coverage,
  experienceMatch,
  educationMatch,
}: {
  keywordsFound: string[];
  keywordsMissing: string[];
  coverage: number;
  experienceMatch: string;
  educationMatch: string;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tags size={18} className="text-primary" />
            <h3 className="font-display text-lg font-bold text-ink">
              Keyword Analysis
            </h3>
          </div>
          <span className="font-mono text-sm font-bold text-primary">
            {coverage}% coverage
          </span>
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${coverage}%` }}
          />
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Found
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {keywordsFound.map((k) => (
                <span
                  key={k}
                  className="rounded-md bg-primary-light px-2 py-1 text-xs font-medium text-primary-dark"
                >
                  {k}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              Missing
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {keywordsMissing.map((k) => (
                <span
                  key={k}
                  className="rounded-md bg-canvas px-2 py-1 text-xs font-medium text-muted"
                >
                  {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
          <div className="flex items-center gap-2">
            <Briefcase size={18} className="text-primary" />
            <h3 className="font-display text-base font-bold text-ink">
              Experience Match
            </h3>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            {experienceMatch}
          </p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
          <div className="flex items-center gap-2">
            <GraduationCap size={18} className="text-primary" />
            <h3 className="font-display text-base font-bold text-ink">
              Education Match
            </h3>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            {educationMatch}
          </p>
        </div>
      </div>
    </div>
  );
}
