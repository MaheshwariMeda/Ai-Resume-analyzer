"use client";

import { Download, FileText } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function TailoredResume({
  tailoredResume,
  filename,
}: {
  tailoredResume?: string;
  filename: string;
}) {
  if (!tailoredResume) return null;

  const handleDownload = () => {
    const blob = new Blob([tailoredResume], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Tailored_${filename.replace(".pdf", "")}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-xl border border-line bg-surface p-6 shadow-card sm:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FileText size={20} />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-ink">
              Your Tailored Resume
            </h2>
            <p className="text-sm text-muted">
              Auto-generated resume incorporating missing skills and improvements.
            </p>
          </div>
        </div>
        <button
          onClick={handleDownload}
          className="focus-ring flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90"
        >
          <Download size={16} />
          Download (.md)
        </button>
      </div>
      <div className="prose prose-sm max-w-none rounded-lg border border-line bg-canvas p-6 text-ink/80 prose-headings:text-ink prose-strong:text-ink">
        <ReactMarkdown>{tailoredResume}</ReactMarkdown>
      </div>
    </div>
  );
}
