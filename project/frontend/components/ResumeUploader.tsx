"use client";

import { useCallback, useRef, useState } from "react";
import { UploadCloud, FileText, X } from "lucide-react";
import { formatBytes, cx } from "@/lib/utils";

const MAX_SIZE_BYTES = 5 * 1024 * 1024; // keep in sync with backend MAX_PDF_SIZE_MB

export default function ResumeUploader({
  file,
  onChange,
  error,
}: {
  file: File | null;
  onChange: (file: File | null, error?: string) => void;
  error?: string;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateAndSet = useCallback(
    (candidate: File | undefined | null) => {
      if (!candidate) return;
      if (candidate.type !== "application/pdf" && !candidate.name.toLowerCase().endsWith(".pdf")) {
        onChange(null, "Please upload a PDF file.");
        return;
      }
      if (candidate.size > MAX_SIZE_BYTES) {
        onChange(null, "File is too large. Maximum size is 5MB.");
        return;
      }
      onChange(candidate);
    },
    [onChange]
  );

  return (
    <div className="rounded-xl border border-line bg-surface p-6 shadow-card">
      <h3 className="font-display text-lg font-bold text-ink">Upload Resume</h3>
      <p className="mt-1 text-sm text-muted">PDF only, up to 5MB.</p>

      {!file ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            validateAndSet(e.dataTransfer.files?.[0]);
          }}
          className={cx(
            "mt-4 flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-12 text-center transition",
            isDragging
              ? "border-primary bg-primary-light"
              : "border-line bg-canvas hover:border-primary/50"
          )}
        >
          <UploadCloud
            size={32}
            className={isDragging ? "text-primary" : "text-muted"}
          />
          <p className="mt-3 text-sm font-medium text-ink">
            Drag and drop your resume here
          </p>
          <p className="mt-1 text-xs text-muted">or</p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="focus-ring mt-3 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink transition hover:border-primary hover:text-primary"
          >
            Browse files
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="hidden"
            aria-label="Upload resume PDF"
            onChange={(e) => validateAndSet(e.target.files?.[0])}
          />
        </div>
      ) : (
        <div className="mt-4 flex items-center justify-between rounded-xl border border-line bg-canvas px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
              <FileText size={18} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-ink">
                {file.name}
              </p>
              <p className="text-xs text-muted">{formatBytes(file.size)}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label="Remove file"
            className="focus-ring rounded-md p-1.5 text-muted transition hover:bg-signal-badBg hover:text-signal-bad"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {error && (
        <p className="mt-3 text-sm font-medium text-signal-bad" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
