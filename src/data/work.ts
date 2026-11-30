// The four "Selected work" cards on the homepage (about 45 words each), ordered for
// forward deployed and AI engineering readers. Each links to its case study or page.

export type WorkCard = {
  title: string;
  metric: string;
  metricLabel: string;
  text: string;
  to: string;
  tags: string[];
};

export const selectedWork: WorkCard[] = [
  {
    // evidence: Customer demos (voice-agent programme); bank.toml [bullets.voice_full]
    title: "Client benchmarks and evaluation",
    metric: "13% → 87%",
    metricLabel: "voice-agent recall, synthetic calls",
    text: "Benchmarks and demos for clients, including ElevenLabs engineers. For voice agents, a pre-registered study took recall from Mubit's first configuration to its final one, and reported where a plain key-value store matched the product. Nulls reported as nulls.",
    to: "/work/evals",
    tags: ["Python", "Evals", "LLM judges", "Voice agents"],
  },
  {
    // evidence: Mubit Memory plugin; bank.toml [bullets.plugin]
    title: "Memory plugin for Claude Code and Codex",
    metric: "631 / 633",
    metricLabel: "commits",
    text: "Mubit's public product for prospective clients to try its memory inside their coding agent without integrating it. I shipped 9 versions in about four weeks and cut its declared context cost 37%. Open source.",
    to: "/work/memory-plugin",
    tags: ["TypeScript", "MCP", "Claude Code", "Codex"],
  },
  {
    // evidence: Minima section; Stated by me (27 Nov 2026): clients used Minima with Mubit to cut token spend
    title: "Minima: cost-aware coding agent",
    metric: "36%",
    metricLabel: "of commits on main",
    text: "A terminal coding agent that routes each task to the cheapest model likely to succeed; clients used it with Mubit to cut token spend. Second-largest contributor: I built the plan-and-verify workflow and much of the agent harness.",
    to: "/work/minima",
    tags: ["TypeScript", "Bun", "SQLite"],
  },
  {
    // evidence: Night Shift; Stated by me (27 Nov 2026): developer relations at five hackathons
    title: "Hackathons and developer relations",
    metric: "68",
    metricLabel: "registered teams at our launch event",
    text: "Represented Mubit at five hackathons as host or sponsor. Main organiser of its own 42-hour launch event, where I built the bot, dashboard and AI judging pipeline in 13 days; the human judges decided the winners.",
    to: "/hackathons",
    tags: ["Python", "FastAPI", "Postgres", "Claude API"],
  },
];
