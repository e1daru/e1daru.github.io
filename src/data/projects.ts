// Side projects (compact row under Selected work) and earlier university work (compact list).
// evidence: ACHIEVEMENTS.md "Personal projects"; CVs/bank.toml [bullets.oss_tools|newshi_plain|bishkek] and [education].extras

export type MiniProject = {
  title: string;
  text: string;
  tags: string[];
  to?: string; // internal route
  href?: string; // external link
};

export const sideProjects: MiniProject[] = [
  {
    title: "Explain",
    text: "A skill for Claude Code and Codex that writes textbook-style explanations with worked examples. 3 releases.",
    tags: ["Claude Code", "Codex", "Skills"],
    href: "https://github.com/e1daru/Explain",
  },
  {
    title: "git-landscape",
    text: "A terminal dashboard for Git repositories, branches and worktrees, in one dependency-free Python file.",
    tags: ["Python", "CLI"],
    href: "https://github.com/e1daru/git-landscape",
  },
  {
    title: "Newshi",
    text: "Matches news articles to Kalshi prediction-market events with vector embeddings from a 300M-parameter model.",
    tags: ["Next.js", "FastAPI", "pgvector"],
    to: "/projects/newshi",
  },
  {
    title: "Bishkek air quality",
    text: "Four years of sensor data mapped to PM2.5 exposure, peaking at 48× the WHO limit in January 2026.",
    tags: ["pandas", "scikit-learn", "Time series"],
    to: "/projects/airpol",
  },
];

// University work, ordered for forward deployed relevance: customer-facing first.
// The earlier jobs (EATS2SEATS, STAR, research assistant) sit under Experience with their write-ups.
export const earlierWork: MiniProject[] = [
  {
    title: "Case competitions",
    text: "Deloitte 2023 Undergraduate Case Competition winner; P&G 2023 Case Competition finalist.",
    tags: ["Strategy", "Client pitch"],
    href: "https://www.linkedin.com/posts/eldaru_i-am-happy-to-announce-that-my-team-and-i-activity-7111505631823486976-1Ytr",
  },
  {
    title: "Luxury brand perception from TikTok",
    text: "Class project classifying 21,000 TikTok comments to map how buyers talk about luxury brands.",
    tags: ["Python", "NLP", "Classification"],
    to: "/projects/luxury",
  },
  {
    title: "Gamified office-hours portal",
    text: "Helped design a ranking and rewards system for a computer science office-hours portal at UNC.",
    tags: ["React", "Node.js", "PostgreSQL"],
  },
];

export const education = {
  school: "University of North Carolina at Chapel Hill",
  detail: "Kenan-Flagler Business School · 2021 – 2025",
  degree: "B.S. in Business Administration and Computer Science, GPA 3.6 / 4.0",
  extras:
    "Teaching assistant for Business Analytics and Data Science Programming (four semesters). President, UNC Cybersecurity Club (2022 – 2024).",
};

// evidence: CVs/bank.toml [skills], in the fde variant's order (AI first)
export const skills: { label: string; items: string[] }[] = [
  {
    label: "AI and agents",
    items: ["Claude, OpenAI and Gemini APIs", "MCP servers", "Claude Code and Codex hooks and plugins", "Agent harnesses", "Evals (A/B harnesses, LLM judges)"],
  },
  { label: "Languages", items: ["TypeScript", "Python", "SQL", "Working Rust and C"] },
  {
    label: "Web and data",
    items: ["Next.js", "React", "Nuxt", "Vue", "FastAPI", "Node", "Bun", "PostgreSQL", "pgvector", "SQLite"],
  },
  {
    label: "Tooling",
    items: ["Docker", "GitHub Actions", "Cloud Run", "Playwright", "Vitest", "pytest", "Caddy", "Nginx"],
  },
];
