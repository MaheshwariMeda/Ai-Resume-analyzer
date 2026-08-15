# Scanpath — AI Resume Analyzer & Job Matcher

A full-stack AI application that analyzes a resume against a job description and returns an ATS score, job-match percentage, skill-gap breakdown, rewritten resume bullet points, and a tailored interview-prep kit.

Built with **Next.js + TypeScript + Tailwind** on the frontend and **FastAPI + SQLAlchemy + PyMuPDF + OpenAI** on the backend. Ships with a **Demo Mode** so the entire app works immediately with zero API keys.

---

## Table of Contents

1. [Features](#features)
2. [Screenshots](#screenshots)
3. [Tech Stack](#tech-stack)
4. [Architecture](#architecture)
5. [Folder Structure](#folder-structure)
6. [Installation](#installation)
7. [Environment Variables](#environment-variables)
8. [Running the Backend](#running-the-backend)
9. [Running the Frontend](#running-the-frontend)
10. [Demo Mode](#demo-mode)
11. [Enabling Real OpenAI Analysis](#enabling-real-openai-analysis)
12. [API Documentation](#api-documentation)
13. [Example Workflow](#example-workflow)
14. [Testing Guide](#testing-guide)
15. [GitHub Setup](#github-setup)
16. [Deployment](#deployment)
17. [Future Improvements](#future-improvements)
18. [How to Showcase This Project on LinkedIn](#how-to-showcase-this-project-on-linkedin)
19. [License](#license)

---

## Features

- **Resume upload** — drag-and-drop or browse, PDF only, with size/type validation
- **ATS Score, Job Match %, Skills Match, Experience Match** — four headline metrics
- **Matching vs. missing skills** — badge-based skill comparison
- **Strengths & weaknesses** — AI-generated, specific to the resume/job pair
- **Keyword analysis** — found vs. missing keywords with a coverage percentage
- **Experience & education match** — narrative comparison against job requirements
- **Resume bullet-point rewriting** — before/after with a one-click copy button
- **AI interview preparation** — 25 questions (10 technical, 5 project, 5 behavioral, 5 job-specific), each with a suggested answer and key talking points
- **Analysis history** — every analysis is saved to a local SQLite database; view or delete past runs
- **Export** — download any analysis as JSON
- **Demo Mode** — the full product works with realistic sample data and zero OpenAI cost
- **Graceful error handling** — invalid PDFs, oversized files, empty job descriptions, AI/network failures all produce friendly messages, never raw stack traces
- **Responsive design** — desktop, tablet, and mobile, with no horizontal scroll
- **Accessible** — semantic HTML, ARIA labels, visible keyboard focus states

## Screenshots

> Add screenshots here after running the app locally:
> - Landing page hero
> - Analyzer page (upload + job description)
> - Results dashboard (score + skills)
> - Interview questions panel (expanded)
> - History page

## Tech Stack

**Frontend:** Next.js 15 (App Router), React 18, TypeScript, Tailwind CSS, Lucide icons
**Backend:** Python, FastAPI, Pydantic, Uvicorn, SQLAlchemy
**AI:** OpenAI API (provider-agnostic service layer — swappable)
**Resume parsing:** PyMuPDF (fitz)
**Database:** SQLite (swap to PostgreSQL by changing one env variable)

## Architecture

```
┌──────────────┐        multipart/JSON         ┌───────────────┐
│   Next.js    │ ─────────────────────────────► │    FastAPI    │
│  (frontend)  │ ◄───────────────────────────── │   (backend)   │
└──────────────┘             JSON                └───────┬───────┘
                                                           │
                                        ┌──────────────────┼──────────────────┐
                                        ▼                  ▼                  ▼
                                 PyMuPDF (PDF        AI service layer     SQLAlchemy
                                 text extraction)   (OpenAI or Demo)      (SQLite)
```

The **AI service layer** (`backend/app/services/ai_service.py`) is the only file that talks to an LLM provider. Every AI response is validated against a strict Pydantic schema before it ever reaches the database or the frontend — if the model returns malformed JSON, the request fails gracefully instead of corrupting stored data.

## Folder Structure

```
project-root/
├── frontend/
│   ├── app/
│   │   ├── page.tsx                 # Landing page
│   │   ├── analyzer/page.tsx        # Upload + analyze flow
│   │   ├── history/page.tsx         # Analysis history list
│   │   ├── analysis/[id]/page.tsx   # Single analysis detail view
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/                  # ScoreCircle, SkillsSection, InterviewQuestions, etc.
│   ├── lib/                         # api.ts (fetch client), utils.ts, sampleData.ts
│   ├── types/                       # Shared TypeScript interfaces
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── main.py                  # FastAPI app entrypoint
│   │   ├── config.py                # Settings (env-driven)
│   │   ├── database.py              # SQLAlchemy engine/session
│   │   ├── models.py                # Analysis ORM model
│   │   ├── schemas.py               # Pydantic request/response + AI contract
│   │   ├── api/routes.py            # All endpoints
│   │   ├── services/
│   │   │   ├── ai_service.py        # OpenAI calls + Demo Mode
│   │   │   ├── pdf_service.py       # PDF text extraction
│   │   │   └── demo_data.py         # Realistic sample data
│   │   └── utils/security.py        # Upload/input validation
│   ├── requirements.txt
│   └── .env.example
├── sample-data/
│   ├── sample_resume.pdf
│   └── sample_job_description.txt
├── README.md
└── .gitignore
```

## Installation

### Step 1 — Prerequisites

Install these first if you don't have them:

- **Node.js 18+** — [nodejs.org](https://nodejs.org)
- **Python 3.10+** — [python.org](https://python.org)
- Verify: `node -v` and `python3 --version`

### Step 2 — Get the project

If this project is already on your machine (e.g. downloaded from this chat), skip to Step 3. Otherwise, clone it:

```bash
git clone <your-repo-url>
cd project-root
```

### Step 3 — Install frontend dependencies

```bash
cd frontend
npm install
```

### Step 4 — Install backend dependencies

```bash
cd ../backend
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

### Step 5 — Create your `.env` file

```bash
# still inside backend/
cp .env.example .env
```

The defaults (`DEMO_MODE=true`) work immediately — no editing required to try the app.

## Environment Variables

`backend/.env`:

| Variable | Default | Description |
|---|---|---|
| `DEMO_MODE` | `true` | When `true`, no OpenAI calls are made — realistic sample data is returned instead. |
| `OPENAI_API_KEY` | *(empty)* | Your OpenAI key. Required only when `DEMO_MODE=false`. |
| `OPENAI_MODEL` | `gpt-4o-mini` | Which OpenAI model to use for analysis. |
| `DATABASE_URL` | `sqlite:///./resume_analyzer.db` | SQLAlchemy connection string. Swap for a Postgres URL to move off SQLite. |
| `FRONTEND_ORIGIN` | `http://localhost:3000` | Allowed CORS origin. |
| `MAX_PDF_SIZE_MB` | `5` | Max resume upload size. |

`frontend/.env.local` (optional, copy from `.env.local.example`):

| Variable | Default | Description |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | Base URL the frontend calls for the backend API. |

**Never commit your real `.env` file.** `.gitignore` already excludes it.

## Running the Backend

```bash
cd backend
source .venv/bin/activate       # if not already active
uvicorn app.main:app --reload
```

You should see log output ending in something like:
```
AI Resume Analyzer starting up -- DEMO MODE (no OpenAI calls)
INFO:     Uvicorn running on http://127.0.0.1:8000
```

Backend is now running at: **http://localhost:8000**
Interactive API docs: **http://localhost:8000/docs**

## Running the Frontend

Open a **second terminal** (keep the backend running in the first one):

```bash
cd frontend
npm run dev
```

Frontend is now running at: **http://localhost:3000**

### Exact URL to open

```
http://localhost:3000
```

## Demo Mode

`DEMO_MODE=true` is the default. In this mode:

- No OpenAI API calls are made, no cost, no key required
- Every endpoint returns realistic, structured sample analysis data
- The entire UI — scores, skills, interview questions, resume rewrites, history — works exactly as it would with a real key
- A banner is not shown in the UI by design (so the product looks and feels real); you can identify demo mode from the backend startup log

This lets you fully explore, screenshot, and demo the product before spending anything on API credits.

## Enabling Real OpenAI AI

1. Get an API key from [platform.openai.com](https://platform.openai.com/api-keys)
2. Open `backend/.env` and set:
   ```
   DEMO_MODE=false
   OPENAI_API_KEY=sk-your-real-key-here
   ```
3. Restart the backend (`Ctrl+C`, then `uvicorn app.main:app --reload` again)
4. The startup log will now read `LIVE AI MODE (gpt-4o-mini)`

To change models, edit `OPENAI_MODEL` in `.env` (e.g. `gpt-4o`, `gpt-4o-mini`).

## API Documentation

Full interactive docs (Swagger UI) are auto-generated at `http://localhost:8000/docs` once the backend is running. Summary:

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/analyze` | Upload resume PDF + job description → full AI analysis |
| `POST` | `/api/interview-questions` | Generate interview questions from resume text + JD |
| `POST` | `/api/improve-resume` | Generate rewritten resume bullet points |
| `GET` | `/api/history` | List all past analyses |
| `GET` | `/api/history/{id}` | Get one full past analysis |
| `DELETE` | `/api/history/{id}` | Delete a past analysis |
| `GET` | `/api/health` | Health check → `{"status": "healthy"}` |

## Example Workflow

1. Open `http://localhost:3000/analyzer`
2. Upload `sample-data/sample_resume.pdf`
3. Click **"Use sample job"** to auto-fill a realistic Full Stack Developer job description (or paste your own)
4. Click **Analyze Resume**
5. Review your dashboard: overall score, ATS score, matching/missing skills, strengths/weaknesses, keyword coverage, rewritten bullet points, and 25 interview questions
6. Click **Export analysis** to download the full result as JSON
7. Visit `/history` to see it saved, click **View** to reopen it, or the trash icon to delete it

## Testing Guide

A simple, beginner-friendly walkthrough:

1. **Terminal 1:** `cd backend && uvicorn app.main:app --reload` (leave running)
2. **Terminal 2:** `cd frontend && npm run dev` (leave running)
3. **Browser:** open `http://localhost:3000`
4. Click **Analyze My Resume**
5. Upload `sample-data/sample_resume.pdf` (drag it onto the upload box, or click **Browse files**)
6. Click **Use sample job** to fill in the job description (or paste `sample-data/sample_job_description.txt`)
7. Click **Analyze Resume** — watch the four-stage loading animation
8. **Expected output:** a results dashboard with an overall score around 87/100, "Strong Match" label, matching skills (Python, React, SQL, etc.), missing skills (Docker, AWS, Kubernetes), strengths, weaknesses, keyword coverage, and rewritten bullet points
9. Scroll to **Improve My Resume** — click **Copy** on any rewritten bullet and paste it somewhere to confirm the clipboard works
10. Scroll to **AI Interview Preparation** — click between the Technical / Project / Behavioral / Job-Specific tabs, then click a question to expand its suggested answer
11. Click **"← Run another analysis"** at the top, then visit `/history` in the nav bar — your analysis should be listed
12. Click **View** on that row to reopen the full dashboard from storage
13. Click the trash icon to delete it, and confirm it disappears from the list

## GitHub Setup

```bash
git init
git add .
git commit -m "Initial commit: AI Resume Analyzer & Job Matcher"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME/YOUR_REPO_NAME` with your actual GitHub repository path. The `.gitignore` already excludes `.env`, `node_modules`, `__pycache__`, `.venv`, `.next`, and the local SQLite database.

## Deployment

### Frontend → Vercel

1. Push this repo to GitHub
2. Import the repo in [Vercel](https://vercel.com/new), setting the **root directory** to `frontend`
3. Add environment variable: `NEXT_PUBLIC_API_URL` = your deployed backend URL (e.g. `https://your-api.onrender.com`)
4. Deploy

### Backend → Render (or Railway/Fly.io)

1. Create a new **Web Service** in [Render](https://render.com), pointing at this repo with **root directory** `backend`
2. Build command: `pip install -r requirements.txt`
3. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Add environment variables: `DEMO_MODE`, `OPENAI_API_KEY`, `OPENAI_MODEL`, `FRONTEND_ORIGIN` (set to your Vercel URL), and optionally `DATABASE_URL` pointing at a managed Postgres instance instead of SQLite (recommended for production, since most hosts have ephemeral filesystems)
5. Deploy

### Production checklist

- Set `FRONTEND_ORIGIN` on the backend to your real deployed frontend URL (CORS)
- Set `NEXT_PUBLIC_API_URL` on the frontend to your real deployed backend URL
- Move off SQLite to Postgres for anything beyond a demo (SQLite files don't persist reliably on most PaaS hosts)
- Set `DEMO_MODE=false` and add a real `OPENAI_API_KEY` as a secret, never in code

## Future Improvements

- User accounts + authentication (multi-user history)
- PostgreSQL by default in production with Alembic migrations
- Streaming AI responses for faster perceived performance
- Support for `.docx` resumes in addition to PDF
- Resume version comparison (track score improvement over edits)
- Multi-provider AI support (Anthropic, Gemini) via the existing service-layer abstraction
- Cover letter generator using the same resume/JD context

## How to Showcase This Project on LinkedIn

**Screenshots to take:**
1. Landing page hero (full width, shows the headline + score preview)
2. Analyzer page with a resume uploaded and job description filled in
3. Results dashboard — score circle + four metric cards
4. Skills match section (matching vs. missing badges)
5. Interview questions panel with one question expanded

**What to record for a demo video:** screen-record from the landing page → analyzer → upload → click Analyze → the loading animation → the full results dashboard scroll-through → one interview question expanding.

**Recommended 30–60 second demo flow:**
1. (0–5s) Landing page, hover the CTA
2. (5–15s) Upload a resume, paste/use sample job description
3. (15–20s) Click Analyze, show the staged loading animation
4. (20–45s) Scroll through the results dashboard — score, skills, rewritten bullets
5. (45–55s) Expand one interview question
6. (55–60s) End on the history page showing saved analyses

**Suggested project title:** "Scanpath — AI Resume Analyzer & Job Matcher"

**Suggested LinkedIn post:**

> Built a full-stack AI resume analyzer from scratch — Next.js + TypeScript on the frontend, FastAPI + SQLAlchemy on the backend, OpenAI for the analysis engine.
>
> Upload a resume, paste a job description, and get back an ATS score, skill-gap breakdown, rewritten bullet points, and a 25-question tailored interview prep kit — in under a minute.
>
> Some of what went into it: strict Pydantic validation on every AI response, a provider-agnostic AI service layer, a full Demo Mode so the product works without any API costs, and a responsive dashboard built with a custom design system.
>
> Code: [GitHub link] | Live demo: [Vercel link]
>
> #buildinpublic #fullstack #ai #nextjs #fastapi

**GitHub README tips:** keep the screenshots section near the top, link a live demo if deployed, and keep the "Testing Guide" section — recruiters and reviewers who clone the repo will actually use it.

**Portfolio description (short version):**
> An AI-powered resume analyzer that scores resumes against job descriptions, identifies skill gaps, rewrites weak bullet points, and generates tailored interview questions. Built with Next.js, FastAPI, and the OpenAI API.

## License

MIT License. Free to use, modify, and showcase in your portfolio.
