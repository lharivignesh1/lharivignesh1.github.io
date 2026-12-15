import { useEffect } from "react";
import { nav } from "@/data/portfolio";
import { onScrollLock } from "@/components/portfolio/scroll-lock";
import "lenis/dist/lenis.css";

/** TUNE — hero pin distance, Lenis weight, and section wash colours. */
export const HERO_PIN = "+=55%";
export const LENIS_LERP = 0.09;

const TONES: Record<string, [string, string]> = {
  home: ["#2f6bff", "#ff3d9a"],
  about: ["#2bb673", "#00c8ff"],
  skills: ["#7c4dff", "#00c8ff"],
  projects: ["#ff7a1a", "#ffc233"],
  experience: ["#2f6bff", "#7c4dff"],
  design: ["#ff3d9a", "#ff7a1a"],
  presentations: ["#00c8ff", "#2f6bff"],
  communities: ["#2bb673", "#ffc233"],
  certs: ["#7c4dff", "#ff3d9a"],
  contact: ["#ff7a1a", "#2f6bff"],
};

const PHRASES = [
  "BUILD SOMETHING",
  "STAY CURIOUS",
  "SHIP IT",
  "DESIGN WITH INTENT",
  "LEARN BY BUILDING",
  "MAKE IT REAL",
  "BREAK THE BRIEF",
];

const DOTS = ["#2f6bff", "#2bb673", "#7c4dff", "#ff7a1a", "#2f6bff", "#ff3d9a", "#00c8ff", "#2bb673", "#ff7a1a"];

function paintTone() {
  const mid = window.innerHeight * 0.42;
  let best = "home";
  let bestDist = Infinity;
  for (const id of Object.keys(TONES)) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
    const dist = Math.abs(rect.top + Math.min(rect.height * 0.35, 240) - mid);
    if (dist < bestDist) {
      bestDist = dist;
      best = id;
    }
  }
  const tone = TONES[best] ?? TONES.home;
  document.documentElement.style.setProperty("--wash", tone[0]);
  document.documentElement.style.setProperty("--wash-2", tone[1]);
}

export function useSmoothCinema() {
  useEffect(() => {
    let alive = true;
    let lenis: { destroy: () => void; stop: () => void; start: () => void; raf: (t: number) => void } | null = null;
    let removeTicker: (() => void) | null = null;
    let revert: (() => void) | null = null;
    let unlock: (() => void) | null = null;
    let removeScroll: (() => void) | null = null;
    let toneRaf = 0;

    const nodes = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.classList.toggle("in", entry.isIntersecting);
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );
    nodes.forEach((node) => obs.observe(node));

    const scheduleTone = () => {
      if (toneRaf) return;
      toneRaf = requestAnimationFrame(() => {
        toneRaf = 0;
        paintTone();
      });
    };

    const boot = async () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (!alive) return;
      gsap.registerPlugin(ScrollTrigger);

      const bar = document.querySelector<HTMLElement>(".progress");
      const setProgress = (scroll: number, limit: number) => {
        if (bar) bar.style.transform = `scaleX(${limit > 0 ? Math.min(1, scroll / limit) : 0})`;
      };

      if (!reduce) {
        const { default: Lenis } = await import("lenis");
        if (!alive) return;
        const instance = new Lenis({
          lerp: LENIS_LERP,
          smoothWheel: true,
          syncTouch: false,
          anchors: { offset: -92 },
          allowNestedScroll: true,
          stopInertiaOnNavigate: true,
        });
        lenis = instance;
        instance.on("scroll", (event) => {
          ScrollTrigger.update();
          setProgress(event.scroll, event.limit);
          scheduleTone();
          window.dispatchEvent(new CustomEvent("hvl-velocity", { detail: Math.abs(event.velocity) }));
        });
        const ticker = (time: number) => instance.raf(time * 1000);
        gsap.ticker.add(ticker);
        gsap.ticker.lagSmoothing(0);
        removeTicker = () => gsap.ticker.remove(ticker);
        unlock = onScrollLock((locked) => {
          if (locked) instance.stop();
          else instance.start();
        });
        setProgress(instance.scroll, instance.limit);
      } else {
        const onScroll = () => {
          const limit = document.documentElement.scrollHeight - window.innerHeight;
          setProgress(window.scrollY, limit);
          scheduleTone();
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        removeScroll = () => window.removeEventListener("scroll", onScroll);
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: HERO_PIN,
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(".hero-display", { y: -36, scale: 0.9, opacity: 0.14, ease: "none" }, 0)
          .to(".orbit-world", { scale: 0.8, y: 20, opacity: 0.28, ease: "none" }, 0)
          .to(".hero-copy", { y: 18, opacity: 0.2, ease: "none" }, 0);
      });
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hero-display", {
          y: -20,
          opacity: 0.4,
          ease: "none",
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
      revert = () => mm.revert();
      requestAnimationFrame(() => {
        paintTone();
        ScrollTrigger.refresh();
      });
    };

    void boot();
    scheduleTone();

    return () => {
      alive = false;
      obs.disconnect();
      if (toneRaf) cancelAnimationFrame(toneRaf);
      unlock?.();
      removeScroll?.();
      revert?.();
      removeTicker?.();
      lenis?.destroy();
    };
  }, []);
}

export function DotNav({ section }: { section: string }) {
  return (
    <nav className="dotnav" aria-label="Section">
      {nav.map((item, index) => {
        const id = item.href.slice(1);
        const on = section === id;
        return (
          <a key={item.href} href={item.href} className={on ? "on" : ""} aria-current={on ? "true" : undefined} aria-label={item.label}>
            <i style={{ background: DOTS[index] ?? "#2f6bff" }} />
            <span>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}

function Row({ phrases, reverse }: { phrases: string[]; reverse?: boolean }) {
  const loop = [...phrases, ...phrases];
  return (
    <div className={`marquee-row${reverse ? " reverse" : ""}`}>
      <div className="marquee-track">
        {loop.map((phrase, index) => (
          <span className="marquee-item" key={`${phrase}-${index}`}>
            <b>{phrase}</b>
            <i aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".marquee");
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const tracks = root.querySelectorAll<HTMLElement>(".marquee-track");
    let raf = 0;
    let running = true;
    let visible = true;
    let speed = 0.55;
    let target = 0.55;
    const offsets = [0, 0];
    let lastBoost = 0;

    const onVelocity = (event: Event) => {
      const detail = (event as CustomEvent<number>).detail || 0;
      target = Math.min(7.5, 0.55 + detail * 0.045);
      lastBoost = performance.now();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible && document.visibilityState === "visible") {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(root);

    const onVis = () => {
      if (document.visibilityState === "hidden") cancelAnimationFrame(raf);
      else if (visible) raf = requestAnimationFrame(loop);
    };

    const loop = () => {
      if (!running) return;
      if (!visible || document.visibilityState === "hidden") return;
      if (performance.now() - lastBoost > 180) target += (0.55 - target) * 0.08;
      speed += (target - speed) * 0.12;
      tracks.forEach((track, index) => {
        const half = track.scrollWidth / 2;
        if (!half) return;
        const pace = speed * (index === 1 ? 0.86 : 1);
        offsets[index] = (offsets[index] + pace) % half;
        const x = index === 1 ? -half + offsets[index] : -offsets[index];
        track.style.transform = `translate3d(${x}px,0,0)`;
      });
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("hvl-velocity", onVelocity);
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(loop);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("hvl-velocity", onVelocity);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className="marquee" aria-hidden="true">
      <Row phrases={PHRASES} />
      <Row phrases={[...PHRASES].reverse()} reverse />
    </div>
  );
}
