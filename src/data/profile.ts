// Identity and positioning used across the site.
// Every claim on this site comes from the private resume repo's ACHIEVEMENTS.md (the source of truth)
// and reuses the vetted wording in CVs/bank.toml. House style: UK spelling, plain verbs, no em dashes.

export type LinkItem = { label: string; href: string; note?: string };

export const profile = {
  name: "Eldar Utiushev",
  title: "FDE & AI Engineer",
  // evidence: CVs/variants/fde.toml and applied-ai.toml summaries; ACHIEVEMENTS.md "Stated by me (26 Nov 2026)"
  proof:
    "I build AI agent software for customers and measure whether it works. First engineering hire at Mubit, an AI infrastructure startup, in the months it signed Databricks, Salesforce and Lovable as paying customers.",
  // evidence: CVs/bank.toml [profile].right_to_work (High Potential Individual visa, valid to Feb 2028)
  status: [
    "open to forward deployed and AI engineering roles",
    "London",
    "right to work in the UK, no sponsorship needed to start",
  ],
  email: "eldaru33@gmail.com",
  github: "https://github.com/e1daru",
  linkedin: "https://www.linkedin.com/in/eldaru",
  cvPage: "/resume",
};
