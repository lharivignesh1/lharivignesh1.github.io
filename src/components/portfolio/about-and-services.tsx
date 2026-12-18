import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile, whatIDo } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";
import { TechOrbitCube } from "./tech-ambient";

export function AboutSection() {
  const bioRef = useRef<HTMLParagraphElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const el = bioRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | undefined;
    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const words = el.querySelectorAll("[data-word]");
        gsap.fromTo(
          words,
          { opacity: 0.25 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              end: "bottom 52%",
              scrub: 0.5,
            },
          },
        );
      }, bioRef);
    })();

    return () => ctx?.revert();
  }, []);

  const infoBoxes = [
    { label: "Education", value: `${profile.degree} · ${profile.collegeShort} (${profile.period})` },
    { label: "CGPA", value: `${profile.cgpa} / 10.0` },
    { label: "Location", value: profile.location },
    { label: "Focus", value: "AI / ML • Full-Stack • Data Analytics • Design" },
  ];

  const bioWords = profile.bio.split(" ");

  return (
    <section id="about" className="cinema-section py-20 sm:py-28 px-4 sm:px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Heading, word-scrubbed bio, 4 bordered info boxes */}
        <div className="lg:col-span-7">
          <SectionHeading
            kicker="02 // Identity & Drive"
            title="ABOUT HARI"
            align="left"
          />

          <p
            ref={bioRef}
            className="text-base sm:text-lg text-white/85 leading-relaxed mb-8"
          >
            {bioWords.map((word, idx) => (
              <span key={`${word}-${idx}`} data-word className="inline-block mr-[0.28em]">
                {word}
              </span>
            ))}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {infoBoxes.map((box) => (
              <div
                key={box.label}
                className="cinema-glass rounded-xl p-4 border border-white/12 hover:border-[#ff1a1a]/50 transition-colors"
              >
                <div className="font-mono-hud text-[10px] tracking-[0.22em] uppercase text-[#ff4d4d] mb-1">
                  {box.label}
                </div>
                <div className="text-sm font-semibold text-white/90">{box.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Hanging framed card on thin strings + 3D tilt + 3D Tech Cube */}
        <div className="lg:col-span-5 flex flex-col items-center gap-10">
          <div
            ref={frameRef}
            className="relative pt-10 flex flex-col items-center"
            onPointerMove={(e) => {
              if (!window.matchMedia("(pointer: fine)").matches) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              const ny = (e.clientY - rect.top) / rect.height - 0.5;
              setTilt({ rx: -ny * 14, ry: nx * 14 });
            }}
            onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
          >
            {/* Top pin & hanging strings */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#ff1a1a] shadow-[0_0_14px_#ff1a1a] z-20"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 220 48"
              className="w-56 h-12 -mb-2 pointer-events-none"
            >
              <line x1="110" y1="2" x2="24" y2="46" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
              <line x1="110" y1="2" x2="196" y2="46" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
            </svg>

            <figure
              className="hanging-frame cinema-glass-red rounded-2xl p-3 w-72 sm:w-80 shadow-[0_24px_70px_rgba(225,6,0,0.32)] transition-transform duration-200 ease-out"
              style={{
                transform:
                  tilt.rx !== 0 || tilt.ry !== 0
                    ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
                    : undefined,
              }}
            >
              <div className="relative overflow-hidden rounded-xl border border-[#ff1a1a]/35">
                <img
                  src={profile.portrait}
                  alt="Hari Vignesh L. — Artificial Intelligence and Data Science student at Rajalakshmi Engineering College"
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover aspect-[4/5]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                />
                <figcaption className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="font-display text-lg tracking-wide text-white uppercase">
                    {profile.name}
                  </span>
                  <span className="font-mono-hud text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full bg-[#e10600] text-white">
                    REC &apos;29
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>

          <TechOrbitCube />
        </div>
      </div>
    </section>
  );
}

export function WhatIDoSection() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | undefined;
    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-service-row]");
        rows.forEach((row, idx) => {
          gsap.fromTo(
            row,
            { opacity: 0, x: idx % 2 === 0 ? -36 : 36, filter: "blur(6px)" },
            {
              opacity: 1,
              x: 0,
              filter: "blur(0px)",
              duration: 0.7,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
            },
          );
        });
      }, listRef);
    })();

    return () => ctx?.revert();
  }, []);

  return (
    <section id="services" className="cinema-section py-20 sm:py-28 px-4 sm:px-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          kicker="03 // Capabilities"
          title="WHAT I DO"
          subtitle="Combining intelligent systems engineering with clean full-stack architecture and visual craft."
        />

        <div ref={listRef} className="divide-y divide-white/10 border-y border-white/10">
          {whatIDo.map((item) => (
            <div
              key={item.number}
              data-service-row
              data-reveal
              className="service-row group py-7 sm:py-9 px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors"
            >
              <div className="flex items-baseline gap-5 sm:gap-8 relative z-10">
                <span className="font-display text-3xl sm:text-4xl text-[#ff1a1a] shrink-0">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl sm:text-4xl uppercase tracking-tight text-white group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-mono-hud text-[11px] tracking-[0.18em] uppercase text-[#ff4d4d] mt-1">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-6 md:max-w-md relative z-10">
                <p className="text-sm text-white/65 leading-relaxed">{item.description}</p>
                <span className="w-10 h-10 rounded-full border border-white/15 group-hover:border-[#ff1a1a] group-hover:bg-[#e10600] flex items-center justify-center shrink-0 transition-all">
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
