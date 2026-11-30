import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

type NavItem = { label: string; section?: string; to?: string };

const items: NavItem[] = [
  { label: "Experience", section: "experience" },
  { label: "Work", section: "work" },
  { label: "Hackathons", to: "/hackathons" },
  { label: "About", section: "about" },
  { label: "Contact", section: "contact" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: Escape closes it, the page behind it doesn't scroll, focus moves into it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const goToSection = (id: string) => {
    setOpen(false);
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };

  const isActive = (item: NavItem) => !!item.to && location.pathname.startsWith(item.to);

  const renderItem = (item: NavItem, mobile: boolean) => {
    const cls = mobile
      ? "text-lg text-zinc-300 hover:text-cyan-400 transition-colors py-2"
      : `text-sm transition-colors hover:text-cyan-400 py-2 ${isActive(item) ? "text-cyan-400" : "text-zinc-400"}`;
    if (item.to) {
      return (
        <Link
          key={item.label}
          to={item.to}
          onClick={() => setOpen(false)}
          aria-current={isActive(item) ? "page" : undefined}
          className={cls}
        >
          {item.label}
        </Link>
      );
    }
    return (
      <button
        key={item.label}
        type="button"
        onClick={() => goToSection(item.section!)}
        className={`${cls} bg-transparent border-none cursor-pointer`}
      >
        {item.label}
      </button>
    );
  };

  const cvActive = location.pathname.startsWith("/resume");

  return (
    <>
      <nav
        aria-label="Main"
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled || !isHome
            ? "bg-[#0a0a0f]/90 backdrop-blur-md border-b border-zinc-800/50"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="page-center flex items-center justify-between h-16">
          <Link
            to="/"
            className="font-mono text-lg font-bold text-cyan-400 hover:text-cyan-300 transition-colors py-2"
          >
            eldar.
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {items.map((item) => renderItem(item, false))}
            <Link
              to="/resume"
              aria-current={cvActive ? "page" : undefined}
              className={`text-sm font-mono border rounded px-4 py-1.5 transition-colors ${
                cvActive
                  ? "text-zinc-950 bg-cyan-400 border-cyan-400"
                  : "text-cyan-400 border-cyan-400/40 hover:bg-cyan-400/10"
              }`}
            >
              CV
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden -mr-2 p-2.5 text-zinc-300 hover:text-zinc-100 transition-colors bg-transparent border-none cursor-pointer"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="fixed inset-0 z-40 bg-[#0a0a0f]/95 backdrop-blur-md flex flex-col items-center justify-center gap-5 md:hidden"
        >
          {items.map((item) => renderItem(item, true))}
          <Link
            to="/resume"
            onClick={() => setOpen(false)}
            className="mt-2 text-lg font-mono text-cyan-400 border border-cyan-400/40 rounded px-6 py-2.5 hover:bg-cyan-400/10 transition-colors"
          >
            CV
          </Link>
        </div>
      )}
    </>
  );
}
