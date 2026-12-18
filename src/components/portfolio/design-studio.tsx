import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Grid3X3,
  Layers,
  Pause,
  Play,
  Rotate3d,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  designCapabilities,
  designCategories,
  designRoles,
  designWorks,
  type DesignWork,
} from "@/data/portfolio";
import { SectionHeading } from "./section-heading";
import { lockPageScroll, unlockPageScroll } from "./scroll-lock";

type LayoutMode = "cylinder" | "coverflow" | "grid";

export function DesignStudioSection() {
  const [category, setCategory] = useState<string>("All");
  const [layout, setLayout] = useState<LayoutMode>("cylinder");
  const [phase, setPhase] = useState(0); // continuous fractional index for smooth 60fps rotation
  const [paused, setPaused] = useState(false);
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const dragRef = useRef<{ active: boolean; x: number; velocity: number }>({
    active: false,
    x: 0,
    velocity: 0,
  });

  const filtered =
    category === "All"
      ? designWorks
      : designWorks.filter((w) => w.category === category);

  const count = filtered.length || 1;
  const activeIndex = ((Math.round(phase) % count) + count) % count;

  useEffect(() => {
    setPhase(0);
    setFlippedId(null);
  }, [category]);

  // Continuous 60fps 3D orbital rotation + drag inertia
  useEffect(() => {
    if (layout === "grid" || count <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!dragRef.current.active) {
        if (Math.abs(dragRef.current.velocity) > 0.01) {
          setPhase((p) => p + dragRef.current.velocity * dt);
          dragRef.current.velocity *= 0.92;
        } else if (!paused) {
          // Smooth continuous rotation
          setPhase((p) => p + dt * 0.34);
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [layout, paused, count]);

  // Lightbox keyboard + scroll lock
  useEffect(() => {
    if (lightboxIndex === null) return;
    lockPageScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
        setZoomed(false);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % count));
        setZoomed(false);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((i) => (i === null ? null : (i - 1 + count) % count));
        setZoomed(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unlockPageScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, count]);

  const stepCarousel = (dir: number) => {
    setPhase((p) => Math.round(p) + dir);
  };

  const currentLightbox: DesignWork | null =
    lightboxIndex !== null ? (filtered[lightboxIndex] ?? null) : null;

  return (
    <section
      id="design"
      className="cinema-section py-20 sm:py-28 px-4 sm:px-8 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          kicker="04 // Creative Design & Visual Communication"
          title="DESIGN STUDIO"
          subtitle="Continuously rotating 3D showcase of event posters, social creatives, branding concepts, and college visual identities."
        />

        {/* Design Roles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {designRoles.map((role) => (
            <div
              key={role.organization}
              className="cinema-glass cinema-card-auto rounded-2xl p-6 border border-white/10"
            >
              <p className="font-mono-hud text-[11px] tracking-[0.2em] uppercase text-[#ff4d4d]">
                {role.role}
              </p>
              <h3 className="font-display text-2xl uppercase tracking-tight text-white mt-1">
                {role.organization}
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-white/70">
                {role.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#ff1a1a] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {designCapabilities.map((cap) => (
            <span
              key={cap}
              className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[11px] font-medium text-white/75"
            >
              {cap}
            </span>
          ))}
        </div>

        {/* Controls: Category filters + Layout morph toggle */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap justify-center gap-2">
            {designCategories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-[11px] font-bold tracking-[0.14em] uppercase transition-all min-h-[40px] ${
                    active
                      ? "bg-[#e10600] text-white shadow-[0_0_16px_rgba(225,6,0,0.45)]"
                      : "bg-white/5 text-white/70 border border-white/12 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {layout !== "grid" && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume 3D rotation" : "Pause 3D rotation"}
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:border-[#ff1a1a] flex items-center justify-center text-white"
              >
                {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
            )}
            <div className="inline-flex items-center gap-1 p-1 rounded-full border border-white/15 bg-white/5">
              {(
                [
                  { id: "cylinder", label: "3D Orbit", Icon: Rotate3d },
                  { id: "coverflow", label: "Coverflow", Icon: Layers },
                  { id: "grid", label: "Grid", Icon: Grid3X3 },
                ] as const
              ).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLayout(id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all min-h-[36px] ${
                    layout === id
                      ? "bg-white text-[#050505]"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" /> {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Continuous 3D Cylinder / Coverflow Carousel OR Floating Animated Grid */}
        {layout !== "grid" ? (
          <div
            className="relative py-6 select-none cursor-grab active:cursor-grabbing"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => {
              setPaused(false);
              dragRef.current.active = false;
            }}
            onPointerDown={(e) => {
              dragRef.current = { active: true, x: e.clientX, velocity: 0 };
            }}
            onPointerMove={(e) => {
              if (!dragRef.current.active) return;
              const dx = e.clientX - dragRef.current.x;
              dragRef.current.x = e.clientX;
              dragRef.current.velocity = -dx * 0.08;
              setPhase((p) => p - dx * 0.006);
            }}
            onPointerUp={() => {
              dragRef.current.active = false;
            }}
            onWheel={(e) => {
              if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
                setPhase((p) => p + e.deltaX * 0.004);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") stepCarousel(1);
              if (e.key === "ArrowLeft") stepCarousel(-1);
            }}
            tabIndex={0}
            aria-label="3D Rotating Design Poster Carousel — drag or use arrow keys"
          >
            {/* Ambient rotating crimson orbital ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[520px] h-[340px] sm:h-[520px] rounded-full border border-[#ff1a1a]/20 shadow-[0_0_80px_rgba(225,6,0,0.18)] spin-slow"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] sm:w-[380px] h-[240px] sm:h-[380px] rounded-full border border-dashed border-white/10"
            />
            <div
              className="relative h-[430px] sm:h-[490px] flex items-center justify-center overflow-hidden"
              style={{ perspective: "1350px" }}
            >
              {filtered.map((work, idx) => {
                // Shortest circular signed distance from continuous phase
                const normPhase = ((phase % count) + count) % count;
                let offset = idx - normPhase;
                if (offset > count / 2) offset -= count;
                if (offset < -count / 2) offset += count;

                const abs = Math.abs(offset);
                if (abs > 3.5) return null;

                const isCenter = abs < 0.45;
                const isFlipped = flippedId === work.id;

                // Cylinder puts cards on a 3D circular arc; coverflow fans them out
                const angleRad = (offset / Math.max(count, 6)) * Math.PI * 1.4;
                const radius = 430;
                const translateX =
                  layout === "cylinder"
                    ? Math.sin(angleRad) * radius
                    : offset * 230;
                const translateZ =
                  layout === "cylinder"
                    ? (Math.cos(angleRad) - 1) * radius * 0.85
                    : -abs * 105;
                const rotateY =
                  layout === "cylinder" ? -(angleRad * 180) / Math.PI : offset * -22;
                const scale = isCenter ? 1.04 : Math.max(0.7, 1 - abs * 0.11);

                return (
                  <div
                    key={work.id}
                    className="absolute w-64 sm:w-72 h-[355px] sm:h-[400px] flip-scene"
                    style={{
                      transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      zIndex: Math.round(50 - abs * 10),
                      opacity: Math.max(0.25, 1 - abs * 0.22),
                      filter: isCenter ? "none" : `blur(${Math.min(3, abs * 0.9)}px)`,
                      willChange: "transform",
                    }}
                  >
                    <div
                      onClick={() => {
                        if (!isCenter) {
                          setPhase(idx);
                          setFlippedId(null);
                        } else {
                          setFlippedId(isFlipped ? null : work.id);
                        }
                      }}
                      className={`flip-card-inner cursor-pointer ${isFlipped ? "is-flipped" : ""}`}
                    >
                      {/* Front */}
                      <div
                        className={`flip-face rounded-2xl overflow-hidden border bg-[#0c0c0e] ${
                          isCenter
                            ? "border-[#ff1a1a]/85 shadow-[0_0_55px_rgba(225,6,0,0.5)]"
                            : "border-white/15"
                        }`}
                      >
                        <img
                          src={work.src}
                          alt={`${work.title} — ${work.category}`}
                          width={600}
                          height={800}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/92 via-black/55 to-transparent">
                          <p className="font-mono-hud text-[10px] tracking-[0.18em] uppercase text-[#ff4d4d]">
                            {work.category}
                          </p>
                          <p className="font-display text-xl uppercase text-white">
                            {work.title}
                          </p>
                          {isCenter && (
                            <p className="text-[11px] text-white/65 mt-0.5">
                              Tap card to flip · Drag to spin
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Back */}
                      <div className="flip-face flip-face-back cinema-glass-red rounded-2xl p-6 flex flex-col justify-between text-left">
                        <div>
                          <span className="font-mono-hud text-[10px] tracking-[0.2em] uppercase text-[#ff4d4d]">
                            {work.category}
                          </span>
                          <h4 className="font-display text-2xl uppercase text-white mt-2">
                            {work.title}
                          </h4>
                          <p className="mt-3 text-sm text-white/75 leading-relaxed">
                            {work.caption}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLightboxIndex(idx);
                          }}
                          className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#e10600] hover:bg-[#ff1a1a] text-white text-xs font-bold tracking-widest uppercase min-h-[44px]"
                        >
                          <Expand className="w-4 h-4" /> View Full Size
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-center gap-4 mt-4">
              <button
                type="button"
                onClick={() => stepCarousel(-1)}
                aria-label="Previous design poster"
                className="w-11 h-11 rounded-full border border-white/15 bg-white/5 hover:border-[#ff1a1a] hover:bg-[#e10600]/20 flex items-center justify-center text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="font-mono-hud text-xs tracking-widest text-white/60">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(filtered.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => stepCarousel(1)}
                aria-label="Next design poster"
                className="w-11 h-11 rounded-full border border-white/15 bg-white/5 hover:border-[#ff1a1a] hover:bg-[#e10600]/20 flex items-center justify-center text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((work, idx) => (
              <div
                key={work.id}
                className="group design-grid-float cinema-glass cinema-card-auto rounded-2xl overflow-hidden border border-white/10"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="w-full text-left block"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-black">
                    <img
                      src={work.src}
                      alt={`${work.title} — ${work.category}`}
                      width={600}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-mono-hud text-[10px] tracking-[0.18em] uppercase text-[#ff4d4d]">
                      {work.category}
                    </p>
                    <h4 className="font-display text-xl uppercase text-white mt-1">
                      {work.title}
                    </h4>
                  </div>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Automated floating mini-poster reel */}
        <div className="mt-12 marquee-wrap overflow-hidden py-3 border-y border-white/10">
          <div className="marquee-track-left gap-4 items-center">
            {[...designWorks, ...designWorks].map((w, i) => (
              <button
                key={`reel-${w.id}-${i}`}
                type="button"
                onClick={() => {
                  const found = filtered.findIndex((f) => f.id === w.id);
                  if (found >= 0) setLightboxIndex(found);
                }}
                className="shrink-0 w-28 h-36 rounded-xl overflow-hidden border border-white/15 hover:border-[#ff1a1a] transition-all hover:scale-105"
                title={w.title}
              >
                <img
                  src={w.src}
                  alt={w.title}
                  width={112}
                  height={144}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox rendered in document.body portal above Navbar */}
      {currentLightbox &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={currentLightbox.title}
            className="fixed inset-0 z-[200] bg-black/94 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 pt-[calc(20px+env(safe-area-inset-top,0px))]"
            onClick={() => {
              setLightboxIndex(null);
              setZoomed(false);
            }}
          >
            <div
              className="flex items-center justify-between gap-4 text-white max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <p className="font-mono-hud text-[11px] tracking-[0.2em] uppercase text-[#ff4d4d]">
                  {currentLightbox.category}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl uppercase">
                  {currentLightbox.title}
                </h3>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? "Zoom out" : "Zoom in"}
                  className="w-11 h-11 rounded-full border border-white/20 bg-white/10 flex items-center justify-center text-white hover:border-[#ff1a1a]"
                >
                  {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxIndex(null);
                    setZoomed(false);
                  }}
                  aria-label="Close lightbox"
                  className="inline-flex items-center gap-2 px-4 h-11 rounded-full border border-[#ff1a1a]/60 bg-[#e10600] hover:bg-[#ff1a1a] text-white text-xs font-bold tracking-widest uppercase shadow-[0_0_24px_rgba(225,6,0,0.5)] transition-colors"
                >
                  <X className="w-4 h-4" /> Close
                </button>
              </div>
            </div>

            <div
              className="flex-1 flex items-center justify-center my-4 overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentLightbox.src}
                alt={currentLightbox.title}
                onDoubleClick={() => setZoomed((z) => !z)}
                className={`max-h-[70dvh] w-auto rounded-xl border border-white/15 shadow-[0_0_60px_rgba(225,6,0,0.22)] transition-transform duration-300 ${
                  zoomed ? "scale-150 cursor-zoom-out" : "scale-100 cursor-zoom-in"
                }`}
              />
            </div>

            <div
              className="flex items-center justify-between gap-4 max-w-2xl w-full mx-auto text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((i) => (i === null ? null : (i - 1 + count) % count))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 bg-white/10 hover:border-[#ff1a1a] text-xs font-bold uppercase tracking-wider min-h-[44px]"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              <p className="text-xs text-white/75 text-center">{currentLightbox.caption}</p>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((i) => (i === null ? null : (i + 1) % count))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 bg-white/10 hover:border-[#ff1a1a] text-xs font-bold uppercase tracking-wider min-h-[44px]"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
