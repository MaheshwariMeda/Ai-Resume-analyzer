import SkillBadge from "./SkillBadge";

export default function SkillsSection({
  matching,
  missing,
}: {
  matching: string[];
  missing: string[];
}) {
  return (
    <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
      <h3 className="font-display text-lg font-bold text-ink">Skills Match</h3>
      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Matching skills ({matching.length})
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {matching.length === 0 && (
            <p className="text-sm text-muted">No direct skill matches found.</p>
          )}
          {matching.map((s) => (
            <SkillBadge key={s} label={s} variant="match" />
          ))}
        </div>
      </div>
      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">
          Missing skills ({missing.length})
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {missing.length === 0 && (
            <p className="text-sm text-muted">
              No obvious skill gaps &mdash; nice work.
            </p>
          )}
          {missing.map((s) => (
            <SkillBadge key={s} label={s} variant="missing" />
          ))}
        </div>
      </div>
    </div>
  );
}
