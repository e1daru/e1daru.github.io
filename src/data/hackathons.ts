import type { LinkItem } from "./profile";

// The /hackathons page. Each event carries its own role; nothing is pooled into "N hackathons judged".
// Numbers stay at my own slice; an event-wide total is labelled as the organiser's figure.
//
// Adding an event or photos later is one edit here:
//   1. Put photos in public/hackathons/<slug>/ (strip GPS data; 3:2 crop reads best).
//   2. Add one entry per photo to that event's `photos`, with its pixel width and height.
//   3. Set `status: "verified"` once every field is filled and backed. Drafts only render on localhost.
// Photos of other identifiable people need their written OK (`consent: "written"`).

export type HackRole = "organiser" | "judge" | "sponsor-judge" | "sponsor";

export const roleLabel: Record<HackRole, string> = {
  organiser: "Organiser",
  judge: "Judge",
  "sponsor-judge": "Sponsor-track judge",
  sponsor: "Sponsor representative",
};

export type Photo = {
  src: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
  credit?: string;
  consent: "self" | "written" | "no-identifiable-people";
};

export type HackEvent = {
  slug: string;
  name: string;
  role: HackRole;
  status: "verified" | "draft";
  organiser: string;
  date: string;
  city: string;
  summary: string;
  facts?: string[];
  // what I looked for and what stood out (judging); the research says this is what turns "I judged" into evidence
  criteria?: string[];
  observations?: string[];
  links?: LinkItem[];
  photos: Photo[];
};

export const intro =
  // evidence: ACHIEVEMENTS.md "Stated by me (27 Nov 2026)": developer relations at five hackathons, as host or sponsor
  "I represented Mubit at five hackathons, as host or sponsor: getting developers started on the product, and running our own launch event end to end.";

export const events: HackEvent[] = [
  {
    // evidence: Night Shift launch hackathon (October 2026); bank.toml [bullets.hackathon], [bullets.hackathon_ops], [bullets.judging_cost]
    slug: "night-shift",
    name: "Night Shift",
    role: "organiser",
    status: "verified",
    organiser: "Mubit (its own launch hackathon)",
    date: "23–25 Oct 2026",
    city: "London",
    summary:
      "Mubit's 42-hour overnight launch hackathon, with 68 registered teams. I was the main organiser and the sole engineer on the system that ran it, built in 13 days.",
    facts: [
      "Built a Claude-powered Discord bot, job-queue worker and organiser dashboard (Python, FastAPI, Postgres), test-first with about 2,000 tests. It handled team sign-up, check-in reviews against GitHub commits, rule-violation flags, reminders and submissions.",
      "In production it ran 125,000 background jobs with 5 failures, and I deployed 6 fixes live during the event.",
      "The AI judging pipeline ran submissions in locked-down containers behind an egress proxy, with four Claude judges and a Codex code audit per project. It produced a ranked shortlist; the human judges decided the winners.",
      "The bot's 673 Claude calls in production cost $11.49. In the judging pipeline, staggering the judges to reuse the prompt cache cut one project's cost from $1.89 to $0.67.",
      "Invited 370 past hackathon builders, and published a 56-project showcase the day after.",
    ],
    photos: [],
  },
  {
    // evidence: Night Shift section, "London AI Hack, 27 June 2026 (Mubit was a sponsor)"; NETWORK.md ({Tech: Europe} ran it)
    slug: "london-ai-hack",
    name: "London AI Hack",
    role: "sponsor",
    status: "verified",
    organiser: "{Tech: Europe}",
    date: "27 Jun 2026",
    city: "London",
    summary:
      "Mubit was a sponsor. I built and ran a live demo of Minima routing pull-request review sub-tasks to cheaper models, and helped builders get started with Mubit.",
    facts: [
      "Over 20 iterations on 11 tasks, the demo was 95.3% cheaper and 75% faster than a single-pass all-Opus baseline, with success down 6.8 points.",
    ],
    links: [{ label: "Demo repo", href: "https://github.com/e1daru/minima-demo" }],
    photos: [],
  },
  // ---- Drafts: shown on localhost only, never on the live site. Fill in, then set status: "verified".
  {
    slug: "judged-event-1",
    name: "Judged hackathon (name to add)",
    role: "judge",
    status: "draft",
    organiser: "Organiser to add",
    date: "Date to add",
    city: "City to add",
    summary: "Your role and slice, e.g. \"Judged the 15 submissions in the X track.\"",
    criteria: ["What you scored on (the event's rubric)"],
    observations: ["Two or three things that separated strong entries from weak ones"],
    links: [],
    photos: [],
  },
  {
    slug: "sponsor-event-1",
    name: "Sponsor hackathon (name to add)",
    role: "sponsor",
    status: "draft",
    organiser: "Organiser to add",
    date: "Date to add",
    city: "City to add",
    summary: "What you did there: office hours, workshop, demo, helping teams build on Mubit.",
    links: [],
    photos: [],
  },
];

export const visibleEvents = (dev: boolean) => events.filter((e) => dev || e.status === "verified");
