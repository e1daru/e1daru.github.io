import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import FadeIn from "./FadeIn";

type Props = {
  eyebrow: string;
  title: string;
  lede?: string;
  back?: { to: string; label: string; state?: unknown };
  children?: React.ReactNode;
};

export default function PageHero({ eyebrow, title, lede, back, children }: Props) {
  return (
    <section className="pt-24 pb-10 md:pt-32 md:pb-14">
      <div className="page-center">
        <FadeIn>
          <Link
            to={back?.to ?? "/"}
            state={back?.state}
            className="inline-flex items-center gap-2 py-2 text-sm text-zinc-400 hover:text-cyan-400 transition-colors mb-6"
          >
            <ArrowLeft size={16} aria-hidden="true" /> {back?.label ?? "Back to home"}
          </Link>
        </FadeIn>
        <FadeIn delay={0.05}>
          <p className="font-mono text-cyan-400 text-sm mb-3">{eyebrow}</p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1 className="font-mono text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-100 tracking-tight leading-tight max-w-4xl">
            {title}
          </h1>
        </FadeIn>
        {lede && (
          <FadeIn delay={0.15}>
            <p className="mt-5 text-lg md:text-xl text-zinc-300 max-w-3xl leading-relaxed">{lede}</p>
          </FadeIn>
        )}
        {children && <FadeIn delay={0.2}>{children}</FadeIn>}
      </div>
    </section>
  );
}
