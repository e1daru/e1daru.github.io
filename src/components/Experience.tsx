import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import FadeIn from "./FadeIn";
import SectionHeading from "./SectionHeading";
import { earlierRoles, mubit } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-14 md:py-20">
      <div className="page-center">
        <SectionHeading number="01." title="Experience" />

        <FadeIn>
          <article className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 sm:p-6 md:p-8">
            <header className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-6">
              <div>
                <h3 className="font-mono text-xl md:text-2xl font-bold text-zinc-100">
                  {mubit.title}
                  <span className="font-normal text-zinc-400"> · {mubit.titleNote}</span>
                </h3>
                <p className="mt-1 text-base">
                  <span className="font-mono font-semibold text-cyan-400">{mubit.company}</span>
                  <span className="text-zinc-400"> · {mubit.companyLine}</span>
                </p>
              </div>
              <p className="font-mono text-sm text-zinc-400 md:text-right md:whitespace-nowrap md:pt-1.5">
                {mubit.dates} · {mubit.location}
              </p>
            </header>

            <p className="mt-5 text-zinc-300 leading-relaxed max-w-3xl">{mubit.context}</p>

            <ul className="mt-5 space-y-3 max-w-3xl">
              {mubit.outcomes.map((o) => (
                <li key={o.lead} className="flex gap-3 text-zinc-400 leading-relaxed">
                  <span aria-hidden="true" className="text-cyan-400 font-mono mt-0.5">▹</span>
                  <span>
                    <span className="text-zinc-100 font-medium">{o.lead}</span> {o.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2">
              <span className="font-mono text-sm text-zinc-400 mr-1">Evidence:</span>
              {mubit.evidence.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-mono text-cyan-300 bg-cyan-400/10 border border-cyan-400/20 rounded-full px-3 py-1 hover:bg-cyan-400/20 transition-colors"
                >
                  {l.label} <ExternalLink size={12} aria-hidden="true" />
                </a>
              ))}
            </div>

            <p className="mt-6 text-sm text-zinc-400 leading-relaxed border-l-2 border-cyan-400/40 pl-4 max-w-3xl">
              <span className="text-zinc-300 font-medium">How I work: </span>
              {mubit.aiNote}
            </p>
          </article>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h3 className="mt-12 mb-4 font-mono text-sm uppercase tracking-wider text-zinc-400">Before Mubit</h3>
          <ul className="divide-y divide-zinc-800 border-y border-zinc-800">
            {earlierRoles.map((r) => (
              <li key={r.org} className="py-4 grid gap-1 md:grid-cols-[1fr_auto] md:gap-x-8">
                <p className="text-zinc-200">
                  <span className="font-mono font-medium">{r.org}</span>
                  <span className="text-zinc-400"> · {r.role}</span>
                </p>
                <p className="font-mono text-sm text-zinc-400 md:text-right md:row-span-2">{r.dates}</p>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-3xl">
                  {r.text}{" "}
                  <Link
                    to={r.link.to}
                    className="text-cyan-400 hover:text-cyan-300 whitespace-nowrap underline decoration-cyan-400/40 underline-offset-4"
                  >
                    {r.link.label}
                    <ArrowUpRight size={13} aria-hidden="true" className="inline ml-0.5 -mt-0.5" />
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
