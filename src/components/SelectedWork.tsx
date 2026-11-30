import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import FadeIn from "./FadeIn";
import SectionHeading from "./SectionHeading";
import { selectedWork } from "@/data/work";
import { sideProjects, type MiniProject } from "@/data/projects";

function MiniCard({ p }: { p: MiniProject }) {
  const body = (
    <>
      <p className="font-mono text-sm font-medium text-zinc-100 group-hover:text-cyan-400 transition-colors">
        {p.title}
        {(p.href || p.to) && <ArrowUpRight size={14} aria-hidden="true" className="inline ml-1 -mt-0.5 text-zinc-400 group-hover:text-cyan-400" />}
      </p>
      <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">{p.text}</p>
      <p className="mt-2 text-[0.78rem] font-mono text-zinc-400">{p.tags.join(" · ")}</p>
    </>
  );
  const cls = "group block h-full rounded-lg border border-zinc-800 p-4 hover:border-zinc-700 transition-colors";
  if (p.href)
    return (
      <a href={p.href} target="_blank" rel="noreferrer" className={cls}>
        {body}
      </a>
    );
  if (p.to)
    return (
      <Link to={p.to} className={cls}>
        {body}
      </Link>
    );
  return <div className={cls}>{body}</div>;
}

export default function SelectedWork() {
  return (
    <section id="work" className="py-14 md:py-20">
      <div className="page-center">
        <SectionHeading number="02." title="Selected work" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {selectedWork.map((w, i) => (
            <FadeIn key={w.to} delay={i * 0.06} className="h-full">
              <Link
                to={w.to}
                className="group flex flex-col h-full bg-zinc-900/40 border border-zinc-800 rounded-xl p-6 md:p-7 hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                <p className="font-mono">
                  <span className="text-3xl font-bold text-cyan-400">{w.metric}</span>
                  <span className="ml-2 text-sm text-zinc-400">{w.metricLabel}</span>
                </p>
                <h3 className="mt-4 font-mono text-lg md:text-xl font-bold text-zinc-100 group-hover:text-cyan-400 transition-colors">
                  {w.title}
                </h3>
                <p className="mt-2 text-zinc-400 leading-relaxed flex-1">{w.text}</p>
                <p className="mt-4 text-[0.78rem] font-mono text-zinc-400">{w.tags.join(" · ")}</p>
                <p className="mt-4 inline-flex items-center gap-1.5 font-mono text-sm text-cyan-400">
                  {w.to.startsWith("/work") ? "Read the case study" : "See the hackathons"}
                  <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform" />
                </p>
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1}>
          <h3 className="mt-12 mb-4 font-mono text-sm uppercase tracking-wider text-zinc-400">Side projects</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {sideProjects.map((p) => (
              <MiniCard key={p.title} p={p} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

