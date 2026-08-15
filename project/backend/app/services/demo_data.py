"""
Realistic sample AI output used in Demo Mode, so the full UI works with
zero OpenAI cost/setup. Also used as a safe fallback if the AI call fails.
"""
from app.schemas import AIAnalysisResult, ImprovementItem, InterviewQuestion


def build_demo_analysis() -> AIAnalysisResult:
    return AIAnalysisResult(
        overall_score=87,
        match_percentage=84,
        ats_score=91,
        skills_match_score=82,
        experience_match_score=88,
        summary=(
            "This is a strong match for the Full Stack Developer role. The candidate "
            "demonstrates solid experience with modern web technologies and backend "
            "development, with a few gaps in cloud/DevOps tooling that are commonly "
            "expected at this level."
        ),
        matching_skills=[
            "Python", "JavaScript", "React", "SQL", "FastAPI",
            "Git", "REST APIs", "Node.js",
        ],
        missing_skills=["Docker", "AWS", "Kubernetes", "CI/CD"],
        strengths=[
            "Demonstrated ownership of full-stack features from database to UI",
            "Clear, quantified impact in past roles (e.g. performance improvements)",
            "Experience with modern frontend frameworks matching the job's stack",
            "Solid foundation in relational databases and API design",
        ],
        weaknesses=[
            "No visible cloud infrastructure experience (AWS/GCP/Azure)",
            "Limited mention of containerization or CI/CD pipelines",
            "Resume bullet points are task-focused rather than impact-focused",
        ],
        keywords_found=[
            "React", "Python", "REST API", "SQL", "Agile", "Git",
        ],
        keywords_missing=[
            "Docker", "AWS", "CI/CD", "Kubernetes", "Microservices",
        ],
        keyword_coverage_percentage=68,
        experience_match=(
            "The candidate has 3+ years of relevant full-stack experience, which "
            "aligns well with the 2-4 years requested in the job description. "
            "Project scope and technology overlap are strong."
        ),
        education_match=(
            "Candidate holds a Bachelor's degree in Computer Science, meeting the "
            "job's stated education requirement."
        ),
        improvements=[
            ImprovementItem(
                current="Worked on web development project.",
                improved=(
                    "Developed responsive web modules using React and JavaScript, "
                    "improving usability and component reusability across 3 product teams."
                ),
                reason="Adds specific technologies, scope, and measurable impact.",
            ),
            ImprovementItem(
                current="Responsible for backend APIs.",
                improved=(
                    "Designed and implemented 15+ RESTful APIs using FastAPI, reducing "
                    "average response time by 30% through query optimization."
                ),
                reason="Quantifies scale and outcome instead of describing a duty.",
            ),
            ImprovementItem(
                current="Helped fix bugs in the codebase.",
                improved=(
                    "Resolved 40+ production bugs and improved automated test coverage "
                    "from 55% to 82%, reducing regression incidents by half."
                ),
                reason="Turns a vague duty into a measurable, resume-worthy achievement.",
            ),
        ],
        interview_questions=_demo_questions(),
    )


