"use client";

import { useEffect, useState } from "react";
import { History as HistoryIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnalysisHistoryList from "@/components/AnalysisHistoryList";
import EmptyState from "@/components/EmptyState";
import ErrorMessage from "@/components/ErrorMessage";
import { fetchHistory, deleteHistoryItem } from "@/lib/api";
import { HistoryItem } from "@/types/analysis";

export default function HistoryPage() {
  const [items, setItems] = useState<HistoryItem[] | null>(null);
  const [error, setError] = useState("");

  async function load() {
    setError("");
    try {
      const data = await fetchHistory();
      setItems(data);
    } catch (err: any) {
      setError(err?.message || "Couldn't load your analysis history.");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id: string) {
    const prev = items;
    setItems((cur) => cur?.filter((i) => i.id !== id) ?? null);
    try {
      await deleteHistoryItem(id);
    } catch (err: any) {
      setItems(prev ?? null);
      setError(err?.message || "Couldn't delete that analysis.");
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-5 py-10">
          <div className="mb-8 flex items-center gap-2">
            <HistoryIcon size={22} className="text-primary" />
            <h1 className="font-display text-3xl font-bold text-ink">
              Analysis History
            </h1>
          </div>

          {error && (
            <div className="mb-6">
              <ErrorMessage message={error} onRetry={load} />
            </div>
          )}

          {items === null && !error && (
            <p className="text-sm text-muted">Loading your history...</p>
          )}

          {items && items.length === 0 && (
            <EmptyState
              icon={HistoryIcon}
              title="No analyses yet"
              description="Run your first resume analysis to see it appear here."
              actionLabel="Analyze My Resume"
              actionHref="/analyzer"
            />
          )}

          {items && items.length > 0 && (
            <AnalysisHistoryList items={items} onDelete={handleDelete} />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
