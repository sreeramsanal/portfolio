"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Expand } from "lucide-react";
import { ensureGsap } from "@/animations/gsap";
import { ProjectLightbox } from "@/components/ProjectLightbox";
import { PERSONAL_PROJECTS } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ProjectsSection() {
  const [lightbox, setLightbox] = useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);
  const [activeToolCategory, setActiveToolCategory] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const cinescope = PERSONAL_PROJECTS.find((p) => p.id === "cinescope")!;
  const arcade = PERSONAL_PROJECTS.find((p) => p.id === "arcade-games")!;
  const toolbox = PERSONAL_PROJECTS.find((p) => p.id === "toolbox")!;

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-project-band]").forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const activeTools =
    toolbox.toolCategories?.[activeToolCategory] ?? toolbox.toolCategories?.[0];

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative border-t border-[#f2ede4]/[0.08] bg-void py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16 max-w-2xl md:mb-24">
          <h2
            id="projects-heading"
            className="font-display-editorial text-[clamp(2.1rem,3.9vw,3.45rem)] font-semibold leading-[1.06] tracking-[-0.028em] text-ink"
          >
            Development Lab
          </h2>
          <p className="mt-4 text-[16.5px] leading-relaxed text-ink-secondary">
            Three deployed frontend applications built independently to explore browser media,
            Canvas 2D physics, client-side architecture, and zero-backend utilities.
          </p>
        </div>

        <div className="space-y-24 md:space-y-32">
          {/* 1. CineScope — 7/5 widescreen dark cinema spotlight */}
          <article
            data-project-band
            className="grid gap-10 border-t border-[#f2ede4]/10 pt-12 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: cinescope.previewImage,
                    alt: cinescope.previewAlt,
                    title: cinescope.title,
                  })
                }
                aria-label="Enlarge CineScope screenshot preview"
                className="group relative block w-full overflow-hidden rounded-2xl border border-[#c9a461]/26 bg-[#0c0e12] text-left shadow-[0_30px_64px_-32px_rgba(0,0,0,0.85)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0c0e12]">
                  <img
                    src={cinescope.previewImage}
                    alt={cinescope.previewAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#181715]/85 px-2.5 py-1 text-[11.5px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>Inspect</span>
                </span>
              </button>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[13.5px] font-medium text-[#d8b46e]">
                {cinescope.category}
              </p>
              <h3 className="font-display-editorial mt-2 text-[clamp(2rem,3vw,2.75rem)] font-semibold tracking-[-0.025em] text-ink">
                {cinescope.title}
              </h3>
              <p className="mt-4 text-[15.5px] leading-[1.68] text-ink-secondary">
                {cinescope.description}
              </p>

              {cinescope.languages && (
                <div className="mt-6">
                  <p className="mb-2.5 text-[12.5px] font-medium text-ink-muted">
                    Cinema catalog coverage
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[14px] text-ink">
                    {cinescope.languages.map((lang) => (
                      <span key={lang} className="inline-flex items-center gap-1.5">
                        <span
                          className="h-1 w-1 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <ul className="mt-6 space-y-2 text-[14px] leading-relaxed text-ink-secondary">
                {cinescope.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-[1px] w-2.5 shrink-0 bg-accent/80"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {cinescope.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-[#f2ede4]/[0.06] px-2.5 py-1 text-[12.5px] text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href={cinescope.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-void transition-transform duration-200 hover:scale-[1.02] hover:bg-accent-hover active:scale-[0.98]"
                >
                  <span>{cinescope.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* 2. Arcade Games — Reversed 5/7 split with verified 8-game roster */}
          <article
            data-project-band
            className="grid gap-10 border-t border-[#f2ede4]/10 pt-12 lg:grid-cols-12 lg:items-center lg:gap-12"
          >
            <div className="order-2 lg:order-1 lg:col-span-5">
              <p className="text-[13.5px] font-medium text-[#e08a96]">
                {arcade.category}
              </p>
              <h3 className="font-display-editorial mt-2 text-[clamp(2rem,3vw,2.75rem)] font-semibold tracking-[-0.025em] text-ink">
                {arcade.title}
              </h3>
              <p className="mt-4 text-[15.5px] leading-[1.68] text-ink-secondary">
                {arcade.description}
              </p>

              {arcade.games && (
                <div className="mt-6">
                  <p className="mb-3 text-[12.5px] font-medium text-ink-muted">
                    8 playable browser games
                  </p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 border-y border-[#f2ede4]/10 py-3.5 text-[13.5px]">
                    {arcade.games.map((game) => (
                      <div key={game.title} className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-ink">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: game.accent }}
                            aria-hidden="true"
                          />
                          <span>{game.title}</span>
                        </span>
                        <span className="font-mono text-[11px] text-ink-muted">
                          {game.mode === "Canvas 2D" ? "Canvas" : "Grid"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap gap-2">
                {arcade.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-[#f2ede4]/[0.06] px-2.5 py-1 text-[12.5px] text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href={arcade.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-void transition-transform duration-200 hover:scale-[1.02] hover:bg-[#faf6ef] active:scale-[0.98]"
                >
                  <span>{arcade.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: arcade.previewImage,
                    alt: arcade.previewAlt,
                    title: `${arcade.title} (Pixel Arcade)`,
                  })
                }
                aria-label="Enlarge Arcade Games screenshot preview"
                className="group relative block w-full overflow-hidden rounded-2xl border border-[#f2ede4]/12 bg-[#0a080f] text-left shadow-[0_30px_64px_-32px_rgba(0,0,0,0.85)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0a080f]">
                  <img
                    src={arcade.previewImage}
                    alt={arcade.previewAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#181715]/85 px-2.5 py-1 text-[11.5px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>Inspect</span>
                </span>
              </button>
            </div>
          </article>

          {/* 3. Toolbox — Full-width studio workbench band */}
          <article
            data-project-band
            className="border-t border-[#f2ede4]/10 pt-12"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-[13.5px] font-medium text-accent-teal">
                  {toolbox.category}
                </p>
                <h3 className="font-display-editorial mt-2 text-[clamp(2rem,3vw,2.75rem)] font-semibold tracking-[-0.025em] text-ink">
                  {toolbox.title}
                </h3>
                <p className="mt-3 max-w-[60ch] text-[15.5px] leading-[1.68] text-ink-secondary">
                  {toolbox.description}
                </p>
              </div>

              <div className="flex lg:col-span-5 lg:justify-end">
                <a
                  href={toolbox.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#f2ede4]/22 bg-[#f2ede4]/[0.04] px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent/65 hover:text-accent"
                >
                  <span>{toolbox.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: toolbox.previewImage,
                      alt: toolbox.previewAlt,
                      title: toolbox.title,
                    })
                  }
                  aria-label="Enlarge Toolbox screenshot preview"
                  className="group relative block w-full overflow-hidden rounded-2xl border border-[#f2ede4]/12 bg-white text-left shadow-[0_30px_64px_-34px_rgba(0,0,0,0.8)]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                    <img
                      src={toolbox.previewImage}
                      alt={toolbox.previewAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#181715]/85 px-2.5 py-1 text-[11.5px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    <span>Inspect</span>
                  </span>
                </button>
              </div>

              <div className="rounded-2xl border border-[#f2ede4]/10 bg-elevated p-5 md:p-6 lg:col-span-5">
                <div
                  role="tablist"
                  aria-label="Toolbox utility categories"
                  className="flex flex-wrap gap-2 border-b border-[#f2ede4]/[0.08] pb-4"
                >
                  {toolbox.toolCategories?.map((cat, idx) => {
                    const selected = idx === activeToolCategory;
                    return (
                      <button
                        key={cat.name}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveToolCategory(idx)}
                        className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                          selected
                            ? "bg-accent text-void"
                            : "border border-[#f2ede4]/14 text-ink-secondary hover:border-[#f2ede4]/30 hover:text-ink"
                        }`}
                      >
                        {cat.name}
                      </button>
                    );
                  })}
                </div>

                {activeTools && (
                  <ul role="tabpanel" className="mt-4 divide-y divide-[#f2ede4]/[0.08]">
                    {activeTools.tools.map((tool) => (
                      <li key={tool.name} className="py-3.5 first:pt-2 last:pb-1">
                        <p className="text-[15px] font-medium text-ink">{tool.name}</p>
                        <p className="mt-0.5 text-[13.5px] text-ink-secondary">{tool.note}</p>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#f2ede4]/[0.08] pt-4">
                  {toolbox.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#f2ede4]/[0.06] px-2.5 py-1 text-[12px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>

      {lightbox && (
        <ProjectLightbox
          src={lightbox.src}
          alt={lightbox.alt}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
}
