import type { LinkItem } from "./profile";

// Case-study pages at /work/:slug. Structure from the research rules: a three-line summary box
// (context, my share, result), what I built, results with sample sizes, what this does not show,
// evidence links with dated counts, and how AI was used. Counts checked with `gh` on 29 Nov 2026.

export type Stat = { value: string; label: string };
export type Section = { heading: string; paragraphs?: string[]; bullets?: string[] };

export type CaseStudy = {
  slug: string;
  title: string;
  lede: string;
  bestFor: string;
  summary: { context: string; share: string; result: string };
  stats: Stat[];
  sections: Section[];
  limits: string[];
  evidence: LinkItem[];
  stack: string[];
};

export const AS_OF = "29 Nov 2026";

const AI_NOTE =
  "Much of this code was written with Claude Code and Codex, and many of the commits say so in co-author trailers. I planned the work, set the tests it had to pass, and can walk through how it works.";

export const aiNote = AI_NOTE;

export const caseStudies: CaseStudy[] = [
  {
    // evidence: Customer demos (voice-agent programme, fleet demo); Evaluation and benchmarking; Minima benchmark programme
    slug: "evals",
    title: "Client benchmarks and evaluation",
    lede: "I built the benchmarks, tests and demos that showed whether Mubit's memory and routing helped, for clients and for the team, and reported what they found, including when the answer was no.",
    bestFor: "Forward deployed and AI engineering",
    summary: {
      context:
        "Mubit sells memory and model routing for AI agents. I built tests, benchmarks and demos for clients, including ElevenLabs engineers, and ran the experiments behind the product.",
      share:
        "I designed and ran the studies below. The router's replay harness is mostly a colleague's; I wrote its pre-registration and criteria and ran and analysed every experiment.",
      result:
        "Voice-agent recall rose from 13% with Mubit's first configuration to 87% with the final one, on synthetic calls. Two larger memory A/B studies were nulls, and I reported them as nulls.",
    },
    stats: [
      { value: "13% → 87%", label: "voice-agent recall, first to final configuration" },
      { value: "27 ms", label: "p95 keyed read in local tests, 150 ms budget" },
      { value: "58–74%", label: "router cost savings, offline replay" },
      { value: "23 → 2", label: "repeated CI failures, fleet demo (one run)" },
    ],
    sections: [
      {
        heading: "Voice agents: recall between calls",
        paragraphs: [
          "The question: can a voice agent answer a caller correctly with facts from earlier calls, inside a per-turn time budget, with each caller's data kept apart? I built a relay for agents on the ElevenLabs platform, with a proxy that injects one bounded memory block per turn, and tested it with synthetic callers driving the relay directly.",
          "Each experiment had its hypothesis, arms, sample size and decision rule written down before the run. Two different models judged blind, with agreement typically above 0.9 (Cohen's kappa), and every number carries a 95% confidence interval. The callers were 200 synthetic personas.",
          "On a 300-item corpus, Mubit's first configuration answered 13.0% correctly, against 10.9% with no memory. The final configuration reached 87.2% (95% CI 82.2 to 90.9) on the 226-item subset the pre-registration allows for that comparison, against 89.9% when the correct facts were handed over. The change that mattered: semantic search took about 152 ms at the 95th percentile and almost never arrived inside the 150 ms budget, while a keyed lookup by caller took 27 ms.",
          "Some findings went against the product, and they are in the write-up too: a plain key-value store tied Mubit on cross-call preferences (91.7% vs 89.2%), and a ticket note beat it on call transfers (98% vs 38%).",
        ],
      },
      {
        heading: "Fleet-learning demo",
        paragraphs: [
          "Twelve stateless coding agents share lessons through Mubit, so a mistake in a Pydantic v1-to-v2 migration is made once and avoided by the rest. Over 27 tasks, repeated CI failures fell from 23 to 2 and total CI runs from 53 to 32, with 11 cases where one agent's lesson pre-empted another's mistake.",
        ],
      },
      {
        heading: "Model routing: Minima's recommender",
        paragraphs: [
          "Minima recommends the cheapest model likely to clear a task's quality bar, using Mubit's memory of past outcomes. I pre-registered a replay benchmark with pass bars frozen before any run and a numbered amendment log: 14 datasets, 6 candidate models, 3 seeds.",
          "Result: 58–74% cheaper than always using the premium model, at 92–104% of its accuracy. Two of three seeds passed under strict scoring, and the failing seed is disclosed. A learning-curve test failed its pass bar as scored, and I reported it as a fail. Two pre-registered hypotheses were refuted.",
          "Along the way I found that memory recall was ignoring the query entirely, so my earlier router benchmark runs had to be redone; a colleague merged the final fix. I also threw out my own earlier demo numbers after auditing them as best-of-several.",
        ],
      },
      {
        heading: "Agent A/B on Terminal-Bench",
        paragraphs: [
          "I built a harness that runs Terminal-Bench 2.0 on Claude Code with and without the memory plugin, in Docker: 20 tasks, 2 epochs, 2 arms, 80 trials. Each trial gets an integrity verdict, and a preflight gate aborts the sweep before any spend if the setup is wrong.",
          "With memory, 32 of 40 trials resolved; without, 30 of 40. A paired sign test gave p = 0.125, so the difference is not significant, and steps, tokens and cost were a true null. I reported it that way. The rig also produced a ledger of 18 plugin defects, including one where headless Claude Code never stored a lesson.",
        ],
      },
      {
        heading: "Tracing a null to its cause",
        paragraphs: [
          "When memory showed no benefit on a repo-learning task, I traced why with a five-stage funnel and an oracle-lesson probe: lesson generation, not retrieval, capped transfer at 3.5%. I proposed fixes at file-and-line level in the engine's Rust source.",
        ],
      },
    ],
    limits: [
      "Nothing ran end to end through a real ElevenLabs call. Every voice number comes from a harness driving the relay with synthetic callers.",
      "The voice latency figures come from a self-hosted instance under emulation on a laptop, not hosted latency, and the 150 ms budget is one I set.",
      "The 13% and 87% figures sit on different item sets (300 items, and the 226-item subset), as the pre-registration requires.",
      "The router figures come from offline replay of recorded outcomes with simulated feedback. They are not live traffic and not a client result.",
      "The fleet demo is a single run.",
      "The Terminal-Bench and repo-learning A/B runs showed no significant benefit from memory. They show the method, not a win.",
      "Most of these studies sit in private repos. The voice and fleet repos are public.",
    ],
    evidence: [
      { label: "Voice benchmark repo (public)", href: "https://github.com/MubitLabs/Mubit-x-Voice-Agents-Demo" },
      { label: "Fleet demo repo (public)", href: "https://github.com/e1daru/mubit-fleet-demo" },
      { label: "Fleet demo storyboard", href: "/storyboard.html" },
    ],
    stack: ["Python", "TypeScript", "Docker", "Terminal-Bench 2.0", "ElevenLabs Agents", "LLM judges"],
  },
  {
    // evidence: Mubit Memory plugin for Claude Code and Codex (all figures); public repo checked with gh 29 Nov 2026
    slug: "memory-plugin",
    title: "Memory plugin for Claude Code and Codex",
    lede: "A plugin that gives Claude Code and the Codex CLI persistent memory: it records work, brings relevant past lessons into each prompt, and credits which lessons helped. It was Mubit's public product for prospective clients to try its memory without integrating it.",
    bestFor: "AI engineering and developer relations",
    summary: {
      context:
        "Prospective clients needed to see Mubit's memory work inside their own coding agent before integrating it. Client engineers used the plugin, and so did the Mubit team.",
      share:
        "Effectively the sole author: 631 of 633 commits across the plugin and its predecessor repo, and 311 of 313 on the current public repo's main branch. I made the first commit.",
      result:
        "Shipped 9 versions in about four weeks (0.9.0 to 0.13.2), with one memory shared by Claude Code and Codex.",
    },
    stats: [
      { value: "631 / 633", label: "commits, plugin and predecessor repo" },
      { value: "9", label: "versions in about four weeks" },
      { value: "−37%", label: "declared context cost, 4,787 → 3,009 tokens" },
      { value: "≈ $0.02", label: "overhead per turn, two A/B runs" },
    ],
    sections: [
      {
        heading: "What it does",
        bullets: [
          "11 hook events, an MCP server, and 15 slash commands per host, on 2 hosts (Claude Code and the Codex CLI).",
          "Memory scoping: lesson scope defaults, delivery across runs, run and subagent linking.",
          "Pins, resume briefings and hand-off between sessions.",
          "A local dashboard and a status line.",
          "First-run sign-in, fixed against an 11-scenario matrix.",
        ],
      },
      {
        heading: "Cutting context cost",
        paragraphs: [
          "Every tool a plugin exposes costs context in every session. I wrote a script that boots the real MCP server and counts what the model sees: 6,254 tokens for all 21 tools unfiltered. Across two changes I cut the default tools from 13 to 7 and the declared context cost from 4,787 to 3,009 tokens.",
        ],
      },
      {
        heading: "The MCP launcher",
        paragraphs: [
          "The plugin bundles Mubit's MCP server, a colleague's package, behind a launcher I wrote: environment ordering, an egress guard that pins scope and run id and scrubs secrets, compact results, and server instructions.",
        ],
      },
      {
        heading: "Security and testing",
        paragraphs: [
          "I added leak scanning to CI, so every commit is checked for secrets before it lands.",
          "Tests: about 2,250 test cases in 109 files (counted statically), a fake backend server for end-to-end walkthroughs, and an A/B kit. Measured overhead was about $0.02 per turn, mostly cache-write tokens, replicated in two A/B runs of 28 and 42 trials.",
        ],
      },
    ],
    limits: [
      "The A/B runs measured overhead only. No recalled lessons were injected in them, so they show no memory benefit.",
      "\"Versions\" are version bumps in commits; the repo has no formal GitHub releases.",
      "Mubit's MCP server package is a colleague's work. I wrote the launcher around it.",
      "I don't have usage figures to cite.",
    ],
    evidence: [
      { label: "Public repo", href: "https://github.com/MubitLabs/plugins" },
      {
        label: "Commit history",
        href: "https://github.com/MubitLabs/plugins/commits/main",
        note: `311 of 313 commits on main by git shortlog, as of ${AS_OF}. GitHub's contributor graph counts only commits from emails linked to my account, so it shows fewer`,
      },
      {
        label: "My merged pull requests",
        href: "https://github.com/MubitLabs/plugins/pulls?q=is%3Apr+is%3Amerged+author%3Ae1daru",
        note: `36 in the current repo, as of ${AS_OF}`,
      },
      { label: "Developer docs (docs.mubit.ai)", href: "https://docs.mubit.ai" },
    ],
    stack: ["TypeScript", "JavaScript", "Node 20+", "MCP", "Claude Code hooks", "Codex CLI", "node:test", "GitHub Actions"],
  },
  {
    // evidence: Minima section (share, features, versions, do-not-claim); London AI Hack (95.3%, 75%, 6.8 points, Gemini Flash only)
    slug: "minima",
    title: "Minima: a cost-aware terminal coding agent",
    lede: "Minima routes each task to the cheapest model likely to clear its quality bar, using Mubit's memory of past outcomes. Clients used it with Mubit to cut token spend. I'm its second-largest contributor and built much of the agent harness.",
    bestFor: "AI engineering and full-stack",
    summary: {
      context:
        "Minima started as a service that recommends the cheapest model likely to succeed, and from July also shipped as a terminal coding agent you can install with Homebrew.",
      share:
        "Second-largest contributor: 262 of 735 commits on main (about 36%) and 96 pull requests merged. The server, the routing engine and cutting the releases were colleagues' work.",
      result:
        "Authored the main features in v0.12 to v0.15: the plan-and-verify workflow, the harness work shipped in v0.14.4, and the local dashboard in v0.15.0.",
    },
    stats: [
      { value: "36%", label: "of commits on main (262 of 735)" },
      { value: "v0.14.4", label: "release that shipped my harness work" },
      { value: "21", label: "launch bugs fixed in two days" },
      { value: "95%", label: "cheaper in a live demo, success down 6.8 points" },
    ],
    sections: [
      {
        heading: "Plan and verify",
        paragraphs: [
          "A plan spine where every step carries a verify command that must pass, with approve, revise or cancel on exit. I built it as 21 numbered milestones and wrote its plan and design docs.",
        ],
      },
      {
        heading: "Harness work, shipped in v0.14.4",
        bullets: [
          "Bounded-output file and shell tools, and an artifact store with garbage collection.",
          "An edit engine with an edit guard, plus checkpoint and rewind.",
          "Compaction, background shell jobs and typed sub-agent outputs.",
          "A guard against server-side request forgery on web fetches.",
          "A dependency-free language-server diagnostics client.",
        ],
      },
      {
        heading: "Dashboard, launch fixes and v0.15.0",
        paragraphs: [
          "A read-only local dashboard over the agent's ledger: runs, plans, costs, memories and gate verdicts, with a token required on every route. It shipped in v0.15.0.",
          "At launch I fixed 21 numbered bugs over two days: rendering, permission scoping, queueing, cost accuracy, abort and resume, a stream watchdog and a memory-leak guard. For v0.15.0 I added image input from the clipboard, an external-editor composer, project config that can only tighten safety settings, user keymaps, a commit tool and a per-commit cost ledger.",
        ],
      },
      {
        heading: "Live routing demo at a London AI hackathon",
        paragraphs: [
          "For the London AI Hack on 27 June 2026, where Mubit was a sponsor, I built a live demo of Minima routing pull-request review sub-tasks. Over 20 iterations on 11 tasks it was 95.3% cheaper and 75% faster than a single-pass all-Opus baseline, with success down 6.8 points. Every routed call went to Gemini Flash models.",
        ],
      },
      {
        heading: "Editor integration (built, not released)",
        paragraphs: [
          "I built an Agent Client Protocol server so the full agent runs inside Zed, JetBrains and VS Code. It is merged to a research branch; the pull request to main is still open.",
        ],
      },
    ],
    limits: [
      "Releases were cut by a colleague. I authored features that went into v0.12 to v0.15.",
      "The routing server, the engine and the classifier training are colleagues' work.",
      "The demo's 95% saving is one demo on 11 tasks, not a client result.",
      "The pull requests were stacked, so the count is not a count of independent features.",
    ],
    evidence: [
      { label: "Public repo", href: "https://github.com/MubitLabs/minima" },
      {
        label: "Commit history",
        href: "https://github.com/MubitLabs/minima/commits/main",
        note: `262 of 735 commits on main by git shortlog, as of ${AS_OF}. GitHub's contributor graph counts only commits from emails linked to my account, so it shows fewer`,
      },
      {
        label: "My merged pull requests",
        href: "https://github.com/MubitLabs/minima/pulls?q=is%3Apr+is%3Amerged+author%3Ae1daru",
        note: `96, as of ${AS_OF}`,
      },
      { label: "London routing demo repo", href: "https://github.com/e1daru/minima-demo" },
    ],
    stack: ["TypeScript", "Bun", "Terminal UI", "SQLite", "JSON-RPC", "GitHub Actions"],
  },
];

export const findCaseStudy = (slug: string | undefined) => caseStudies.find((c) => c.slug === slug);
