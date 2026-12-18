import { useEffect, useRef } from "react";
import { AboutSection, WhatIDoSection } from "./about-and-services";
import { Assistant } from "./assistant";
import { ContactSection, Footer } from "./contact-and-footer";
import {
  AchievementsAndCertificationsSection,
  ExperienceSection,
  LeadershipSection,
  MyTalentsSection,
} from "./credentials-sections";
import { DesignStudioSection } from "./design-studio";
import { HeroSection } from "./hero";
import { Navbar } from "./navbar";
import { Preloader } from "./preloader";
import { ProjectsSection } from "./projects-section";
import { EmberAndNeuralCanvas } from "./tech-ambient";

function CustomDesktopCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const onMove = (e: PointerEvent) => {
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <>
      <div ref={ringRef} aria-hidden="true" className="custom-cursor-ring" />
      <div ref={dotRef} aria-hidden="true" className="custom-cursor-dot" />
    </>
  );
}

export function Portfolio() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || isTouch) return;

    let raf = 0;
    let lenisInstance: { raf: (t: number) => void; destroy: () => void } | undefined;

    (async () => {
      const [{ default: Lenis }] = await Promise.all([import("lenis")]);
      const lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
      });
      lenisInstance = lenis;
      const loop = (time: number) => {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    })();

    return () => {
      cancelAnimationFrame(raf);
      lenisInstance?.destroy();
    };
  }, []);

  return (
    <div className="min-h-dvh bg-[#050505] text-white relative">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Preloader />
      <CustomDesktopCursor />
      <div aria-hidden="true" className="film-grain" />
      <EmberAndNeuralCanvas />
      <Navbar />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <WhatIDoSection />
        <DesignStudioSection />
        <ExperienceSection />
        <LeadershipSection />
        <AchievementsAndCertificationsSection />
        <MyTalentsSection />
        <ContactSection />
      </main>

      <Footer />
      <Assistant />
    </div>
  );
}
