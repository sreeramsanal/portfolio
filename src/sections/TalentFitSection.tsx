"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { ensureGsap } from "@/animations/gsap";
import { TALENTFIT_WORKFLOW } from "@/data/aiJourney";
import { TALENTFIT_CAPABILITIES, TALENTFIT_STACK, TALENTFIT_URL } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function TalentFitSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !playing) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TALENTFIT_WORKFLOW.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [playing, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-tf-reveal]", {
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const activeStage = TALENTFIT_WORKFLOW[activeIndex] ?? TALENTFIT_WORKFLOW[0];

  return (
    <section
      id="talentfit"
      ref={sectionRef}
      aria-labelledby="talentfit-heading"
      className="relative overflow-hidden border-t border-[#f2ede4]/[0.08] bg-ai-stage py-24 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div
          data-tf-reveal
          className="flex flex-col gap-6 border-b border-[#f2ede4]/10 pb-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-[14px] font-medium text-accent-teal">
              Featured AI Project · AI Engineering | Generative AI | Resume Analysis
            </p>
            <h2
              id="talentfit-heading"
              className="font-display-editorial text-[clamp(2.4rem,4.6vw,4.1rem)] font-semibold leading-[1.03] tracking-[-0.032em] text-ink"
            >
              TalentFit AI
            </h2>
            <p className="mt-4 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-secondary md:text-[17.5px]">
              An AI-powered resume analysis and job matching application built with Python,
              Google Gemini, Streamlit, and Pydantic. It turns unstructured PDF and TXT resumes
              into validated candidate profiles, compares them against job requirements, ranks
              applicants, and exports structured CSV results.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={TALENTFIT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent-teal px-6 py-3 text-sm font-medium text-[#111614] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#97bbad] active:scale-[0.98]"
            >
              <span>Explore Live Application</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div data-tf-reveal className="mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[14px] font-medium text-ink-secondary">
              Interactive application workflow — select any stage to inspect
            </p>
            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setPlaying((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-full border border-[#f2ede4]/15 bg-[#f2ede4]/[0.04] px-3.5 py-1.5 text-[12.5px] font-medium text-ink-secondary transition-colors hover:border-[#f2ede4]/30 hover:text-ink"
                aria-label={playing ? "Pause pipeline walkthrough" : "Play pipeline walkthrough"}
              >
                {playing ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Auto-stepping</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Play flow</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="TalentFit AI processing workflow"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
          >
            {TALENTFIT_WORKFLOW.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveIndex(idx);
                    setPlaying(false);
                  }}
                  className={`relative flex flex-col items-start rounded-xl border px-3.5 py-3.5 text-left transition-all duration-200 ${
                    isActive
                      ? "border-accent-teal/75 bg-accent-teal/[0.12] text-ink"
                      : isCompleted
                        ? "border-[#f2ede4]/16 bg-[#f2ede4]/[0.04] text-ink-secondary hover:border-[#f2ede4]/28 hover:text-ink"
                        : "border-[#f2ede4]/[0.08] bg-transparent text-ink-muted hover:border-[#f2ede4]/20 hover:text-ink-secondary"
                  }`}
                >
                  <div className="mb-2 flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-[11.5px] tabular-nums ${
                        isActive ? "font-medium text-accent-teal" : "text-ink-muted"
                      }`}
                    >
                      {stage.step}/6
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive
                          ? "bg-accent-teal"
                          : isCompleted
                            ? "bg-accent/80"
                            : "bg-[#f2ede4]/16"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-[13.5px] font-medium leading-snug">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="mt-5 grid grid-cols-1 gap-8 overflow-hidden rounded-2xl border border-[#f2ede4]/10 bg-elevated p-5 sm:p-6 md:p-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="min-w-0 lg:col-span-6">
              <p className="font-mono text-[12px] font-medium text-accent-teal">
                Stage {activeStage.step} of {TALENTFIT_WORKFLOW.length}
              </p>
              <h3 className="font-display-editorial mt-2 text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold tracking-[-0.02em] text-ink">
                {activeStage.title}
              </h3>
              <p className="mt-3 max-w-[50ch] text-[15.5px] leading-relaxed text-ink-secondary">
                {activeStage.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {activeStage.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-accent-teal/[0.14] px-2.5 py-1 text-[12.5px] font-medium text-[#b5d4c8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="w-full max-w-full overflow-hidden rounded-xl border border-[#f2ede4]/10 bg-[#141311]">
                <div className="flex items-center justify-between gap-2 border-b border-[#f2ede4]/[0.08] px-3.5 py-2.5 text-[12px] text-ink-muted sm:px-4">
                  <span>Illustrative schema</span>
                  <span className="font-mono shrink-0 text-[11px]">{activeStage.shortTitle}</span>
                </div>
                <pre className="font-mono max-w-full overflow-x-auto p-3.5 text-[11.5px] leading-relaxed text-[#e5ded2] sm:p-4 sm:text-[13px]">
                  <code>{activeStage.illustrativePayload}</code>
                </pre>
              </div>
              <p className="mt-2.5 text-[12px] leading-relaxed text-ink-muted">
                Illustrative pipeline structure only — not a live screenshot or fabricated accuracy output.
              </p>
            </div>
          </div>
        </div>

        <div
          data-tf-reveal
          className="mt-12 grid gap-10 border-t border-[#f2ede4]/10 pt-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <h3 className="mb-4 text-[13.5px] font-medium text-ink-muted">
              Implemented functionality
            </h3>
            <ul className="grid grid-cols-1 gap-2.5 text-[15px] text-ink-secondary sm:grid-cols-2">
              {TALENTFIT_CAPABILITIES.map((cap) => (
                <li key={cap} className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-teal"
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h3 className="mb-4 text-[13.5px] font-medium text-ink-muted">
              Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {TALENTFIT_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#f2ede4]/12 bg-[#f2ede4]/[0.04] px-3 py-1.5 text-[13.5px] text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
