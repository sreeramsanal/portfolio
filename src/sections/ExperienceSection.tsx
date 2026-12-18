"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { ensureGsap } from "@/animations/gsap";
import { EXPERIENCE } from "@/data/experience";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ExperienceSection() {
  const [expandedIds, setExpandedIds] = useState<string[]>(["experion", "infosys", "ey"]);
  const [activeDomainId, setActiveDomainId] = useState<string>("workforce");
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: "[data-exp-list]",
              start: "top 68%",
              end: "bottom 72%",
              scrub: 0.4,
            },
          }
        );
      }

      gsap.from("[data-exp-item]", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "[data-exp-list]",
          start: "top 86%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="relative border-t border-[#f2ede4]/[0.08] bg-void py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2
                id="experience-heading"
                className="font-display-editorial text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-ink"
              >
                Professional Experience
              </h2>
              <p className="mt-4 max-w-[34ch] text-[15.5px] leading-relaxed text-ink-secondary">
                A chronology across augmented reality, multi-platform OTT streaming, workforce
                software, and digital health.
              </p>

              <div className="mt-8 hidden space-y-2.5 text-[14px] lg:block">
                {EXPERIENCE.map((item) => (
                  <a
                    key={item.id}
                    href={`#role-${item.id}`}
                    className="flex items-center justify-between border-b border-[#f2ede4]/10 py-2 text-ink-secondary transition-colors hover:border-[#c9a461]/45 hover:text-ink"
                  >
                    <span className="font-medium">{item.company}</span>
                    <span className="font-mono text-[12px] text-ink-muted tabular-nums">
                      {item.startYear}–{item.endYear}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div data-exp-list className="relative pl-6 md:pl-10 lg:col-span-8">
            <div
              className="absolute bottom-2 left-0 top-2 w-[1px] bg-[#f2ede4]/12"
              aria-hidden="true"
            />
            <div
              ref={progressRef}
              className="absolute bottom-2 left-0 top-2 w-[1.5px] bg-gradient-to-b from-accent to-accent-teal"
              style={reducedMotion ? { transform: "scaleY(1)" } : undefined}
              aria-hidden="true"
            />

            <div className="space-y-14">
              {EXPERIENCE.map((entry) => {
                const isOpen = expandedIds.includes(entry.id);
                const activeDomain =
                  entry.domains?.find((d) => d.id === activeDomainId) ??
                  entry.domains?.[0];

                return (
                  <article
                    key={entry.id}
                    id={`role-${entry.id}`}
                    data-exp-item
                    className="relative scroll-mt-28 border-b border-[#f2ede4]/10 pb-12 last:border-b-0 last:pb-0"
                  >
                    <span
                      className="absolute -left-[29px] top-2.5 h-2.5 w-2.5 rounded-full border-2 border-void bg-accent md:-left-[45px]"
                      aria-hidden="true"
                    />

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="font-display-editorial text-[clamp(1.55rem,2.5vw,2.15rem)] font-semibold tracking-[-0.022em] text-ink">
                          {entry.company}
                        </h3>
                        <p className="mt-1 flex flex-wrap items-center gap-2 text-[15.5px] text-ink-secondary">
                          <span
                            className={
                              entry.isDesignationPlaceholder
                                ? "rounded border border-dashed border-[#f2ede4]/25 bg-elevated/70 px-2 py-0.5 font-mono text-[13px] text-ink-muted"
                                : "font-medium text-ink"
                            }
                          >
                            {entry.designation}
                          </span>
                          {entry.isDesignationPlaceholder && (
                            <span className="text-[12.5px] text-ink-muted">
                              Editable in profile data
                            </span>
                          )}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 self-start">
                        <span className="font-mono text-[13px] font-medium text-accent tabular-nums">
                          {entry.period}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleItem(entry.id)}
                          aria-expanded={isOpen}
                          aria-controls={`exp-panel-${entry.id}`}
                          aria-label={`${isOpen ? "Collapse" : "Expand"} ${entry.company} details`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f2ede4]/16 bg-elevated text-ink-secondary transition-colors hover:border-[#c9a461]/50 hover:text-ink"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    <p className="mt-5 max-w-[64ch] text-[15.5px] leading-[1.68] text-ink-secondary">
                      {entry.summary}
                    </p>

                    {isOpen && (
                      <div id={`exp-panel-${entry.id}`} className="mt-7 space-y-6">
                        {entry.domains && activeDomain && (
                          <div className="rounded-2xl border border-[#f2ede4]/10 bg-elevated p-5 md:p-6">
                            <div
                              role="tablist"
                              aria-label="Product domains at Experion Technologies"
                              className="flex flex-wrap gap-2 border-b border-[#f2ede4]/[0.08] pb-4"
                            >
                              {entry.domains.map((domain) => {
                                const selected = domain.id === activeDomain.id;
                                return (
                                  <button
                                    key={domain.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={selected}
                                    onClick={() => setActiveDomainId(domain.id)}
                                    className={`rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors ${
                                      selected
                                        ? "bg-accent text-void"
                                        : "border border-[#f2ede4]/14 text-ink-secondary hover:border-[#f2ede4]/30 hover:text-ink"
                                    }`}
                                  >
                                    {domain.label}
                                  </button>
                                );
                              })}
                            </div>

                            <div role="tabpanel" className="mt-5">
                              <h4 className="font-display-editorial text-[19px] font-medium text-ink">
                                {activeDomain.title}
                              </h4>
                              <p className="mt-2.5 max-w-[60ch] text-[15px] leading-relaxed text-ink-secondary">
                                {activeDomain.summary}
                              </p>
                              <div className="mt-4 flex flex-wrap gap-2">
                                {activeDomain.technologies.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-md bg-[#f2ede4]/[0.07] px-2.5 py-1 text-[12.5px] font-medium text-ink"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {entry.platforms && (
                          <div className="grid gap-6 md:grid-cols-2">
                            <div>
                              <h4 className="mb-3 text-[13px] font-medium text-ink-muted">
                                Supported platforms
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {entry.platforms.map((platform) => (
                                  <span
                                    key={platform}
                                    className="rounded-full border border-[#f2ede4]/14 bg-elevated/70 px-3 py-1 text-[13px] text-ink"
                                  >
                                    {platform}
                                  </span>
                                ))}
                              </div>
                            </div>
                            {entry.capabilities && (
                              <div>
                                <h4 className="mb-3 text-[13px] font-medium text-ink-muted">
                                  OTT product functionality
                                </h4>
                                <ul className="grid grid-cols-1 gap-1.5 text-[14px] text-ink-secondary sm:grid-cols-2">
                                  {entry.capabilities.map((cap) => (
                                    <li key={cap} className="flex items-center gap-2">
                                      <span
                                        className="h-1 w-1 shrink-0 rounded-full bg-accent"
                                        aria-hidden="true"
                                      />
                                      <span>{cap}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}

                        {entry.responsibilities && (
                          <div>
                            <h4 className="mb-3 text-[13px] font-medium text-ink-muted">
                              Historical responsibilities
                            </h4>
                            <ul className="space-y-2 text-[14.5px] leading-relaxed text-ink-secondary">
                              {entry.responsibilities.map((resp) => (
                                <li key={resp} className="flex items-start gap-3">
                                  <span
                                    className="mt-2.5 h-[1px] w-3 shrink-0 bg-accent"
                                    aria-hidden="true"
                                  />
                                  <span>{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {entry.highlights && (
                          <div className="grid gap-5 md:grid-cols-2">
                            {entry.highlights.map((highlight) => (
                              <div
                                key={highlight.title}
                                className="border-l-2 border-accent-teal/65 pl-4"
                              >
                                <h4 className="font-display-editorial text-[17.5px] font-medium text-ink">
                                  {highlight.title}
                                </h4>
                                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-secondary">
                                  {highlight.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                        {!entry.domains && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {entry.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-[#f2ede4]/10 bg-elevated/60 px-2.5 py-1 text-[12.5px] text-ink-secondary"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
