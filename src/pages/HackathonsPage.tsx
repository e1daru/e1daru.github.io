import { ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import PhotoGrid from "@/components/PhotoGrid";
import usePageTitle from "@/hooks/usePageTitle";
import { intro, roleLabel, visibleEvents, type HackEvent, type HackRole } from "@/data/hackathons";
import { profile } from "@/data/profile";

// Organising leads: a system built and run, with numbers, is the strongest evidence here.
const groups: { title: string; roles: HackRole[] }[] = [
  { title: "Organising", roles: ["organiser"] },
  { title: "Judging", roles: ["judge", "sponsor-judge"] },
  { title: "Sponsor and developer relations", roles: ["sponsor"] },
];

function List({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="mt-5">
      <h4 className="font-mono text-sm text-zinc-300 mb-2">{title}</h4>
      <ul className="space-y-2 text-zinc-400 leading-relaxed">
        {items.map((i) => (
          <li key={i} className="flex gap-3">
            <span aria-hidden="true" className="text-cyan-400 font-mono">▹</span>
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function EventCard({ e }: { e: HackEvent }) {
  return (
    <article
      className={`rounded-xl border p-6 md:p-8 ${
        e.status === "draft" ? "border-dashed border-amber-400/50 bg-amber-400/[0.03]" : "border-zinc-800 bg-zinc-900/40"
      }`}
    >
      {e.status === "draft" && (
        <p className="mb-4 font-mono text-[0.78rem] text-amber-300">
          Draft: shown on localhost only. Fill in src/data/hackathons.ts and set status to "verified".
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono text-[0.78rem] uppercase tracking-wider text-cyan-300 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-3 py-1">
          {roleLabel[e.role]}
        </span>
        <h3 className="font-mono text-xl md:text-2xl font-bold text-zinc-100">{e.name}</h3>
      </div>
      <p className="mt-2 font-mono text-sm text-zinc-400">
        {e.organiser} · {e.date} · {e.city}
      </p>
      <p className="mt-4 text-zinc-300 leading-relaxed max-w-3xl">{e.summary}</p>
      <div className="max-w-3xl">
        <List title="What I did" items={e.facts} />
        <List title="What I judged on" items={e.criteria} />
        <List title="What stood out" items={e.observations} />
      </div>
      {!!e.links?.length && (
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
          {e.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 py-1 font-mono text-sm text-cyan-400 hover:text-cyan-300"
            >
              {l.label} <ExternalLink size={13} aria-hidden="true" />
            </a>
          ))}
        </div>
      )}
      <PhotoGrid photos={e.photos} />
    </article>
  );
}

export default function HackathonsPage() {
  usePageTitle("Hackathons and developer relations");
  const events = visibleEvents(import.meta.env.DEV);
  const hasPhotos = events.some((e) => e.photos.length > 0);

  return (
    <Layout>
      <NavBar />
      <main>
        <PageHero eyebrow="Hackathons · Mubit" title="Hackathons and developer relations" lede={intro} />

        <div className="page-center space-y-14 pb-8">
          {groups.map((g) => {
            const list = events.filter((e) => g.roles.includes(e.role));
            if (!list.length) return null;
            return (
              <section key={g.title}>
                <FadeIn>
                  <h2 className="font-mono text-sm uppercase tracking-wider text-zinc-400 mb-5">{g.title}</h2>
                </FadeIn>
                <div className="space-y-6">
                  {list.map((e) => (
                    <FadeIn key={e.slug}>
                      <EventCard e={e} />
                    </FadeIn>
                  ))}
                </div>
              </section>
            );
          })}

          {hasPhotos && (
            <p className="text-sm text-zinc-400">
              If you appear in a photo here and would like it removed,{" "}
              <a href={`mailto:${profile.email}`} className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/40 underline-offset-4">
                email me
              </a>{" "}
              and I'll take it down.
            </p>
          )}
        </div>
      </main>
      <Footer />
    </Layout>
  );
}
