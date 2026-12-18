import { ExternalLink, Github, Info, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { projects, type ProjectItem, type ProjectMicroAnim } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";
import { lockPageScroll, unlockPageScroll } from "./scroll-lock";

function ProjectMicroWidget({ type }: { type: ProjectMicroAnim }) {
  switch (type) {
    case "yolo":
      return (
        <div
          aria-hidden="true"
          className="relative w-12 h-8 rounded border border-[#ff1a1a]/50 bg-black/60 overflow-hidden shrink-0"
        >
          <div className="absolute inset-1 border border-[#ff1a1a] animate-pulse" />
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-[#ff1a1a] animate-bounce" />
        </div>
      );
    case "map":
      return (
        <div
          aria-hidden="true"
          className="relative w-12 h-8 rounded border border-white/15 bg-black/60 flex items-center justify-center shrink-0"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff1a1a] shadow-[0_0_10px_#ff1a1a] animate-ping" />
          <span className="w-2 h-2 rounded-full bg-white absolute" />
        </div>
      );
    case "seats":
      return (
        <div
          aria-hidden="true"
          className="w-12 h-8 rounded border border-white/15 bg-black/60 p-1 grid grid-cols-3 gap-0.5 shrink-0"
        >
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className={`rounded-[2px] ${n === 2 || n === 4 ? "bg-[#ff1a1a]" : "bg-white/25"}`}
            />
          ))}
        </div>
      );
    case "hand":
      return (
        <div
          aria-hidden="true"
          className="w-12 h-8 rounded border border-white/15 bg-black/60 flex items-center justify-center gap-1 shrink-0"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff1a1a] animate-bounce" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-bounce [animation-delay:120ms]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff1a1a] animate-bounce [animation-delay:240ms]" />
        </div>
      );
    case "chat":
      return (
        <div
          aria-hidden="true"
          className="w-12 h-8 rounded border border-white/15 bg-black/60 flex items-center justify-center gap-1 shrink-0"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff1a1a] animate-pulse [animation-delay:150ms]" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse [animation-delay:300ms]" />
        </div>
      );
    case "shield":
      return (
        <div
          aria-hidden="true"
          className="w-12 h-8 rounded border border-[#ff1a1a]/40 bg-black/60 flex items-center justify-center shrink-0"
        >
          <span className="w-3.5 h-3.5 rounded-sm border-2 border-[#ff1a1a] rotate-45 animate-pulse" />
        </div>
      );
    case "chart":
    default:
      return (
        <div
          aria-hidden="true"
          className="w-12 h-8 rounded border border-white/15 bg-black/60 px-1.5 pb-1 flex items-end justify-between gap-0.5 shrink-0"
        >
          <span className="w-1.5 h-2 bg-white/30 rounded-t animate-pulse" />
          <span className="w-1.5 h-4 bg-[#ff1a1a] rounded-t animate-pulse [animation-delay:120ms]" />
          <span className="w-1.5 h-3 bg-white/50 rounded-t animate-pulse [animation-delay:240ms]" />
          <span className="w-1.5 h-5 bg-[#ff1a1a] rounded-t animate-pulse [animation-delay:360ms]" />
        </div>
      );
  }
}

const STATUS_STYLE: Record<ProjectItem["status"], string> = {
  Completed: "border-emerald-400/35 bg-emerald-500/10 text-emerald-300",
  "In progress": "border-amber-400/35 bg-amber-500/10 text-amber-300",
  Concept: "border-[#ff1a1a]/45 bg-[#e10600]/15 text-[#ff6b6b]",
  Exploration: "border-white/25 bg-white/10 text-white/80",
};

