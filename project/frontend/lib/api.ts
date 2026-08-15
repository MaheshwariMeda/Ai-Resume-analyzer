import {
  AnalyzeResponse,
  HistoryItem,
  InterviewQuestion,
  ImprovementItem,
} from "@/types/analysis";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export class ApiRequestError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = "ApiRequestError";
  }
}

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let detail = "Something went wrong. Please try again.";
    try {
      const body = await res.json();
      if (body?.detail) detail = body.detail;
    } catch {
      // response wasn't JSON -- keep the generic message
    }
    if (res.status === 0) {
      detail =
        "Can't reach the backend. Is it running at " + API_BASE_URL + "?";
    }
    throw new ApiRequestError(detail, res.status);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

async function safeFetch(input: string, init?: RequestInit) {
  try {
    return await fetch(input, init);
  } catch {
    throw new ApiRequestError(
      `Can't reach the backend at ${API_BASE_URL}. Make sure it's running.`,
      0
    );
  }
}

export async function analyzeResume(
  resumeFile: File,
  jobDescription: string,
  jobTitle: string
): Promise<AnalyzeResponse> {
  const formData = new FormData();
  formData.append("resume", resumeFile);
  formData.append("job_description", jobDescription);
  formData.append("job_title", jobTitle);

  const res = await safeFetch(`${API_BASE_URL}/api/analyze`, {
    method: "POST",
    body: formData,
  });
  return handle<AnalyzeResponse>(res);
}

export async function fetchHistory(): Promise<HistoryItem[]> {
  const res = await safeFetch(`${API_BASE_URL}/api/history`);
  return handle<HistoryItem[]>(res);
}

export async function fetchHistoryItem(id: string): Promise<AnalyzeResponse> {
  const res = await safeFetch(`${API_BASE_URL}/api/history/${id}`);
  return handle<AnalyzeResponse>(res);
}

export async function deleteHistoryItem(id: string): Promise<void> {
  const res = await safeFetch(`${API_BASE_URL}/api/history/${id}`, {
    method: "DELETE",
  });
  return handle<void>(res);
}

export async function generateInterviewQuestions(
  resumeText: string,
  jobDescription: string,
  missingSkills: string[]
): Promise<InterviewQuestion[]> {
  const res = await safeFetch(`${API_BASE_URL}/api/interview-questions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      resume_text: resumeText,
      job_description: jobDescription,
      missing_skills: missingSkills,
    }),
  });
  const data = await handle<{ questions: InterviewQuestion[] }>(res);
  return data.questions;
}

export async function improveResume(
  resumeText: string,
  jobDescription: string
): Promise<ImprovementItem[]> {
  const res = await safeFetch(`${API_BASE_URL}/api/improve-resume`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      resume_text: resumeText,
      job_description: jobDescription,
    }),
  });
  const data = await handle<{ improvements: ImprovementItem[] }>(res);
  return data.improvements;
}
