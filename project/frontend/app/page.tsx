import Link from "next/link";
import {
  ScanSearch,
  Target,
  MessagesSquare,
  Wand2,
  UploadCloud,
  Cpu,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const FEATURES = [
  {
    icon: ScanSearch,
    title: "ATS Score",
    desc: "See exactly how applicant-tracking systems will read your resume before a recruiter ever does.",
  },
  {
    icon: Target,
    title: "Job Match %",
    desc: "A precise match score comparing your resume line-by-line against the job description.",
  },
  {
    icon: Wand2,
    title: "Rewritten Bullets",
    desc: "Weak, vague bullet points rewritten into quantified, achievement-focused lines.",
  },
  {
    icon: MessagesSquare,
    title: "Interview Prep",
    desc: "25 tailored interview questions with suggested answers, generated from your gaps.",
  },
];

const STEPS = [
  {
    icon: UploadCloud,
    title: "Upload & paste",
    desc: "Drop in your resume PDF and paste the job description you're targeting.",
  },
  {
    icon: Cpu,
    title: "AI analyzes",
    desc: "The engine compares skills, keywords, experience, and education against the role.",
  },
  {
    icon: LayoutDashboard,
    title: "Review & act",
    desc: "Get a full dashboard: scores, gaps, rewritten bullets, and interview questions.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <main className="flex-1">
        <Hero />

        {/* Feature cards */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            Everything you need before you hit submit
          </h2>
          <p className="mt-2 max-w-xl text-muted">
            One upload gives you the full picture &mdash; not just a score, but
            exactly what to change.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-xl border border-line bg-surface p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light text-primary">
                  <Icon size={20} />
                </span>
                <h3 className="mt-4 font-display font-bold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="border-y border-line bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              How it works
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {STEPS.map(({ icon: Icon, title, desc }, i) => (
                <div key={title} className="relative">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 font-display font-bold text-ink">
                    {i + 1}. {title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits + Tech */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">
                Why it matters
              </h2>
              <ul className="mt-5 space-y-4">
                {[
                  "Most resumes are filtered by ATS software before a human sees them.",
                  "Generic bullet points get skimmed past in under 7 seconds.",
                  "Tailoring your resume to each role meaningfully increases callbacks.",
                  "Interview prep tailored to your actual gaps beats generic question banks.",
                ].map((point) => (
                  <li key={point} className="flex gap-3 text-sm text-ink/80">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-ink">
                Built with
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Next.js",
                  "TypeScript",
                  "Tailwind CSS",
                  "FastAPI",
                  "SQLAlchemy",
                  "PyMuPDF",
                  "OpenAI API",
                  "Pydantic",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-line bg-ink">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Ready to see your score?
              </h2>
              <p className="mt-1 text-sm text-white/60">
                Takes less than a minute. No account required.
              </p>
            </div>
            <Link
              href="/analyzer"
              className="focus-ring group flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-pop transition hover:bg-primary-dark"
            >
              Analyze My Resume
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
