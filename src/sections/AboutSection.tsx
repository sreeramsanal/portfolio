"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ensureGsap } from "@/animations/gsap";
import { EVOLUTION_ERAS, PROFILE } from "@/data/profile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function AboutSection() {
  const [selectedEra, setSelectedEra] = useState("products");
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const currentEra =
    EVOLUTION_ERAS.find((era) => era.id === selectedEra) ?? EVOLUTION_ERAS[0];

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-about-reveal]", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 86%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative border-t border-[#f2ede4]/[0.08] bg-deep py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Editorial portrait frame harmonized with warm smoked slate & brass */}
          <div data-about-reveal className="lg:col-span-5">
            <div className="mx-auto max-w-sm lg:sticky lg:top-28 lg:max-w-none">
              <div className="relative overflow-hidden rounded-2xl border border-[#c9a461]/22 bg-[#1c1814] shadow-[0_32px_70px_-34px_rgba(0,0,0,0.85)]">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src="/sreeram-portrait.jpg"
                    alt={`Portrait of ${PROFILE.fullName}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-[50%_15%]"
                  />
                </div>
                {/* Soft edge vignette blending portrait studio tone into the page */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#f2ede4]/[0.08]"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#181512]/55 to-transparent"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-[13px] text-ink-muted">
                <span className="font-medium text-ink">{PROFILE.fullName}</span>
                <span>{PROFILE.currentExperionDesignation}</span>
              </div>
            </div>
          </div>

          {/* Narrative + reverse-chronological engineering progression */}
          <div className="lg:col-span-7">
            <h2
              id="about-heading"
              data-about-reveal
              className="font-display-editorial text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-ink [text-wrap:balance]"
            >
              From cross-platform interfaces to intelligent software systems.
            </h2>

            <div
              data-about-reveal
              className="mt-7 max-w-[60ch] space-y-5 text-[16px] leading-[1.72] text-ink-secondary md:text-[17px]"
            >
              <p>
                I&apos;m a software engineer with hands-on experience spanning cross-platform
                mobile development, frontend engineering, application development, and backend
                integration. My core stack centers on React Native, React, TypeScript, and
                JavaScript.
              </p>
              <p>
                Over the past several years, I have contributed to real-world products across
                varied domains—starting with augmented reality prototypes, moving into connected
                TV and mobile OTT streaming, and building workforce technology and digital
                health applications.
              </p>
              <p>
                Outside day-to-day product engineering, I design and deploy independent web
                applications and focus steadily on AI engineering: building LLM applications,
                structuring model outputs with Pydantic, and experimenting with
                Retrieval-Augmented Generation pipelines.
              </p>
            </div>

            <div data-about-reveal className="mt-12">
              <p className="mb-4 text-sm font-medium text-ink-muted">
                Engineering progression — select a chapter
              </p>

              <div className="divide-y divide-[#f2ede4]/10 border-y border-[#f2ede4]/10">
                {EVOLUTION_ERAS.map((era) => {
                  const isActive = era.id === currentEra.id;
                  return (
                    <button
                      key={era.id}
                      type="button"
                      onClick={() => setSelectedEra(era.id)}
                      aria-expanded={isActive}
                      className={`group flex w-full flex-col py-4 text-left transition-colors ${
                        isActive ? "text-ink" : "text-ink-secondary hover:text-ink"
                      }`}
                    >
                      <div className="flex w-full items-baseline justify-between gap-4">
                        <span className="font-display-editorial text-[19px] font-medium tracking-[-0.015em]">
                          {era.title}
                        </span>
                        <span className="font-mono shrink-0 text-[12px] text-ink-muted tabular-nums">
                          {era.period}
                        </span>
                      </div>

                      {isActive && (
                        <div className="mt-3 pr-2">
                          <p className="text-[14.5px] leading-relaxed text-ink-secondary">
                            {era.summary}
                          </p>
                          <div className="mt-3 flex items-center justify-between text-[13px]">
                            <span className="font-medium text-accent">{era.company}</span>
                            <a
                              href={era.anchor}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 font-medium text-ink transition-colors hover:text-accent"
                            >
                              <span>View section</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
