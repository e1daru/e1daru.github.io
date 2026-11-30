import { Link } from "react-router-dom";
import { FileText, Github, Linkedin, Mail } from "lucide-react";
import FadeIn from "./FadeIn";
import { profile } from "@/data/profile";

const secondary =
  "inline-flex items-center gap-2 h-11 px-4 rounded-lg border border-zinc-700 text-sm text-zinc-300 hover:border-zinc-500 hover:text-zinc-100 transition-colors";

export default function Hero() {
  return (
    <section id="hero" className="min-h-[78vh] flex items-center pt-24 pb-10">
      <div className="page-center">
        <FadeIn>
          <h1 className="font-mono text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-100 tracking-tight leading-tight">
            {profile.name}
          </h1>
        </FadeIn>

        <FadeIn delay={0.08}>
          <p className="mt-3 font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-cyan-400 leading-tight">
            {profile.title}
          </p>
        </FadeIn>

        <FadeIn delay={0.16}>
          <p className="mt-6 text-lg md:text-xl text-zinc-300 max-w-3xl leading-relaxed">
            {profile.proof}
          </p>
        </FadeIn>

        <FadeIn delay={0.24}>
          <p className="mt-7 inline-flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-2 gap-y-1 font-mono text-sm text-zinc-400 border border-zinc-800 bg-zinc-900/40 rounded-lg px-4 py-2.5">
            <span className="inline-flex items-center gap-2 text-emerald-400">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
              status:
            </span>
            {profile.status.map((s, i) => (
              <span key={s}>
                {i > 0 && <span aria-hidden="true" className="hidden sm:inline text-zinc-500 mr-2">·</span>}
                {s}
              </span>
            ))}
          </p>
        </FadeIn>

        <FadeIn delay={0.32}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to={profile.cvPage}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-cyan-400 text-zinc-950 text-sm font-semibold hover:bg-cyan-300 transition-colors"
            >
              <FileText size={16} aria-hidden="true" /> View CVs
            </Link>
            <a href={profile.github} target="_blank" rel="noreferrer" className={secondary}>
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className={secondary}>
              <Linkedin size={16} aria-hidden="true" /> LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className={secondary}>
              <Mail size={16} aria-hidden="true" /> Email
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
