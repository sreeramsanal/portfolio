"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowDownRight } from "lucide-react";
import { ensureGsap } from "@/animations/gsap";
import { ResumeButton } from "@/components/ResumeButton";
import { WebGLFallback } from "@/components/WebGLFallback";
import { PROFILE } from "@/data/profile";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const HeroCanvas = dynamic(() => import("@/canvas/HeroCanvas"), {
  ssr: false,
  loading: () => <WebGLFallback subtle />,
});

export function HeroSection() {
  const [sectionRef, inView] = useInView<HTMLElement>("150px 0px");
  const contentRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !contentRef.current) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, contentRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-void pb-9 pt-24 md:pb-14 lg:pb-16"
    >
      {/* Interactive 3D Brushed Brass & Smoked Glass Orrery */}
      <HeroCanvas active={inView} />

      {/* Warm smoked readability veil preserving crisp 3D depth on the right */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_74%_at_16%_76%,rgba(24,23,21,0.9)_0%,rgba(24,23,21,0.48)_56%,rgba(24,23,21,0)_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-void via-void/65 to-transparent"
        aria-hidden="true"
      />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 md:px-10"
      >
        <div className="h-[27svh] shrink-0 lg:hidden" aria-hidden="true" />

        <div className="max-w-3xl lg:pb-2">
          <p
            data-hero-reveal
            className="mb-3 text-[16px] font-medium tracking-[-0.01em] text-accent md:text-[18px]"
          >
            {PROFILE.heroIntro}
          </p>
          <h1
            data-hero-reveal
            className="font-display-editorial text-[clamp(2.05rem,4.35vw,4.15rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink [text-wrap:balance]"
          >
            {PROFILE.heroHeadline}
          </h1>
          <p
            data-hero-reveal
            className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-ink-secondary md:text-[17.5px]"
          >
            {PROFILE.heroSupport}
          </p>

          <div
            data-hero-reveal
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#talentfit"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-void shadow-[0_10px_30px_-12px_rgba(201,164,97,0.5)] transition-transform duration-200 hover:scale-[1.02] hover:bg-accent-hover active:scale-[0.98]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <ResumeButton variant="ghost" />
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none relative z-10 mt-10 hidden justify-center lg:flex"
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[11px] font-medium tracking-[0.14em] text-ink-muted">
            Scroll
          </span>
          <span className="relative h-9 w-[1px] overflow-hidden bg-[#f2ede4]/16">
            <span className="animate-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-accent" />
          </span>
        </div>
      </div>
    </section>
  );
}
