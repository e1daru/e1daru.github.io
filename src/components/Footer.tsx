import { Link } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

const icon = "p-2.5 text-zinc-400 hover:text-cyan-400 transition-colors";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-10 mt-16">
      <div className="page-center flex flex-col items-center gap-4 text-center">
        <div className="flex justify-center gap-2">
          <a href={profile.github} target="_blank" rel="noreferrer" className={icon} aria-label="GitHub">
            <Github size={20} aria-hidden="true" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={icon} aria-label="LinkedIn">
            <Linkedin size={20} aria-hidden="true" />
          </a>
          <a href={`mailto:${profile.email}`} className={icon} aria-label="Email">
            <Mail size={20} aria-hidden="true" />
          </a>
        </div>
        <p className="text-zinc-400 text-sm font-mono">
          {profile.name} · {profile.title} · London ·{" "}
          <Link to="/resume" className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-400/40 underline-offset-4">
            CVs
          </Link>
        </p>
      </div>
    </footer>
  );
}
