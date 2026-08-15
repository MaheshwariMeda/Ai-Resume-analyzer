"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoadingState from "@/components/LoadingState";
import ErrorMessage from "@/components/ErrorMessage";
import AnalysisResults from "@/components/AnalysisResults";
import { fetchHistoryItem } from "@/lib/api";
import { AnalyzeResponse } from "@/types/analysis";

export default function AnalysisDetailPage() {
  const params = useParams<{ id: string }>();
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [error, setError] = useState("");

  async function load() {
    setError("");
    setResult(null);
    try {
      const data = await fetchHistoryItem(params.id);
      setResult(data);
    } catch (err: any) {
      setError(err?.message || "Couldn't load this analysis.");
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-5 py-10">
          <Link
            href="/history"
            className="focus-ring mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft size={15} />
            Back to history
          </Link>

          {!result && !error && <LoadingState />}
          {error && <ErrorMessage message={error} onRetry={load} />}
          {result && <AnalysisResults result={result} />}
        </div>
      </main>
      <Footer />
    </div>
  );
}
