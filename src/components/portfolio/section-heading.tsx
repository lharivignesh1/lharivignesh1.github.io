import { useEffect, useRef } from "react";

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  dotColor?: "red" | "white";
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  kicker,
  title,
  dotColor = "red",
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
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
        gsap.fromTo(
          el,
          { opacity: 0, y: 28, filter: "blur(8px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }, ref);
    })();

    return () => ctx?.revert();
  }, []);

  const isCenter = align === "center";
  const cleanTitle = title.endsWith(".") ? title.slice(0, -1) : title;

  return (
    <div
      ref={ref}
      data-reveal
      className={`mb-10 sm:mb-14 ${isCenter ? "text-center mx-auto max-w-3xl" : "text-left max-w-2xl"}`}
    >
      {kicker && (
        <p className="font-mono-hud text-[11px] font-semibold tracking-[0.28em] uppercase text-[#ff4d4d] mb-2">
          {kicker}
        </p>
      )}
      <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl tracking-tight uppercase text-white leading-[0.95]">
        {cleanTitle}
        <span className={dotColor === "red" ? "text-[#ff1a1a]" : "text-white"}>.</span>
      </h2>
      <div
        className={`mt-3 h-[3px] w-16 bg-gradient-to-r from-[#e10600] to-[#ff1a1a] rounded-full shadow-[0_0_16px_#ff1a1a] ${
          isCenter ? "mx-auto" : ""
        }`}
      />
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
