import { Download, Github, Linkedin } from "lucide-react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { profile } from "@/data/portfolio";

const CHIPS = [
  { label: "Python", ring: 0, phase: 0.2, color: "#2f6bff" },
  { label: "Java", ring: 0, phase: 2.35, color: "#ff7a1a" },
  { label: "React", ring: 1, phase: 0.7, color: "#00c8ff" },
  { label: "Flask", ring: 1, phase: 2.9, color: "#2bb673" },
  { label: "Firebase", ring: 2, phase: 1.15, color: "#b45309" },
  { label: "OpenCV", ring: 2, phase: 3.5, color: "#7c4dff" },
  { label: "Figma", ring: 1, phase: 4.55, color: "#ff3d9a" },
] as const;

/** TUNE — ellipse shape (fractions of the stage) and radians per second. */
const RINGS = [
  { rx: 0.46, ry: 0.2, speed: 0.42 },
  { rx: 0.4, ry: 0.17, speed: -0.3 },
  { rx: 0.52, ry: 0.16, speed: 0.55 },
];

function RiseText({ text, delay, dot }: { text: string; delay: number; dot?: string }) {
  const reduce = useReducedMotion();
  return (
    <>
      {Array.from(text).map((ch, index) => (
        <span className="letter-mask" key={`${ch}-${index}`}>
          <motion.span
            initial={reduce ? false : { y: "115%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.74, delay: delay + index * 0.03, ease: [0.16, 1, 0.3, 1] }}
          >
            {ch === " " ? "\u00A0" : ch === "." ? <span className={dot}>{ch}</span> : ch}
          </motion.span>
        </span>
      ))}
    </>
  );
}

function HeroFilm() {
  const [motionOk, setMotionOk] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setMotionOk(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="hero-film">
      <img
        src={profile.heroPoster}
        alt={motionOk ? "" : "Hari Vignesh L in a dark suit"}
        width={806}
        height={720}
        fetchPriority="high"
        decoding="async"
        className={playing ? "is-hidden" : ""}
      />
      {motionOk ? (
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={profile.heroPoster}
          width={806}
          height={720}
          aria-label="Hari Vignesh L turning toward the camera and smiling"
          onPlaying={() => setPlaying(true)}
        >
          <source src={profile.heroVideo} type="video/webm" />
        </video>
      ) : null}
    </div>
  );
}

export function CinematicHero({
  cgpa,
  projectCount,
  students,
}: {
  cgpa: string;
  projectCount: string;
  students: string;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setFilled(true);
      return;
    }
    const timer = window.setTimeout(() => setFilled(true), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const world = worldRef.current;
    if (!stage || !world) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine =
      window.matchMedia("(pointer: fine)").matches && !reduceMotion;
    const chips = Array.from(stage.querySelectorAll<HTMLElement>("[data-chip]"));
    let raf = 0;
    let running = true;
    let visible = true;
    const start = performance.now();

    const place = (now: number) => {
      const rect = stage.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height * 0.54;
      const t = (now - start) / 1000;
      chips.forEach((el, index) => {
        const ring = Number(el.dataset.ring) || 0;
        const phase = Number(el.dataset.phase) || 0;
        const spec = RINGS[ring] ?? RINGS[0];
        const angle = reduceMotion ? phase : phase + t * spec.speed;
        const x = Math.cos(angle) * rect.width * spec.rx;
        const y = Math.sin(angle) * rect.height * spec.ry;
        const depth = Math.sin(angle);
        const front = (depth + 1) / 2;
        const pop = reduceMotion ? 1 : Math.min(1, Math.max(0, (t - 0.35 - index * 0.07) / 0.4));
        const scale = (0.7 + front * 0.46) * pop;
        const w = el.offsetWidth || 80;
        const h = el.offsetHeight || 32;
        el.style.transform = `translate3d(${cx + x - w / 2}px, ${cy + y - h / 2}px, 0) scale(${scale})`;
        el.style.opacity = String((0.4 + front * 0.6) * pop);
        el.style.zIndex = depth > 0.05 ? "8" : "0";
      });
    };

    const tick = (now: number) => {
      if (!running) return;
      if (!visible || document.visibilityState === "hidden") return;
      place(now);
      raf = requestAnimationFrame(tick);
    };

    let drift = 0;
    const driftLoop = (now: number) => {
      if (!running) return;
      if (!visible || document.visibilityState === "hidden") return;
      stage.style.setProperty("--px", `${Math.sin(now / 1800) * 10}px`);
      stage.style.setProperty("--py", `${Math.cos(now / 2200) * 7}px`);
      drift = requestAnimationFrame(driftLoop);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(drift);
      if (visible && document.visibilityState === "visible") {
        raf = requestAnimationFrame(tick);
        if (!fine && !reduceMotion) drift = requestAnimationFrame(driftLoop);
      }
    });
    io.observe(stage);

    const onVis = () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(drift);
      if (document.visibilityState === "visible" && visible) {
        raf = requestAnimationFrame(tick);
        if (!fine && !reduceMotion) drift = requestAnimationFrame(driftLoop);
      }
    };
    document.addEventListener("visibilitychange", onVis);

    if (reduceMotion) place(start);
    else raf = requestAnimationFrame(tick);

    let pointerFrame = 0;
    let px = 0;
    let py = 0;
    const onMove = (event: PointerEvent) => {
      const rect = world.getBoundingClientRect();
      px = (event.clientX - rect.left) / rect.width - 0.5;
      py = (event.clientY - rect.top) / rect.height - 0.5;
      if (pointerFrame) return;
      pointerFrame = requestAnimationFrame(() => {
        stage.style.setProperty("--px", `${px * 18}px`);
        stage.style.setProperty("--py", `${py * 12}px`);
        pointerFrame = 0;
      });
    };

    if (fine) world.addEventListener("pointermove", onMove);
    else if (!reduceMotion) drift = requestAnimationFrame(driftLoop);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(drift);
      if (pointerFrame) cancelAnimationFrame(pointerFrame);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      world.removeEventListener("pointermove", onMove);
    };
  }, []);

  function magnet(event: MouseEvent<HTMLElement>) {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);
    event.currentTarget.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
  }

  return (
    <MotionConfig reducedMotion="user">
      <header className="hero" id="home" data-tone="home" ref={worldRef}>
        <div className="hero-grain" />
        <div className="aurora a1" />
        <div className="aurora a2" />
        <div className="aurora a3" />
        <svg className="waves" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-40 640 C 180 540, 360 760, 640 640 S 1100 500, 1500 660" />
          <path d="M-60 720 C 220 600, 480 820, 760 700 S 1180 560, 1520 740" />
          <path d="M-20 520 C 260 430, 420 610, 700 500 S 1120 390, 1500 540" />
        </svg>
        <div className="hero-grid">
          <div className="hero-display-wrap">
            <h1 className="hero-display">
              <span className="sr-only">Hari Vignesh L. Build. Design. Innovate.</span>
              <span aria-hidden="true" className="line-solid" onMouseEnter={() => setFilled(true)}>
                <RiseText text="BUILD." delay={0.12} dot="dot blue" />
                <span className="word-gap" />
                <RiseText text="DESIGN." delay={0.28} dot="dot pink" />
              </span>
              <span className="letter-mask line-mask" aria-hidden="true">
                <motion.span
                  className={filled || reduce ? "line-outline filled" : "line-outline"}
                  initial={reduce ? false : { y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  onHoverStart={() => setFilled(true)}
                >
                  INNOVATE.
                </motion.span>
              </span>
            </h1>
          </div>

          <div className="orbit-world" ref={stageRef} aria-hidden="true">
            <div className="orbit-shift">
              <Ring index={1} />
              <Ring index={2} />
              <Ring index={3} />
              <HeroFilm />
              {CHIPS.map((chip) => (
                <span
                  key={chip.label}
                  className="chip-float"
                  data-chip
                  data-ring={chip.ring}
                  data-phase={chip.phase}
                  style={{ borderColor: chip.color, color: chip.color }}
                >
                  {chip.label}
                </span>
              ))}
              <span className="orbit-tag t1">AI & Data Science</span>
              <span className="orbit-tag t2">Full-stack</span>
              <span className="orbit-tag t3">Graphic design</span>
            </div>
          </div>

          <div className="hero-copy">
            <p className="live-badge">
              <i /> Open to internships
            </p>
            <p className="hero-name">{profile.name}</p>
            <p className="role-line">AI Developer | Full-Stack Developer | Graphic Designer</p>
            <p className="hero-intro">
              B.Tech Artificial Intelligence and Data Science at {profile.college}. Intelligent products, full-stack apps, and the graphics that explain them.
            </p>
            <div className="stat-row">
              <div className="stat">
                <b>{cgpa}</b>
                <span>CGPA</span>
              </div>
              <div className="stat">
                <b>{projectCount}</b>
                <span>Projects</span>
              </div>
              <div className="stat">
                <b>{students}+</b>
                <span>Students reached</span>
              </div>
            </div>
            <div className="hero-actions">
              <a className="btn primary" href={profile.resumePdf} download onMouseMove={magnet} onMouseLeave={(event) => (event.currentTarget.style.transform = "")}>
                <Download size={16} /> Download resume
              </a>
              <a className="btn hire" href="#contact" onMouseMove={magnet} onMouseLeave={(event) => (event.currentTarget.style.transform = "")}>
                Hire me
              </a>
              <a className="btn" href="#projects" onMouseMove={magnet} onMouseLeave={(event) => (event.currentTarget.style.transform = "")}>
                View projects
              </a>
              <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
            </div>
          </div>
        </div>
      </header>
    </MotionConfig>
  );
}

function Ring({ index }: { index: 1 | 2 | 3 }) {
  return (
    <>
      <div className={`ring-tilt r${index} is-back`}>
        <div className="clip-back">
          <div className="ring-spin">
            <div className="ring-line" />
          </div>
        </div>
      </div>
      <div className={`ring-tilt r${index} is-front`}>
        <div className="clip-front">
          <div className="ring-spin">
            <div className="ring-line" />
          </div>
        </div>
      </div>
    </>
  );
}
