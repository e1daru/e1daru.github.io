import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Linkedin, Mail } from "lucide-react";
import Layout from "@/components/Layout";
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import SelectedWork from "@/components/SelectedWork";
import About from "@/components/About";
import EarlierWork from "@/components/EarlierWork";
import SectionHeading from "@/components/SectionHeading";
import FadeIn from "@/components/FadeIn";
import Footer from "@/components/Footer";
import usePageTitle from "@/hooks/usePageTitle";
import { profile } from "@/data/profile";

export default function Home() {
  usePageTitle();
  const location = useLocation();

  // Nav links on sub-pages come back here with the section to scroll to.
  useEffect(() => {
    const id = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 60);
    return () => window.clearTimeout(t);
  }, [location]);

  return (
    <Layout>
      <NavBar />
      <main>
        <Hero />
        <Experience />
        <SelectedWork />
        <About />
        <EarlierWork />

        <section id="contact" className="py-14 md:py-20">
          <div className="page-center text-center">
            <SectionHeading number="05." title="Get in touch" />
            <FadeIn>
              <p className="text-zinc-400 leading-relaxed mb-8 max-w-xl mx-auto">
                I'm looking for forward deployed and AI engineering roles in London. Email is the fastest way to reach
                me.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-cyan-400 text-zinc-950 text-sm font-semibold hover:bg-cyan-300 transition-colors"
                >
                  <Mail size={16} aria-hidden="true" /> {profile.email}
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-lg border border-zinc-700 text-sm text-zinc-300 hover:border-zinc-500 hover:text-zinc-100 transition-colors"
                >
                  <Linkedin size={16} aria-hidden="true" /> LinkedIn
                </a>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
      <Footer />
    </Layout>
  );
}
