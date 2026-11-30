// The /resume page. All four PDFs are built together from the same verified bullet bank
// (resume repo: python3 CVs/build_web.py --copy-to <site>/public/resume), so facts, dates and titles match.
// Each proof point below appears in that CV. Web copies carry no phone number.

export const CV_UPDATED = "29 Nov 2026";

export type CV = {
  id: string;
  role: string;
  titles: string;
  primary: boolean;
  bestFor: string;
  leadsWith: string;
  proof: string[];
  file: string;
  sizeKB: number;
};

export const cvs: CV[] = [
  {
    id: "fde",
    role: "Forward Deployed Engineer",
    titles: "Forward Deployed Engineer · Solutions Engineer · Customer Engineer",
    primary: true,
    bestFor: "Startups and scale-ups that put engineers with customers to build and prove AI deployments.",
    leadsWith: "Client benchmarks and demos, then the plugin client engineers used.",
    proof: [
      "Benchmarks and demos for clients, including ElevenLabs engineers",
      "Voice-agent recall from 13% to 87% inside a 150 ms deadline",
      "Business degree alongside computer science",
    ],
    file: "/resume/eldar-utiushev-cv-forward-deployed-engineer.pdf",
    sizeKB: 89,
  },
  {
    id: "ai",
    role: "AI Engineer",
    titles: "AI Engineer · Applied AI Engineer · AI Product Engineer",
    primary: true,
    bestFor: "Teams building LLM agents who want them measured, not only demoed.",
    leadsWith: "The Claude Code and Codex plugin and Minima's agent harness, then evaluation.",
    proof: [
      "Wrote 631 of 633 commits on a public Claude Code and Codex plugin",
      "Second-largest contributor to the Minima coding agent",
      "Pre-registered benchmarks, with null results reported as nulls",
    ],
    file: "/resume/eldar-utiushev-cv-ai-engineer.pdf",
    sizeKB: 90,
  },
  {
    id: "fullstack",
    role: "Full-Stack Software Engineer",
    titles: "Full-Stack Engineer · Product Engineer · Founding Engineer",
    primary: false,
    bestFor: "Product teams shipping AI features end to end in TypeScript and Python.",
    leadsWith: "The customer console's AI agent and redesign, both in production.",
    proof: [
      "Wrote about half of the customer console (Nuxt, Vue, TypeScript)",
      "Streaming AI agent with 13 tools, in production",
      "Hackathon backend: 125,000 background jobs with 5 failures",
    ],
    file: "/resume/eldar-utiushev-cv-full-stack-engineer.pdf",
    sizeKB: 91,
  },
  {
    id: "devrel",
    role: "Developer Relations",
    titles: "Developer Advocate · DevRel Engineer · Developer Experience Engineer",
    primary: false,
    bestFor: "Developer-tool companies that want an engineer who builds the docs, demos and events developers meet.",
    leadsWith: "The public plugin, the docs rebuild and the hackathons.",
    proof: [
      "Rebuilt the public docs as a 23-page site with CI-tested code samples",
      "Organised Mubit's 68-team launch hackathon",
      "Represented Mubit at five hackathons",
    ],
    file: "/resume/eldar-utiushev-cv-developer-relations.pdf",
    sizeKB: 100,
  },
];
