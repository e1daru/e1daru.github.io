import { Link, useParams } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import TechTag from "@/components/TechTag";
import NotFound from "@/pages/NotFound";
import usePageTitle from "@/hooks/usePageTitle";
import { aiNote, caseStudies, findCaseStudy } from "@/data/caseStudies";

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-mono text-xl md:text-2xl font-bold text-zinc-100 mb-4">{children}</h2>;
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const cs = findCaseStudy(slug);
  usePageTitle(cs?.title);
  if (!cs) return <NotFound />;

  const others = caseStudies.filter((c) => c.slug !== cs.slug);

  return (
    <Layout>
      <NavBar />
      <main>
        <PageHero
          eyebrow={`Case study · Mubit · ${cs.bestFor}`}
          title={cs.title}
          lede={cs.lede}
          back={{ to: "/", label: "Back to selected work", state: { scrollTo: "work" } }}
        />

        <section className="pb-12">
          <div className="page-center">
            <FadeIn>
              <dl className="grid gap-px bg-zinc-800 border border-zinc-800 rounded-xl overflow-hidden md:grid-cols-3">
                {(
                  [
                    ["Context", cs.summary.context],
                    ["My share", cs.summary.share],
                    ["Result", cs.summary.result],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k} className="bg-[#0d0d14] p-5 md:p-6">
                    <dt className="font-mono text-sm text-cyan-400 mb-2">{k}</dt>
                    <dd className="text-zinc-300 leading-relaxed">{v}</dd>
                  </div>
                ))}
              </dl>
            </FadeIn>

            <FadeIn delay={0.05}>
              <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
                {cs.stats.map((s) => (
                  <div key={s.label} className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-4 md:p-5">
                    <p className="font-mono text-2xl md:text-3xl font-bold text-zinc-100">{s.value}</p>
                    <p className="mt-1 text-sm text-zinc-400 leading-snug">{s.label}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        <div className="page-center">
          <div className="max-w-3xl space-y-12 pb-8">
            {cs.sections.map((s) => (
              <FadeIn key={s.heading}>
                <section>
                  <H2>{s.heading}</H2>
                  <div className="space-y-4 text-zinc-400 leading-relaxed">
                    {s.paragraphs?.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
                    {s.bullets && (
                      <ul className="space-y-2">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex gap-3">
                            <span aria-hidden="true" className="text-cyan-400 font-mono">▹</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              </FadeIn>
            ))}

            <FadeIn>
              <section className="border border-amber-400/30 bg-amber-400/[0.04] rounded-xl p-5 md:p-6">
                <H2>What this does not show</H2>
                <ul className="space-y-2 text-zinc-400 leading-relaxed">
                  {cs.limits.map((l) => (
                    <li key={l} className="flex gap-3">
                      <span aria-hidden="true" className="text-amber-400 font-mono">!</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </FadeIn>

            <FadeIn>
              <section>
                <H2>Evidence</H2>
                <ul className="space-y-2">
                  {cs.evidence.map((e) => (
                    <li key={e.href}>
                      <a
                        href={e.href}
                        target={e.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="py-1 font-mono text-cyan-400 hover:text-cyan-300"
                      >
                        {e.label}
                        <ExternalLink size={14} aria-hidden="true" className="inline ml-1.5 -mt-0.5" />
                      </a>
                      {e.note && <span className="text-sm text-zinc-400"> · {e.note}</span>}
                    </li>
                  ))}
                </ul>
              </section>
            </FadeIn>

            <FadeIn>
              <section>
                <H2>How AI was used</H2>
                <p className="text-zinc-400 leading-relaxed">{aiNote}</p>
              </section>
            </FadeIn>

            <FadeIn>
              <section>
                <H2>Stack</H2>
                <div className="flex flex-wrap gap-2">
                  {cs.stack.map((t) => (
                    <TechTag key={t} label={t} />
                  ))}
                </div>
              </section>
            </FadeIn>
          </div>

          <FadeIn>
            <nav aria-label="More work" className="mt-8 grid gap-3 md:grid-cols-3">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  to={`/work/${o.slug}`}
                  className="group rounded-xl border border-zinc-800 p-5 hover:border-cyan-400/40 transition-colors"
                >
                  <p className="font-mono text-[0.78rem] text-zinc-400 uppercase tracking-wider">Case study</p>
                  <p className="mt-1 font-mono text-zinc-100 group-hover:text-cyan-400 transition-colors">
                    {o.title}
                    <ArrowRight size={14} aria-hidden="true" className="inline ml-1.5 -mt-0.5" />
                  </p>
                </Link>
              ))}
              <Link
                to="/hackathons"
                className="group rounded-xl border border-zinc-800 p-5 hover:border-cyan-400/40 transition-colors"
              >
                <p className="font-mono text-[0.78rem] text-zinc-400 uppercase tracking-wider">Page</p>
                <p className="mt-1 font-mono text-zinc-100 group-hover:text-cyan-400 transition-colors">
                  Hackathons and developer relations
                  <ArrowRight size={14} aria-hidden="true" className="inline ml-1.5 -mt-0.5" />
                </p>
              </Link>
            </nav>
          </FadeIn>
        </div>
      </main>
      <Footer />
    </Layout>
  );
}
