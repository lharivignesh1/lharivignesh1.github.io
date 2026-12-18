import { useEffect, useRef, useState } from "react";

/**
 * Ambient red embers + subtle neural network node graph reacting to cursor.
 * Automatically pauses when tab is hidden and reduces particle count on mobile.
 */
export function EmberAndNeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const isMobile = width < 768;
    const emberCount = isMobile ? 16 : 36;
    const nodeCount = isMobile ? 10 : 22;

    const pointer = { x: width * 0.5, y: height * 0.4, active: false };

    const embers = Array.from({ length: emberCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 1.9,
      vy: -(0.22 + Math.random() * 0.55),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.25 + Math.random() * 0.6,
    }));

    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.24,
    }));

    let raf = 0;
    let running = !document.hidden;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onVisibility = () => {
      running = !document.hidden;
      if (running) {
        raf = requestAnimationFrame(draw);
      }
    };

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      // Neural network nodes
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]!;
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        if (pointer.active && !isMobile) {
          const dx = pointer.x - a.x;
          const dy = pointer.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 170 && dist > 1) {
            a.x += (dx / dist) * 0.25;
            a.y += (dy / dist) * 0.25;
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]!;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 165) {
            ctx.strokeStyle = `rgba(255, 26, 26, ${(1 - dist / 165) * 0.14})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = "rgba(255, 42, 42, 0.36)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating red embers
      for (const e of embers) {
        e.x += e.vx;
        e.y += e.vy;
        if (e.y < -10) {
          e.y = height + 10;
          e.x = Math.random() * width;
        }
        if (e.x < -10) e.x = width + 10;
        if (e.x > width + 10) e.x = -10;

        ctx.fillStyle = `rgba(255, 38, 38, ${e.alpha})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    if (running) {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1]"
    />
  );
}

const TERMINAL_LINES = [
  "> hari.skills.load()",
  "> projects.count = 13",
  "> status = open_to_internships",
];

/**
 * Floating terminal HUD card typing Hari's live status & skills.
 */
export function TerminalHudCard() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % (TERMINAL_LINES.length + 1));
    }, 1600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="hidden lg:block cinema-glass rounded-xl p-3.5 w-64 font-mono-hud text-[11px] leading-relaxed border border-white/12 shadow-[0_12px_36px_rgba(225,6,0,0.16)]"
    >
      <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-white/10">
        <span className="w-2 h-2 rounded-full bg-[#ff1a1a]" />
        <span className="w-2 h-2 rounded-full bg-white/30" />
        <span className="w-2 h-2 rounded-full bg-white/15" />
        <span className="ml-auto text-[9px] tracking-[0.2em] uppercase text-white/45">
          SYS.HUD
        </span>
      </div>
      {TERMINAL_LINES.map((line, idx) => (
        <div
          key={line}
          className={`transition-opacity duration-300 ${
            idx <= step ? "opacity-100" : "opacity-25"
          } ${idx === 2 ? "text-[#ff4d4d]" : "text-white/80"}`}
        >
          {line}
        </div>
      ))}
    </div>
  );
}

/**
 * Computer-vision HUD tied to SmartTravel YOLO project (moving bounding boxes + radar sweep).
 */
export function YoloVisionHud() {
  return (
    <div
      aria-hidden="true"
      className="hidden xl:block cinema-glass rounded-xl p-3 w-56 font-mono-hud text-[10px] border border-[#ff1a1a]/30 relative overflow-hidden"
    >
      <div className="flex items-center justify-between text-white/70 mb-2">
        <span className="tracking-widest uppercase">YOLO.CV // LIVE</span>
        <span className="text-[#ff1a1a] animate-pulse">● 60 FPS</span>
      </div>
      <div className="relative h-20 rounded-lg bg-black/70 border border-white/10 overflow-hidden">
        {/* Perspective grid */}
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,26,26,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,26,26,0.35) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        {/* Moving bounding box */}
        <div className="absolute top-3 left-4 w-16 h-10 border border-[#ff1a1a] bg-[#ff1a1a]/10 animate-pulse">
          <span className="absolute -top-3.5 left-0 bg-[#e10600] text-white px-1 text-[8px]">
            OBJ 0.98
          </span>
        </div>
        {/* Radar sweep circle */}
        <div className="absolute right-3 bottom-2 w-10 h-10 rounded-full border border-[#ff1a1a]/40 flex items-center justify-center">
          <div className="w-1/2 h-[1px] bg-[#ff1a1a] origin-left spin-slow" />
        </div>
      </div>
    </div>
  );
}

/**
 * Draggable / auto-rotating 3D cube of Hari's core tech stack.
 */
const CUBE_FACES = [
  { label: "Python", sub: "AI / ML" },
  { label: "React", sub: "Frontend" },
  { label: "Java", sub: "Backend" },
  { label: "OpenCV", sub: "Vision" },
  { label: "Firebase", sub: "Cloud" },
  { label: "Figma", sub: "Design" },
];

export function TechOrbitCube() {
  const [rot, setRot] = useState({ x: -18, y: 28 });
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!dragRef.current.active) {
        setRot((r) => ({ x: r.x, y: r.y + 0.6 }));
      }
    }, 32);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className="select-none cursor-grab active:cursor-grabbing flex flex-col items-center gap-3"
      onPointerDown={(e) => {
        dragRef.current = { active: true, x: e.clientX, y: e.clientY };
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.x;
        const dy = e.clientY - dragRef.current.y;
        dragRef.current.x = e.clientX;
        dragRef.current.y = e.clientY;
        setRot((r) => ({ x: r.x - dy * 0.5, y: r.y + dx * 0.5 }));
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
      }}
      onPointerLeave={() => {
        dragRef.current.active = false;
      }}
      aria-label="Interactive 3D tech stack cube — drag to rotate"
    >
      <div className="w-28 h-28" style={{ perspective: "600px" }}>
        <div
          className="relative w-full h-full"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
          }}
        >
          {CUBE_FACES.map((face, i) => {
            const transforms = [
              "translateZ(56px)",
              "rotateY(180deg) translateZ(56px)",
              "rotateY(90deg) translateZ(56px)",
              "rotateY(-90deg) translateZ(56px)",
              "rotateX(90deg) translateZ(56px)",
              "rotateX(-90deg) translateZ(56px)",
            ];
            return (
              <div
                key={face.label}
                className="absolute inset-0 cinema-glass-red rounded-xl flex flex-col items-center justify-center text-center p-2 border border-[#ff1a1a]/55"
                style={{
                  transform: transforms[i],
                  backfaceVisibility: "hidden",
                }}
              >
                <span className="font-display text-lg tracking-wide text-white">
                  {face.label}
                </span>
                <span className="font-mono-hud text-[9px] uppercase tracking-widest text-[#ff4d4d]">
                  {face.sub}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <span className="font-mono-hud text-[10px] tracking-[0.2em] uppercase text-white/45">
        Drag 3D Stack Cube
      </span>
    </div>
  );
}
