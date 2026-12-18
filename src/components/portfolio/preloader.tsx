import { useEffect, useState } from "react";

const STORAGE_KEY = "hvl-preloader-seen";

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (seen || prefersReduced) {
      return;
    }

    setVisible(true);
    const start = performance.now();
    const duration = 1850;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease out cubic with slight step jitter
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.min(100, Math.round(eased * 100));
      setCount(next);

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setOpening(true);
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          // ignore storage errors
        }
        window.setTimeout(() => {
          setVisible(false);
        }, 620);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const skip = () => {
    setOpening(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }
    window.setTimeout(() => setVisible(false), 320);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[120] bg-[#050505] text-white flex flex-col justify-between p-6 sm:p-10 transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        opening ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Top-left huge glitchy counter */}
      <div className="flex items-start justify-between">
        <div className="relative select-none">
          <span
            className="font-display text-7xl sm:text-9xl leading-none tracking-tight text-white tabular-nums inline-block"
            style={{
              textShadow:
                count % 7 === 0
                  ? "3px 0 #ff1a1a, -3px 0 rgba(255,255,255,0.4)"
                  : "0 0 28px rgba(255,26,26,0.28)",
            }}
          >
            {count}
            <span className="text-[#ff1a1a] text-4xl sm:text-6xl align-top ml-1">%</span>
          </span>
        </div>

        <button
          type="button"
          onClick={skip}
          className="px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:border-[#ff1a1a]/60 hover:bg-[#e10600]/20 text-[11px] font-semibold tracking-[0.22em] uppercase text-white/75 hover:text-white transition-colors min-h-[44px]"
        >
          Skip Intro
        </button>
      </div>

      {/* Centered tagline */}
      <div className="text-center my-auto px-4">
        <p className="text-xs sm:text-sm font-semibold tracking-[0.34em] uppercase text-white/85">
          LEARN. BUILD. CREATE.{" "}
          <span className="text-[#ff1a1a] drop-shadow-[0_0_14px_rgba(255,26,26,0.8)]">
            INNOVATE.
          </span>
        </p>
      </div>

      {/* Bottom progress hairline */}
      <div className="w-full max-w-md mx-auto">
        <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
          <div
            className="h-full bg-gradient-to-r from-[#e10600] to-[#ff1a1a] transition-all duration-75"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>
    </div>
  );
}
