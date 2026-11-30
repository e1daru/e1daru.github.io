import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import FadeIn from "./FadeIn";
import SectionHeading from "./SectionHeading";
import { earlierWork } from "@/data/projects";

export default function EarlierWork() {
  return (
    <section id="earlier" className="py-14 md:py-20">
      <div className="page-center">
        <SectionHeading number="04." title="Earlier work" />
        <FadeIn>
          <ul className="divide-y divide-zinc-800 border-y border-zinc-800">
            {earlierWork.map((p) => {
              const title = (
                <span className="font-mono text-zinc-200 group-hover:text-cyan-400 transition-colors">
                  {p.title}
                  {(p.href || p.to) && <ArrowUpRight size={14} aria-hidden="true" className="inline ml-1 -mt-0.5 text-zinc-400" />}
                </span>
              );
              return (
                <li key={p.title} className="py-4 grid gap-1 md:grid-cols-[minmax(0,18rem)_1fr_auto] md:gap-x-6 md:items-baseline">
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noreferrer" className="group">
                      {title}
                    </a>
                  ) : p.to ? (
                    <Link to={p.to} className="group">
                      {title}
                    </Link>
                  ) : (
                    title
                  )}
                  <p className="text-sm text-zinc-400 leading-relaxed">{p.text}</p>
                  <p className="text-[0.78rem] font-mono text-zinc-400 md:text-right">{p.tags.join(" · ")}</p>
                </li>
              );
            })}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
