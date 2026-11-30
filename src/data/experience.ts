import type { LinkItem } from "./profile";

// The homepage Experience entry: the verdict, kept short. Detail lives on the case-study pages.
// Order is for forward deployed and AI engineering readers: customer-facing work first.

export const mubit = {
  company: "Mubit",
  companyLine: "AI infrastructure startup (agent memory and model routing)",
  // evidence: ACHIEVEMENTS.md Summary: title decided 26 Nov 2026 ("Software Engineer" on the CV); first engineering hire is "Stated by me"
  title: "Software Engineer",
  titleNote: "first engineering hire",
  dates: "May 2026 – Nov 2026",
  location: "London",
  // evidence: ACHIEVEMENTS.md "Stated by me (26 Nov 2026)": first engineer after the founders.
  // The customer names sit in the hero; "the company signed", never "I closed".
  context:
    "First engineer after the founders. I worked across the product: client demos, the plugin and coding agent, the console and docs, and the tests behind them.",
  outcomes: [
    {
      // evidence: Customer demos: voice-agent programme (13.0% to 87.2%, 27 ms p95, 150 ms deadline, synthetic callers); bank.toml [bullets.voice]
      lead: "Client benchmarks and demos.",
      text: "Built tests, benchmarks and demos for clients, including ElevenLabs engineers. For voice agents, a study on synthetic calls raised memory recall from 13% (Mubit's first configuration) to 87%, inside a 150 ms budget.",
    },
    {
      // evidence: Mubit Memory plugin (631 of 633 commits; 9 versions); Stated by me (27 Nov 2026): public product for prospects
      lead: "Memory plugin for Claude Code and Codex.",
      text: "Wrote 631 of its 633 commits. It was Mubit's public way for prospective clients to try its memory without integrating it, and client engineers used it.",
    },
    {
      // evidence: Customer console (redesign and AI agent in production, checked 26 Nov 2026); Public documentation site (23 pages)
      lead: "Customer console and docs.",
      text: "Built the console's streaming AI agent and a redesign of every page, both in production, and rebuilt the developer docs as a 23-page site.",
    },
    {
      // evidence: Evaluation and benchmarking; Minima benchmark programme (offline replay, 58% to 74%); bank.toml [bullets.evaluation]
      lead: "Evaluation.",
      text: "Pre-registered benchmarks for model routing and agent memory, and reported null results as nulls. Offline replay put Minima's router at 58–74% cheaper than the premium model, at 92–104% of its accuracy.",
    },
  ],
  evidence: [
    { label: "Memory plugin repo", href: "https://github.com/MubitLabs/plugins" },
    { label: "Minima repo", href: "https://github.com/MubitLabs/minima" },
    { label: "Voice benchmark repo", href: "https://github.com/MubitLabs/Mubit-x-Voice-Agents-Demo" },
    { label: "Fleet demo repo", href: "https://github.com/e1daru/mubit-fleet-demo" },
    { label: "docs.mubit.ai", href: "https://docs.mubit.ai" },
  ] satisfies LinkItem[],
  // evidence: ACHIEVEMENTS.md caveats: "The work was AI-assisted"; commits carry AI co-author trailers (Core engine section)
  aiNote:
    "Much of this code was written with Claude Code and Codex, and many of the commits say so in co-author trailers. I planned the work, set the tests it had to pass, and can walk through how it works.",
};

// Earlier roles, one line each. evidence: CVs/bank.toml [jobs.*] and [bullets.eats2seats|star|research_assistant]
export const earlierRoles = [
  {
    org: "EATS2SEATS",
    role: "Data Analyst",
    dates: "May 2024 – Aug 2024",
    text: "Sole analyst for sports concession operations with $10M+ in annual sales: Python and SQL pipelines over point-of-sale, staffing and payroll data.",
    link: { label: "US Open write-up", to: "/projects/e2s" },
  },
  {
    org: "STAR Consulting Program",
    role: "Kenan-Flagler Business School",
    dates: "Jan 2024 – May 2024",
    text: "Advised a general contractor on a $6M modular housing investment alongside MBA consultants; the analysis enabled a ~20% cut in per-unit cost.",
    link: { label: "Housing write-up", to: "/projects/intrepid" },
  },
  {
    org: "Research Assistant",
    role: "E-commerce, UNC Chapel Hill",
    dates: "Dec 2023 – May 2024",
    text: "Analysed 15M+ user clicks in Python and SQL with three PhD researchers studying e-commerce search behaviour.",
    link: { label: "Research write-up", to: "/projects/ecom" },
  },
];
