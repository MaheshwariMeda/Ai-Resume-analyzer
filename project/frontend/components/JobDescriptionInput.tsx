"use client";

import { ClipboardList } from "lucide-react";

export default function JobDescriptionInput({
  value,
  onChange,
  jobTitle,
  onJobTitleChange,
  onUseSample,
}: {
  value: string;
  onChange: (v: string) => void;
  jobTitle: string;
  onJobTitleChange: (v: string) => void;
  onUseSample: () => void;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-bold text-ink">
          Job Description
        </h3>
        <button
          type="button"
          onClick={onUseSample}
          className="focus-ring text-xs font-semibold text-primary hover:underline"
        >
          Use sample job
        </button>
      </div>

      <label htmlFor="job-title" className="sr-only">
        Job title
      </label>
      <input
        id="job-title"
        type="text"
        value={jobTitle}
        onChange={(e) => onJobTitleChange(e.target.value)}
        placeholder="Job title (optional) e.g. Full Stack Developer"
        className="focus-ring mt-4 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted"
      />

      <label htmlFor="job-description" className="sr-only">
        Job description
      </label>
      <div className="relative mt-3">
        <ClipboardList
          size={16}
          className="pointer-events-none absolute left-3.5 top-3.5 text-muted"
        />
        <textarea
          id="job-description"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={12}
          placeholder="Paste the full job description here..."
          className="focus-ring w-full resize-y rounded-lg border border-line bg-canvas py-3 pl-10 pr-3.5 text-sm leading-relaxed text-ink placeholder:text-muted"
        />
      </div>
      <p className="mt-2 text-right text-xs text-muted">
        {value.length.toLocaleString()} characters
      </p>
    </div>
  );
}
