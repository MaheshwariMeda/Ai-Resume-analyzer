"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ResumeUploader from "@/components/ResumeUploader";
import JobDescriptionInput from "@/components/JobDescriptionInput";
import LoadingState from "@/components/LoadingState";
import ErrorMessage from "@/components/ErrorMessage";
import AnalysisResults from "@/components/AnalysisResults";
import { analyzeResume } from "@/lib/api";
import { AnalyzeResponse } from "@/types/analysis";
import { SAMPLE_JOB_DESCRIPTION } from "@/lib/sampleData";

type Status = "idle" | "loading" | "error" | "success";

export default function AnalyzerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | undefined>();
  const [jobDescription, setJobDescription] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [result, setResult] = useState<AnalyzeResponse | null>(null);

  const canAnalyze = !!file && jobDescription.trim().length > 0 && status !== "loading";

  async function handleAnalyze() {
    if (!file) {
      setFileError("Please upload your resume first.");
      return;
    }
    if (!jobDescription.trim()) return;

    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await analyzeResume(file, jobDescription, jobTitle);
      setResult(res);
      setStatus("success");
    } catch (err: any) {
      setErrorMsg(err?.message || "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-5 py-10">
          <div className="mb-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-light px-3 py-1 text-xs font-semibold text-primary-dark">
              <Sparkles size={13} />
              AI Resume Analyzer
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold text-ink">
              Analyze your resume
            </h1>
            <p className="mt-1 text-muted">
              Upload your resume and paste a job description to get your
              score.
            </p>
          </div>

          {status !== "success" && (
            <>
              <div className="grid gap-6 lg:grid-cols-2">
                <ResumeUploader
                  file={file}
                  error={fileError}
                  onChange={(f, err) => {
                    setFile(f);
                    setFileError(err);
                  }}
                />
                <JobDescriptionInput
                  value={jobDescription}
                  onChange={setJobDescription}
                  jobTitle={jobTitle}
                  onJobTitleChange={setJobTitle}
                  onUseSample={() => {
                    setJobDescription(SAMPLE_JOB_DESCRIPTION);
                    setJobTitle("Full Stack Developer");
                  }}
                />
              </div>

              <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <button
                  onClick={handleAnalyze}
                  disabled={!canAnalyze}
                  className="focus-ring w-full rounded-lg bg-primary px-6 py-3.5 text-base font-semibold text-white shadow-pop transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
                >
                  Analyze Resume
                </button>
                {!file && (
                  <p className="text-sm text-muted">
                    Upload a resume and add a job description to continue.
                  </p>
                )}
              </div>

              {status === "loading" && (
                <div className="mt-8">
                  <LoadingState />
                </div>
              )}
              {status === "error" && (
                <div className="mt-8">
                  <ErrorMessage message={errorMsg} onRetry={handleAnalyze} />
                </div>
              )}
            </>
          )}

          {status === "success" && result && (
            <div className="mt-2">
              <button
                onClick={() => {
                  setStatus("idle");
                  setResult(null);
                }}
                className="focus-ring mb-6 text-sm font-semibold text-primary hover:underline"
              >
                &larr; Run another analysis
              </button>
              <AnalysisResults result={result} />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
