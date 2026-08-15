export interface ImprovementItem {
  current: string;
  improved: string;
  reason: string;
}

export interface InterviewQuestion {
  category: "technical" | "project" | "behavioral" | "job_specific";
  question: string;
  difficulty: string;
  suggested_answer: string;
  key_points: string[];
}

export interface AIAnalysisResult {
  overall_score: number;
  match_percentage: number;
  ats_score: number;
  skills_match_score: number;
  experience_match_score: number;
  summary: string;
  matching_skills: string[];
  missing_skills: string[];
  strengths: string[];
  weaknesses: string[];
  keywords_found: string[];
  keywords_missing: string[];
  keyword_coverage_percentage: number;
  experience_match: string;
  education_match: string;
  improvements: ImprovementItem[];
  interview_questions: InterviewQuestion[];
}

export interface AnalyzeResponse {
  id: string;
  resume_filename: string;
  job_title: string | null;
  created_at: string;
  analysis: AIAnalysisResult;
}

export interface HistoryItem {
  id: string;
  resume_filename: string;
  job_title: string | null;
  overall_score: number;
  match_percentage: number;
  created_at: string;
}

export interface ApiError {
  detail: string;
}
