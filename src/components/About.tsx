import FadeIn from "./FadeIn";
import SectionHeading from "./SectionHeading";
import TechTag from "./TechTag";
import { education, skills } from "@/data/projects";

export default function About() {
  return (
    <section id="about" className="py-14 md:py-20">
      <div className="page-center">
        <SectionHeading number="03." title="About" />

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 md:gap-12 items-start">
          <FadeIn>
            <div className="space-y-4 text-zinc-400 leading-relaxed max-w-3xl">
              {/* evidence: education (bank.toml); Stated by me (26 and 27 Nov 2026); RESUME.md "Thirty seconds, spoken" */}
              <p>
                I studied business and computer science at UNC Chapel Hill, then joined Mubit in London as its first
                engineering hire. A lot of my work there sat between the product and the people using it: a plugin
                prospective clients could try without integrating anything, benchmarks and demos for clients,
                the developer docs, and the hackathons where developers met the product.
              </p>
              <p>
                The business degree is why I like that seat. I want to understand what a customer is trying to get done
                before I build, and then show them evidence that it worked. I'm looking for forward deployed or AI
                engineering work in London, where shipping fast and measuring honestly both count.
              </p>

              <div className="pt-2">
                <p className="text-zinc-200 font-medium">{education.school}</p>
                <p className="text-sm font-mono text-zinc-400">{education.detail}</p>
                <p className="mt-1 text-sm">{education.degree}</p>
                <p className="mt-1 text-sm">{education.extras}</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.12}>
            <div className="mx-auto md:mx-0 relative w-56 h-56 md:w-64 md:h-64 rounded-lg overflow-hidden border-2 border-zinc-800 group">
              <img
                src="/profile-photo.jpg"
                alt="Eldar Utiushev"
                width={482}
                height={512}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-cyan-400/10 group-hover:bg-transparent transition-colors duration-500" />
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.15}>
          <dl className="mt-10 grid gap-4 md:grid-cols-2">
            {skills.map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-sm text-zinc-300 mb-2">{s.label}</dt>
                <dd className="flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <TechTag key={i} label={i} />
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </section>
  );
}
