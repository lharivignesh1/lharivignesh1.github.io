import { Award, ExternalLink, Sparkles, Trophy, Users } from "lucide-react";
import { useEffect, useRef } from "react";
import {
  certifications,
  experiences,
  hackathons,
  leadership,
  presentationPhoto,
  skillCategories,
  softSkills,
  talentChipsRow1,
  talentChipsRow2,
} from "@/data/portfolio";
import { SectionHeading } from "./section-heading";

export function ExperienceSection() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;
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
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: line.parentElement,
              start: "top 75%",
              end: "bottom 60%",
              scrub: 0.6,
            },
          },
        );
      }, lineRef);
    })();

    return () => ctx?.revert();
  }, []);

  return (
    <section id="experience" className="cinema-section py-20 sm:py-28 px-4 sm:px-8 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          kicker="05 // Internships & Practice"
          title="EXPERIENCE"
          subtitle="Hands-on internships across data analytics, UI/UX design, and Python development."
        />

        <div className="relative pl-7 sm:pl-10 space-y-8">
          {/* Self-drawing timeline line */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-white/10"
          >
            <div
              ref={lineRef}
              className="w-full h-full bg-gradient-to-b from-[#ff1a1a] via-[#e10600] to-white/40 origin-top"
            />
          </div>

          {experiences.map((exp) => (
            <article
              key={exp.organization}
              className="relative cinema-glass cinema-card-auto rounded-2xl p-6 sm:p-7 border border-white/12 hover:-translate-y-1 transition-all"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[33px] top-7 w-3.5 h-3.5 rounded-full bg-[#ff1a1a] border-2 border-[#050505] shadow-[0_0_14px_#ff1a1a]"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-white">
                  {exp.role}
                </h3>
                <span className="font-mono-hud text-[11px] tracking-[0.16em] uppercase px-3 py-1 rounded-full border border-[#ff1a1a]/40 bg-[#e10600]/15 text-[#ff6b6b]">
                  {exp.duration}
                </span>
              </div>
              <p className="text-sm font-semibold text-white/80 mt-1">{exp.organization}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-white/70">
                {exp.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#ff1a1a] shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              {"link" in exp && exp.link && (
                <a
                  href={exp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#ff4d4d] hover:text-white transition-colors"
                >
                  View Repository <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LeadershipSection() {
  return (
    <section id="leadership" className="cinema-section py-20 sm:py-28 px-4 sm:px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          kicker="06 // Campus & Technical Communities"
          title="LEADERSHIP"
          subtitle="Contributing to college innovation councils, department design teams, and peer learning."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {leadership.map((item) => (
              <div
                key={item.org}
                className="cinema-glass cinema-card-auto rounded-2xl p-5 border border-white/10 hover:-translate-y-1 transition-all"
              >
                <div className="flex items-center gap-2 text-[#ff4d4d] font-mono-hud text-[10px] tracking-[0.18em] uppercase mb-1.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>{item.role}</span>
                </div>
                <h3 className="font-display text-2xl uppercase text-white">{item.org}</h3>
                <p className="mt-2 text-sm text-white/70 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <figure className="lg:col-span-5 cinema-glass-red rounded-2xl p-3 overflow-hidden">
            <img
              src={presentationPhoto.src}
              alt={presentationPhoto.title}
              width={800}
              height={1066}
              loading="lazy"
              decoding="async"
              className="w-full h-72 sm:h-80 object-cover rounded-xl"
            />
            <figcaption className="p-3">
              <p className="font-mono-hud text-[10px] tracking-[0.2em] uppercase text-[#ff4d4d]">
                450+ Students Reached
              </p>
              <h4 className="font-display text-xl uppercase text-white mt-0.5">
                {presentationPhoto.title}
              </h4>
              <p className="text-xs text-white/70 mt-1 leading-relaxed">
                {presentationPhoto.caption}
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function AchievementsAndCertificationsSection() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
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
        const cards = gsap.utils.toArray<HTMLElement>("[data-achieve-card]");
        gsap.fromTo(
          cards,
          { opacity: 0, y: 28, scale: 0.95, filter: "blur(5px)" },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            stagger: 0.06,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }, wrapRef);
    })();

    return () => ctx?.revert();
  }, []);

  return (
    <section id="achievements" className="cinema-section py-20 sm:py-28 px-4 sm:px-8 border-t border-white/5">
      <div ref={wrapRef} className="max-w-7xl mx-auto space-y-20">
        {/* Hackathons & Events */}
        <div>
          <SectionHeading
            kicker="07 // Hackathons & Events"
            title="ACHIEVEMENTS"
            subtitle="Active participation across national hackathons, agentic AI botathons, and project expos."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {hackathons.map((item) => (
              <div
                key={item.name}
                data-achieve-card
                data-reveal
                className="cinema-glass cinema-card-auto rounded-2xl p-5 border border-white/10 hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Trophy className="w-4 h-4 text-[#ff1a1a]" />
                    <span className="px-2.5 py-0.5 rounded-full border border-white/20 bg-white/5 text-[10px] font-bold tracking-[0.16em] uppercase text-white/80">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-xl uppercase text-white">{item.name}</h3>
                  <p className="mt-2 text-sm text-white/65 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-5 h-5 text-[#ff1a1a]" />
            <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-white">
              CERTIFICATIONS<span className="text-[#ff1a1a]">.</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                data-achieve-card
                data-reveal
                className="cinema-glass cinema-card-auto rounded-xl p-4 border border-white/10 hover:-translate-y-1 transition-all"
              >
                <p className="text-sm font-semibold text-white/90 leading-snug">{cert.title}</p>
                <p className="mt-1.5 font-mono-hud text-[10px] tracking-[0.16em] uppercase text-[#ff4d4d]">
                  {cert.issuer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <Sparkles className="w-5 h-5 text-[#ff1a1a]" />
            <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-white">
              SOFT SKILLS<span className="text-[#ff1a1a]">.</span>
            </h3>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full cinema-glass border border-white/12 text-xs sm:text-sm font-medium text-white/85 hover:border-[#ff1a1a]/60 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function MyTalentsSection() {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lastY = window.scrollY;
    let raf = 0;

    const onScroll = () => {
      const y = window.scrollY;
      const vel = Math.max(-10, Math.min(10, (y - lastY) * 0.25));
      lastY = y;
      if (row1Ref.current) row1Ref.current.style.transform = `skewX(${-vel}deg)`;
      if (row2Ref.current) row2Ref.current.style.transform = `skewX(${vel}deg)`;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (row1Ref.current) row1Ref.current.style.transform = "skewX(0deg)";
        if (row2Ref.current) row2Ref.current.style.transform = "skewX(0deg)";
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="talents" className="cinema-section py-20 sm:py-28 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <SectionHeading
          kicker="08 // Technical Stack"
          title="MY TALENTS"
          subtitle="Languages, AI & ML frameworks, databases, data analytics, and design tools."
        />
      </div>

      {/* Two opposite-direction infinite marquee rows */}
      <div className="marquee-wrap space-y-4 py-4">
        <div ref={row1Ref} className="transition-transform duration-200 ease-out overflow-hidden">
          <div className="marquee-track-left gap-3">
            {[...talentChipsRow1, ...talentChipsRow1].map((chip, idx) => (
              <span
                key={`r1-${chip}-${idx}`}
                className="cinema-glass px-5 py-3 rounded-xl border border-white/12 text-xs sm:text-sm font-bold tracking-wider uppercase text-white whitespace-nowrap flex items-center gap-2.5"
              >
                <span className="w-2 h-2 rounded-full bg-[#ff1a1a] shadow-[0_0_8px_#ff1a1a]" />
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div ref={row2Ref} className="transition-transform duration-200 ease-out overflow-hidden">
          <div className="marquee-track-right gap-3">
            {[...talentChipsRow2, ...talentChipsRow2].map((chip, idx) => (
              <span
                key={`r2-${chip}-${idx}`}
                className="cinema-glass-red px-5 py-3 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase text-white whitespace-nowrap flex items-center gap-2.5"
              >
                <span className="w-2 h-2 rounded-full bg-white/80" />
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Full categorized skill matrix */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skillCategories.map((cat) => (
          <div key={cat.name} className="cinema-glass rounded-2xl p-5 border border-white/10">
            <h3 className="font-mono-hud text-xs tracking-[0.2em] uppercase text-[#ff4d4d] mb-3">
              {cat.name}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/80"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
