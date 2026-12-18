import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/data/portfolio";
import { lockPageScroll, unlockPageScroll } from "./scroll-lock";

const SECTIONS = [
  { id: "home", label: "Hero" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "services", label: "What I Do" },
  { id: "design", label: "Design Studio" },
  { id: "experience", label: "Experience" },
  { id: "leadership", label: "Leadership" },
  { id: "achievements", label: "Achievements" },
  { id: "talents", label: "My Talents" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      let current = "home";
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.38) {
          current = sec.id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      lockPageScroll();
      return () => unlockPageScroll();
    }
    return undefined;
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      {/* Top red scroll progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[80] pointer-events-none origin-left bg-gradient-to-r from-[#e10600] via-[#ff1a1a] to-white/90"
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* Slim top navigation bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 pt-[env(safe-area-inset-top,0px)] ${
          scrolled
            ? "bg-[#050505]/78 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left monogram */}
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 group min-h-[44px]"
            aria-label="Hari Vignesh L. Home"
          >
            <span className="w-9 h-9 rounded-lg border border-[#ff1a1a]/60 bg-[#e10600]/15 flex items-center justify-center font-display text-lg tracking-wider text-white group-hover:bg-[#e10600] group-hover:shadow-[0_0_20px_rgba(255,26,26,0.65)] transition-all">
              {profile.monogram}
            </span>
            <span className="hidden sm:inline text-[11px] font-semibold tracking-[0.22em] uppercase text-white/70 group-hover:text-white transition-colors">
              HARI VIGNESH
            </span>
          </a>

          {/* Centered tiny uppercase links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const id = item.href.slice(1);
              const isActive =
                active === id ||
                (id === "experience" && ["leadership", "achievements"].includes(active));
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-full text-[11px] font-semibold tracking-[0.2em] uppercase transition-all ${
                    isActive
                      ? "text-white bg-white/10 border border-[#ff1a1a]/50 shadow-[0_0_16px_rgba(255,26,26,0.25)]"
                      : "text-white/65 hover:text-white border border-transparent"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA + Mobile burger */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#e10600] hover:bg-[#ff1a1a] text-white text-[11px] font-bold tracking-[0.2em] uppercase shadow-[0_0_24px_rgba(225,6,0,0.5)] hover:shadow-[0_0_32px_rgba(255,26,26,0.75)] transition-all min-h-[40px]"
            >
              HIRE ME
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 bg-white/5 text-white hover:border-[#ff1a1a]"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Right-edge dot navigator (desktop) */}
      <aside
        aria-label="Section progress"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col gap-2.5"
      >
        {SECTIONS.map((sec) => {
          const isCurrent = active === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              aria-label={`Jump to ${sec.label}`}
              title={sec.label}
              className="group flex items-center justify-end gap-2 py-0.5"
            >
              <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-semibold tracking-[0.18em] uppercase text-white/75 bg-black/80 px-2 py-0.5 rounded border border-white/10">
                {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  isCurrent
                    ? "w-2.5 h-2.5 bg-[#ff1a1a] shadow-[0_0_12px_#ff1a1a]"
                    : "w-1.5 h-1.5 bg-white/25 group-hover:bg-white/70"
                }`}
              />
            </a>
          );
        })}
      </aside>

      {/* Mobile full-screen menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[75] bg-[#050505]/96 backdrop-blur-2xl flex flex-col justify-between p-6 pt-[calc(24px+env(safe-area-inset-top,0px))] pb-[calc(24px+env(safe-area-inset-bottom,0px))]"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-2xl tracking-wider">
              {profile.monogram}
              <span className="text-[#ff1a1a]">.</span>
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="w-11 h-11 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-3 my-auto">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-4 py-2 border-b border-white/10 group"
              >
                <span className="font-mono-hud text-xs text-[#ff1a1a]">0{idx + 1}</span>
                <span className="font-display text-4xl tracking-tight uppercase text-white group-hover:text-[#ff1a1a] transition-colors">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap gap-3">
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center py-3.5 rounded-full bg-[#e10600] text-white text-xs font-bold tracking-[0.2em] uppercase"
            >
              HIRE ME
            </a>
            <a
              href={profile.resumePdf}
              download
              onClick={() => setMenuOpen(false)}
              className="flex-1 text-center py-3.5 rounded-full border border-white/20 text-white text-xs font-bold tracking-[0.2em] uppercase"
            >
              RESUME PDF
            </a>
          </div>
        </div>
      )}
    </>
  );
}
