import { ArrowDownRight, Download, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { TerminalHudCard, YoloVisionHud } from "./tech-ambient";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const shardsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);

    const roleTimer = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % profile.roles.length);
    }, 2400);

    if (mq.matches) {
      return () => window.clearInterval(roleTimer);
    }

    // Desktop mouse parallax
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      if (!fine) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      if (shardsRef.current) {
        shardsRef.current.style.transform = `translate3d(${nx * -14}px, ${ny * -10}px, 0)`;
      }
      if (figureRef.current) {
        figureRef.current.style.transform = `translate3d(${nx * 8}px, ${ny * 5}px, 0)`;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Dynamic GSAP ScrollTrigger push-in exit
    let ctx: { revert: () => void } | undefined;
    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);
      if (!sectionRef.current) return;

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
        if (shardsRef.current) {
          tl.to(shardsRef.current, { scale: 1.16, opacity: 0.25, ease: "none" }, 0);
        }
        if (figureRef.current) {
          tl.to(figureRef.current, { scale: 1.08, y: -24, opacity: 0.2, ease: "none" }, 0);
        }
        if (copyRef.current) {
          tl.to(copyRef.current, { x: -48, opacity: 0, ease: "none" }, 0);
        }
        if (statsRef.current) {
          tl.to(statsRef.current, { y: -36, opacity: 0, ease: "none" }, 0);
        }
      }, sectionRef);
    })();

    return () => {
      window.clearInterval(roleTimer);
      window.removeEventListener("pointermove", onMove);
      ctx?.revert();
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-dvh flex flex-col justify-between pt-[calc(84px+env(safe-area-inset-top,0px))] pb-8 px-4 sm:px-8 overflow-hidden bg-[#050505]"
    >
      {/* Red radial stage backlight + perspective grid floor */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(56% 52% at 54% 48%, rgba(225, 6, 0, 0.34), rgba(110, 4, 10, 0.16) 46%, rgba(5, 5, 5, 0.96) 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-56 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,26,26,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,26,26,0.3) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          transform: "perspective(480px) rotateX(62deg)",
          transformOrigin: "bottom center",
          maskImage: "linear-gradient(to top, rgba(0,0,0,0.9), transparent)",
          WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.9), transparent)",
        }}
      />

      {/* Dark angular "X" glass/metal shards with glowing red edges */}
      <div
        ref={shardsRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-transform duration-200 ease-out"
      >
        <div
          className="hero-shard light-sweep w-[68vw] max-w-[760px] h-28 sm:h-40 left-[18%] top-[28%] -rotate-[28deg]"
        />
        <div
          className="hero-shard light-sweep w-[68vw] max-w-[760px] h-28 sm:h-40 left-[20%] top-[44%] rotate-[28deg]"
        />
        <div
          className="hero-shard w-44 h-44 right-[10%] top-[18%] rotate-12 opacity-60 hidden md:block"
        />
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-4">
        {/* Left column: Name, roles, intro, CTAs */}
        <div ref={copyRef} className="lg:col-span-6 space-y-5 text-left">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#ff1a1a]/45 bg-[#e10600]/12 text-[11px] font-semibold tracking-[0.18em] uppercase text-white/90">
            <span className="w-2 h-2 rounded-full bg-[#ff1a1a] animate-ping" />
            <span>Open to internships</span>
          </div>

          <p className="font-mono-hud text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#ff4d4d]">
            {profile.degree} • {profile.collegeShort}
          </p>

          <h1 className="font-display text-6xl sm:text-7xl xl:text-[92px] leading-[0.92] tracking-tight uppercase text-white drop-shadow-[0_12px_32px_rgba(0,0,0,0.85)]">
            HARI
            <br />
            VIGNESH L<span className="text-[#ff1a1a]">.</span>
          </h1>

          <p className="text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-white/80">
            {profile.heroSubtitle}
          </p>

          <div className="h-6 overflow-hidden flex items-center">
            <motion.span
              key={profile.roles[roleIdx]}
              initial={reduceMotion ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="font-mono-hud text-xs tracking-[0.2em] uppercase text-[#ff4d4d]"
            >
              // {profile.roles[roleIdx]}
            </motion.span>
          </div>

          <p className="text-sm sm:text-base text-white/70 max-w-lg leading-relaxed">
            {profile.heroIntro}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#050505] hover:bg-[#ff1a1a] hover:text-white text-xs font-extrabold tracking-[0.18em] uppercase shadow-[0_0_28px_rgba(255,255,255,0.22)] hover:shadow-[0_0_32px_rgba(255,26,26,0.6)] transition-all min-h-[44px]"
            >
              VIEW MY WORK <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href={profile.resumePdf}
              download="Hari-Vignesh-L.pdf"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 bg-white/5 hover:border-[#ff1a1a] hover:bg-[#e10600]/15 text-white text-xs font-bold tracking-[0.18em] uppercase transition-all min-h-[44px]"
            >
              <Download className="w-4 h-4" /> DOWNLOAD RESUME
            </a>
          </div>
        </div>

        {/* Center/Right column: Transparent cut-out portrait/video + diagonal crossing lines + HUD */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[340px] sm:min-h-[460px]">
          {/* Floating HUD elements */}
          <div className="absolute top-0 left-0 z-20">
            <TerminalHudCard />
          </div>
          <div className="absolute bottom-4 right-0 z-20">
            <YoloVisionHud />
          </div>

          {/* Rotating circular text badge */}
          <div
            aria-hidden="true"
            className="hidden sm:flex absolute top-4 right-4 z-20 w-24 h-24 items-center justify-center"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full spin-slow">
              <defs>
                <path
                  id="heroCirclePath"
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text className="fill-white/65 text-[8.5px] font-semibold tracking-[0.26em] uppercase">
                <textPath href="#heroCirclePath">
                  LEARN • BUILD • CREATE • INNOVATE •
                </textPath>
              </text>
            </svg>
            <Sparkles className="w-4 h-4 text-[#ff1a1a] absolute" />
          </div>

          {/* Cut-out portrait / transparent webm */}
          <div
            ref={figureRef}
            className="relative w-full max-w-[430px] aspect-[806/720] flex items-end justify-center transition-transform duration-200 ease-out"
          >
            <img
              src={profile.heroPoster}
              alt="Hari Vignesh L. in a black suit and white shirt — AI Developer and Full-Stack Developer"
              width={806}
              height={720}
              fetchPriority="high"
              decoding="async"
              className={`w-full h-full object-contain object-bottom drop-shadow-[0_0_42px_rgba(225,6,0,0.35)] transition-opacity duration-300 ${
                videoReady ? "opacity-0" : "opacity-100"
              }`}
            />
            {!reduceMotion && (
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={profile.heroPoster}
                width={806}
                height={720}
                aria-label="Hari Vignesh L. animated transparent portrait"
                onPlaying={() => setVideoReady(true)}
                className="absolute inset-0 w-full h-full object-contain object-bottom drop-shadow-[0_0_42px_rgba(225,6,0,0.35)]"
              >
                <source src={profile.heroVideo} type="video/webm" />
              </video>
            )}

            {/* Thin diagonal black lines crossing over the figure like in reference */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none overflow-hidden"
            >
              <div className="absolute -left-10 top-[46%] w-[130%] h-[3px] bg-[#050505] rotate-[24deg] shadow-[0_0_10px_rgba(255,26,26,0.45)]" />
              <div className="absolute -left-10 top-[48%] w-[130%] h-[2px] bg-[#050505] -rotate-[24deg] shadow-[0_0_10px_rgba(255,26,26,0.45)]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row of 4 glass stat cards (final values in SSR HTML) */}
      <div
        ref={statsRef}
        className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-4"
      >
        {profile.stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reduceMotion ? undefined : { y: -4, scale: 1.02 }}
            className="cinema-glass cinema-card-auto rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 border border-white/10"
          >
            <div className="font-display text-3xl sm:text-4xl tracking-tight text-white leading-none">
              {stat.value}
            </div>
            <div className="mt-1.5 text-[11px] font-bold tracking-[0.18em] uppercase text-[#ff4d4d]">
              {stat.label}
            </div>
            <div className="text-[11px] text-white/55">{stat.sub}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