def _demo_questions():
    technical = [
        ("What is the difference between SQL and NoSQL databases, and when would you choose one over the other?", "Medium"),
        ("Explain how React's virtual DOM improves rendering performance.", "Medium"),
        ("How would you design a REST API for a resource with nested relationships?", "Medium"),
        ("What is the difference between synchronous and asynchronous code in Python?", "Easy"),
        ("How do you handle authentication and authorization in a FastAPI application?", "Hard"),
        ("Explain database indexing and when it can hurt rather than help performance.", "Hard"),
        ("What are React hooks, and why were they introduced?", "Easy"),
        ("How would you prevent SQL injection in a web application?", "Medium"),
        ("Describe the difference between unit, integration, and end-to-end tests.", "Medium"),
        ("How does horizontal scaling differ from vertical scaling for a backend service?", "Hard"),
    ]
    project = [
        ("Walk me through the architecture of the most complex project on your resume.", "Medium"),
        ("What was the biggest technical challenge in your last project and how did you solve it?", "Medium"),
        ("Tell me about a time you had to optimize a slow-performing feature.", "Medium"),
        ("Describe a project where you worked with a database schema you had to design yourself.", "Medium"),
        ("What would you do differently if you rebuilt your most recent project today?", "Easy"),
    ]
    behavioral = [
        ("Tell me about a time you disagreed with a teammate about a technical decision.", "Medium"),
        ("Describe a situation where you had to learn a new technology quickly.", "Easy"),
        ("Tell me about a time you missed a deadline. What happened?", "Medium"),
        ("How do you prioritize tasks when everything feels urgent?", "Easy"),
        ("Describe a time you received critical feedback on your code. How did you respond?", "Medium"),
    ]
    job_specific = [
        ("This role requires AWS experience -- how would you approach learning it quickly?", "Medium"),
        ("Have you worked with CI/CD pipelines? Describe your ideal deployment workflow.", "Medium"),
        ("How comfortable are you containerizing an application with Docker?", "Medium"),
        ("This team uses microservices -- how does that change how you design APIs?", "Hard"),
        ("What excites you about this particular role and company?", "Easy"),
    ]

    def make(cat, items):
        return [
            InterviewQuestion(
                category=cat,
                question=q,
                difficulty=d,
                suggested_answer=(
                    "Structure your answer with the STAR method (Situation, Task, "
                    "Action, Result) where relevant, and tie it back to concrete "
                    "examples from your own experience."
                ),
                key_points=[
                    "Be specific with real examples",
                    "Mention measurable outcomes where possible",
                    "Connect your answer back to the job requirements",
                ],
            )
            for q, d in items
        ]

    return (
        make("technical", technical)
        + make("project", project)
        + make("behavioral", behavioral)
        + make("job_specific", job_specific)
    )


SAMPLE_JOB_DESCRIPTION = """Full Stack Developer

We are looking for a Full Stack Developer with 2-4 years of experience to join our
growing engineering team.

Responsibilities:
- Build and maintain web applications using React and TypeScript
- Design and implement RESTful APIs using Python (FastAPI or Django)
- Work with relational databases (PostgreSQL/MySQL) and write efficient queries
- Collaborate with product and design to ship new features
- Write unit and integration tests
- Participate in code reviews and Agile ceremonies

Requirements:
- 2-4 years of professional software development experience
- Strong proficiency in JavaScript/TypeScript and React
- Experience with Python backend frameworks (FastAPI, Django, or Flask)
- Solid understanding of SQL and relational database design
- Familiarity with Git and collaborative development workflows
- Experience with Docker and cloud platforms (AWS preferred) is a plus
- Bachelor's degree in Computer Science or related field, or equivalent experience

Nice to have:
- Experience with CI/CD pipelines
- Familiarity with microservices architecture
- Exposure to Kubernetes
"""

SAMPLE_RESUME_TEXT = """Jane Doe
Full Stack Developer
jane.doe@email.com | (555) 123-4567 | linkedin.com/in/janedoe | github.com/janedoe

SUMMARY
Full stack developer with 3 years of experience building web applications with
React, Python, and SQL databases. Passionate about clean code and user experience.

EXPERIENCE

Software Engineer, TechCorp Inc. -- Jan 2022 to Present
- Worked on web development project.
- Responsible for backend APIs.
- Helped fix bugs in the codebase.
- Collaborated with designers on new features.

Junior Developer, StartupXYZ -- Jun 2020 to Dec 2021
- Built internal tools using React and Node.js.
- Wrote SQL queries for reporting dashboards.

EDUCATION
B.S. Computer Science, State University -- 2020

SKILLS
Python, JavaScript, React, SQL, FastAPI, Node.js, Git, REST APIs, Agile
"""
