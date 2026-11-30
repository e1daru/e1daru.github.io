import { Download, Eye } from "lucide-react";
import Layout from "@/components/Layout";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import usePageTitle from "@/hooks/usePageTitle";
import { CV_UPDATED, cvs, type CV } from "@/data/resumes";
import { profile } from "@/data/profile";

function CVCard({ cv }: { cv: CV }) {
  const fileLabel = `(PDF, ${cv.sizeKB} KB)`;
  return (
    <article
      className={`flex flex-col h-full rounded-xl border ${
        cv.primary ? "border-cyan-400/40 bg-zinc-900/50 p-6 md:p-8" : "border-zinc-800 bg-zinc-900/30 p-6"
      }`}
    >
      {cv.primary && (
        <p className="mb-3 self-start font-mono text-[0.78rem] uppercase tracking-wider text-cyan-300 bg-cyan-400/10 border border-cyan-400/30 rounded-full px-3 py-1">
          Primary
        </p>
      )}
      <h3 className={`font-mono font-bold text-zinc-100 ${cv.primary ? "text-2xl" : "text-xl"}`}>{cv.role}</h3>
      <p className="mt-1 text-sm font-mono text-zinc-400">{cv.titles}</p>

      <dl className="mt-5 space-y-3 text-sm leading-relaxed">
        <div>
          <dt className="font-mono text-zinc-300">Best for</dt>
          <dd className="text-zinc-400">{cv.bestFor}</dd>
        </div>
        <div>
          <dt className="font-mono text-zinc-300">Leads with</dt>
          <dd className="text-zinc-400">{cv.leadsWith}</dd>
        </div>
      </dl>

      <ul className="mt-4 space-y-1.5 text-sm text-zinc-400 flex-1">
        {cv.proof.map((p) => (
          <li key={p} className="flex gap-2.5">
            <span aria-hidden="true" className="text-cyan-400 font-mono">▹</span>
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={cv.file}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-2 h-11 px-4 rounded-lg text-sm font-semibold transition-colors ${
            cv.primary ? "bg-cyan-400 text-zinc-950 hover:bg-cyan-300" : "border border-cyan-400/40 text-cyan-400 hover:bg-cyan-400/10"
          }`}
        >
          <Eye size={16} aria-hidden="true" />
          View<span className="sr-only"> {cv.role} CV</span> {fileLabel}
          <span className="sr-only">, opens in a new tab</span>
        </a>
        <a
          href={cv.file}
          download
          className="inline-flex items-center gap-2 h-11 px-4 rounded-lg border border-zinc-700 text-sm text-zinc-300 hover:border-zinc-500 hover:text-zinc-100 transition-colors"
        >
          <Download size={16} aria-hidden="true" />
          Download<span className="sr-only"> {cv.role} CV {fileLabel}</span>
        </a>
      </div>
    </article>
  );
}

export default function ResumePage() {
  usePageTitle("CVs");
  const primary = cvs.filter((c) => c.primary);
  const others = cvs.filter((c) => !c.primary);

  return (
    <Layout>
      <NavBar />
      <main>
        <PageHero
          eyebrow="CV"
          title="One record of work, four emphases"
          lede="I'm aiming at forward deployed and AI engineering roles. If you're hiring for full-stack or developer relations work, there's a version that leads with that evidence."
        >
          <p className="mt-5 font-mono text-sm text-zinc-400">
            Updated {CV_UPDATED} · every version draws on the same record, with the same dates and titles; the
            tagline, summary and order change to lead with the most relevant evidence.
          </p>
        </PageHero>

        <div className="page-center pb-8">
          <h2 className="sr-only">Primary CVs</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {primary.map((cv, i) => (
              <FadeIn key={cv.id} delay={i * 0.06} className="h-full">
                <CVCard cv={cv} />
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <h2 className="mt-14 mb-5 font-mono text-sm uppercase tracking-wider text-zinc-400">Also tailored for</h2>
          </FadeIn>
          <div className="grid gap-5 md:grid-cols-2">
            {others.map((cv, i) => (
              <FadeIn key={cv.id} delay={i * 0.06} className="h-full">
                <CVCard cv={cv} />
              </FadeIn>
            ))}
          </div>

          <p className="mt-10 text-sm text-zinc-400">
            The web copies leave out my phone number.{" "}
            <a href={`mailto:${profile.email}`} className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/40 underline-offset-4">
              Email me
            </a>{" "}
            and I'll send it, or a version for a specific role.
          </p>
        </div>
      </main>
      <Footer />
    </Layout>
  );
}