const FILTERS = ["All", "Featured", "Completed", "In progress", "Concept"] as const;

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const visibleProjects = projects.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Featured") return Boolean(p.featured);
    return p.status === filter;
  });

  useEffect(() => {
    if (selected) {
      lockPageScroll();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setSelected(null);
      };
      window.addEventListener("keydown", onKey);
      return () => {
        unlockPageScroll();
        window.removeEventListener("keydown", onKey);
      };
    }
    return undefined;
  }, [selected]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | undefined;
    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]");
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            {
              opacity: 0,
              y: 40,
              rotateX: 12,
              rotateZ: i % 2 === 0 ? -2 : 2,
              scale: 0.94,
              filter: "blur(6px)",
            },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              rotateZ: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 90%",
                toggleActions: "play none none reverse",
              },
            },
          );
        });
      }, gridRef);
    })();

    return () => ctx?.revert();
  }, [filter]);

  return (
    <section id="projects" className="cinema-section py-20 sm:py-28 px-4 sm:px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          kicker="01 // Selected Builds"
          title="PROJECTS"
          subtitle="13 builds across computer vision, full-stack systems, AI agents, and data analytics."
        />

        {/* Filter pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10" role="tablist" aria-label="Filter projects">
          {FILTERS.map((item) => {
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-[0.16em] uppercase transition-all min-h-[44px] ${
                  active
                    ? "bg-[#e10600] text-white shadow-[0_0_20px_rgba(225,6,0,0.45)] border border-[#ff1a1a]"
                    : "bg-white/5 text-white/70 border border-white/12 hover:border-white/30 hover:text-white"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {/* Project cards grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          style={{ perspective: "1200px" }}
        >
          {visibleProjects.map((project) => (
            <article
              key={project.number}
              data-project-card
              data-reveal
              onPointerMove={(e) => {
                if (!window.matchMedia("(pointer: fine)").matches) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width - 0.5;
                const ny = (e.clientY - rect.top) / rect.height - 0.5;
                e.currentTarget.style.transform = `perspective(900px) rotateX(${-ny * 7}deg) rotateY(${nx * 7}deg) translateY(-6px)`;
              }}
              onPointerLeave={(e) => {
                e.currentTarget.style.transform = "";
              }}
              className={`group cinema-card-auto rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 ${
                project.featured
                  ? "cinema-glass-red featured-pulse"
                  : "cinema-glass hover:border-[#ff1a1a]/55"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-2xl text-[#ff1a1a] leading-none">
                      {project.number}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-[0.14em] uppercase border ${
                        STATUS_STYLE[project.status]
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                  <ProjectMicroWidget type={project.microAnim} />
                </div>

                <p className="font-mono-hud text-[10px] tracking-[0.18em] uppercase text-[#ff4d4d] mb-1.5">
                  {project.category}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl tracking-tight uppercase text-white group-hover:text-[#ff4d4d] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm text-white/65 line-clamp-2 leading-relaxed">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-white/80"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 5 && (
                    <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-white/55">
                      +{project.tech.length - 5}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-colors min-h-[40px]"
                >
                  <Github className="w-3.5 h-3.5" /> GitHub
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#e10600] hover:bg-[#ff1a1a] text-xs font-bold text-white shadow-[0_0_16px_rgba(225,6,0,0.4)] transition-colors min-h-[40px]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Live
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 hover:border-[#ff1a1a]/60 text-xs font-semibold text-white/85 hover:text-white transition-colors min-h-[40px]"
                >
                  <Info className="w-3.5 h-3.5" /> Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project detail modal rendered in document.body portal */}
      {selected &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <div
              className="cinema-glass-red rounded-3xl max-w-2xl w-full max-h-[86dvh] overflow-y-auto p-6 sm:p-8 text-white relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex items-center gap-1.5 px-3.5 h-10 rounded-full border border-[#ff1a1a]/60 bg-[#e10600] hover:bg-[#ff1a1a] text-xs font-bold tracking-widest uppercase text-white transition-colors"
              >
                <X className="w-4 h-4" /> Close
              </button>

            <div className="flex items-center gap-3 mb-2">
              <span className="font-display text-2xl text-[#ff1a1a]">{selected.number}</span>
              <span
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-[0.14em] uppercase border ${
                  STATUS_STYLE[selected.status]
                }`}
              >
                {selected.status}
              </span>
            </div>

            <p className="font-mono-hud text-xs tracking-[0.18em] uppercase text-[#ff4d4d]">
              {selected.category}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-3xl sm:text-4xl uppercase tracking-tight mt-1"
            >
              {selected.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
              {selected.summary}
            </p>

            {selected.team && (
              <p className="mt-3 text-xs font-semibold text-[#ff6b6b]">{selected.team}</p>
            )}
            {selected.note && (
              <p className="mt-2 text-xs text-white/55 italic">{selected.note}</p>
            )}

            <div className="mt-6">
              <h4 className="font-mono-hud text-xs tracking-[0.2em] uppercase text-white/60 mb-3">
                Key Features
              </h4>
              <ul className="space-y-2">
                {selected.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-white/85">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#ff1a1a] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h4 className="font-mono-hud text-xs tracking-[0.2em] uppercase text-white/60 mb-2.5">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-xs text-white/85"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={selected.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#050505] hover:bg-[#ff1a1a] hover:text-white text-xs font-bold tracking-widest uppercase transition-colors min-h-[44px]"
              >
                <Github className="w-4 h-4" /> View on GitHub
              </a>
              {selected.live && (
                <a
                  href={selected.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e10600] hover:bg-[#ff1a1a] text-white text-xs font-bold tracking-widest uppercase transition-colors min-h-[44px]"
                >
                  <ExternalLink className="w-4 h-4" /> Open Live Demo
                </a>
              )}
            </div>
          </div>
        </div>,
          document.body,
        )}
    </section>
  );
}
