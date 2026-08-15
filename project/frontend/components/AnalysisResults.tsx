"use client";

import { Target, ShieldCheck, Puzzle, Briefcase, Download } from "lucide-react";
import { AnalyzeResponse } from "@/types/analysis";
import ScoreCircle from "./ScoreCircle";
import ScoreCard from "./ScoreCard";
import SkillsSection from "./SkillsSection";
import StrengthsWeaknesses from "./StrengthsWeaknesses";
import KeywordAnalysis from "./KeywordAnalysis";
import ResumeImprovement from "./ResumeImprovement";
import InterviewQuestions from "./InterviewQuestions";

function exportAsJson(result: AnalyzeResponse) {
  const blob = new Blob([JSON.stringify(result, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `resume-analysis-${result.id.slice(0, 8)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function AnalysisResults({ result }: { result: AnalyzeResponse }) {
  const a = result.analysis;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-line bg-surface p-6 shadow-card sm:p-8">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-stretch">
          <ScoreCircle score={a.overall_score} />
          <div className="flex-1">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-ink">
                  Analysis Summary
                </h2>
                {result.job_title && (
                  <p className="text-sm text-muted">for {result.job_title}</p>
                )}
              </div>
              <button
                onClick={() => exportAsJson(result)}
                className="focus-ring flex items-center gap-1.5 self-start rounded-lg border border-line bg-canvas px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-primary hover:text-primary"
              >
                <Download size={14} />
                Export analysis
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">
              {a.summary}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <ScoreCard label="ATS Score" value={a.ats_score} icon={ShieldCheck} />
              <ScoreCard label="Job Match" value={a.match_percentage} icon={Target} />
              <ScoreCard label="Skills Match" value={a.skills_match_score} icon={Puzzle} />
              <ScoreCard
                label="Experience Match"
                value={a.experience_match_score}
                icon={Briefcase}
              />
            </div>
          </div>
        </div>
      </div>

      <SkillsSection matching={a.matching_skills} missing={a.missing_skills} />
      <StrengthsWeaknesses strengths={a.strengths} weaknesses={a.weaknesses} />
      <KeywordAnalysis
        keywordsFound={a.keywords_found}
        keywordsMissing={a.keywords_missing}
        coverage={a.keyword_coverage_percentage}
        experienceMatch={a.experience_match}
        educationMatch={a.education_match}
      />
      <ResumeImprovement improvements={a.improvements} />
      <InterviewQuestions questions={a.interview_questions} />
    </div>
  );
}
