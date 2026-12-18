"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsap } from "@/animations/gsap";
import { RAG_EDGES, RAG_NODES } from "@/data/aiJourney";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const EXPLORATION_AREAS = [
  "Large Language Model applications",
  "Retrieval-Augmented Generation",
  "Vector databases and embeddings",
  "Hybrid retrieval using BM25",
  "Reciprocal Rank Fusion",
  "RAG evaluation using RAGAS",
  "FastAPI services",
  "Pydantic structured extraction",
  "LangSmith tracing",
  "Response caching",
  "Input and output guardrails",
  "AI application cost analysis",
];

const GROUP_COLORS: Record<string, string> = {
  input: "#f2ede4",
  safety: "#84a99c",
  retrieval: "#c9a461",
  fusion: "#d8b87b",
  synthesis: "#d6cfc2",
  evaluation: "#84a99c",
};

export function AILabSection() {
  const [selectedId, setSelectedId] = useState("rrf");
  const [traceActive, setTraceActive] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const selectedNode = RAG_NODES.find((node) => node.id === selectedId) ?? RAG_NODES[0];

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      gsap.from("[data-ai-reveal]", {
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

  const getNode = (id: string) => RAG_NODES.find((n) => n.id === id);

  return (
    <section
      id="ai-lab"
      ref={sectionRef}
      aria-labelledby="ai-lab-heading"
      className="relative overflow-hidden border-t border-[#f2ede4]/[0.08] bg-deep py-24 md:py-32"
    >
      <div className="blueprint-field pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div
          data-ai-reveal
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <h2
              id="ai-lab-heading"
              className="font-display-editorial text-[clamp(2.1rem,3.9vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.028em] text-ink"
            >
              Exploring the Intelligence Layer
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-secondary">
              Beyond TalentFit AI, I run focused engineering experiments around retrieval
              quality, structured generation, safety guardrails, tracing, and cost
              trade-offs. These represent active implementations and prototypes rather than
              claims that every component is used in production.
            </p>
          </div>

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setTraceActive((prev) => !prev)}
              className={`self-start rounded-full border px-4 py-2 text-[13px] font-medium transition-colors md:self-auto ${
                traceActive
                  ? "border-accent-teal/50 bg-accent-teal/12 text-[#b5d4c8]"
                  : "border-[#f2ede4]/16 bg-elevated text-ink-secondary hover:border-[#f2ede4]/32 hover:text-ink"
              }`}
            >
              {traceActive ? "Pause signal trace" : "Trace query path"}
            </button>
          )}
        </div>

        <div
          data-ai-reveal
          className="mt-12 grid gap-8 rounded-2xl border border-[#f2ede4]/10 bg-[#1a1816]/92 p-5 md:p-8 lg:grid-cols-12 lg:items-center"
        >
          {/* Desktop / Tablet SVG Flow Graph */}
          <div className="hidden md:block lg:col-span-8">
            <div className="relative aspect-[16/9] w-full min-h-[280px]">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="xMidYMid meet"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label="Interactive Hybrid RAG architecture diagram"
              >
                {RAG_EDGES.map((edge) => {
                  const from = getNode(edge.from);
                  const to = getNode(edge.to);
                  if (!from || !to) return null;
                  const midX = (from.x + to.x) / 2;
                  const d =
                    edge.from === "synthesis" && edge.to === "eval"
                      ? `M ${from.x} ${from.y} L ${to.x} ${to.y}`
                      : `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`;
                  const isHighlighted =
                    selectedId === edge.from || selectedId === edge.to;

                  return (
                    <g key={`${edge.from}-${edge.to}`}>
                      <path
                        d={d}
                        fill="none"
                        stroke={
                          isHighlighted
                            ? "rgba(201, 164, 97, 0.55)"
                            : "rgba(181, 173, 160, 0.24)"
                        }
                        strokeWidth={isHighlighted ? 0.58 : 0.36}
                      />
                      {traceActive && !reducedMotion && (
                        <path
                          d={d}
                          fill="none"
                          stroke={isHighlighted ? "#c9a461" : "#84a99c"}
                          strokeWidth={isHighlighted ? 0.62 : 0.4}
                          strokeLinecap="round"
                          className="animate-rag-flow"
                          opacity={isHighlighted ? 0.92 : 0.58}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              {RAG_NODES.map((node) => {
                const isActive = node.id === selectedNode.id;
                const dotColor = GROUP_COLORS[node.group] ?? "#c9a461";
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                    }}
                    aria-pressed={isActive}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border px-2.5 py-2 text-center text-[11.5px] font-medium leading-tight transition-all duration-200 xl:px-3 xl:text-[12.5px] ${
                      isActive
                        ? "z-20 scale-105 border-accent bg-[#2d2922] text-ink shadow-[0_10px_24px_-8px_rgba(0,0,0,0.65)]"
                        : "z-10 border-[#f2ede4]/14 bg-[#23201c]/95 text-ink-secondary hover:border-[#f2ede4]/35 hover:text-ink"
                    }`}
                  >
                    <span className="flex items-center gap-1.5 whitespace-nowrap">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: dotColor }}
                        aria-hidden="true"
                      />
                      <span>{node.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[12px] text-ink-muted">
              Select any node to inspect the experiment notes behind each layer.
            </p>
          </div>

          {/* Mobile vertical Hybrid RAG step flow */}
          <div className="md:hidden">
            <div className="flex flex-col items-center gap-2">
              {["query", "guardrails"].map((id) => {
                const node = getNode(id);
                if (!node) return null;
                const isActive = node.id === selectedNode.id;
                return (
                  <div key={id} className="flex w-full flex-col items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      aria-pressed={isActive}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-[14px] font-medium transition-colors ${
                        isActive
                          ? "border-accent bg-[#2d2922] text-ink"
                          : "border-[#f2ede4]/12 bg-elevated text-ink-secondary"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: GROUP_COLORS[node.group] }}
                        />
                        {node.label}
                      </span>
                      <span className="text-[11.5px] text-ink-muted capitalize">
                        {node.group}
                      </span>
                    </button>
                    <span className="h-3 w-[1px] bg-accent/45" aria-hidden="true" />
                  </div>
                );
              })}

              <div className="grid w-full grid-cols-2 gap-2">
                {["bm25", "vector"].map((id) => {
                  const node = getNode(id);
                  if (!node) return null;
                  const isActive = node.id === selectedNode.id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      aria-pressed={isActive}
                      className={`flex flex-col items-start rounded-xl border px-3 py-3 text-left text-[13px] font-medium transition-colors ${
                        isActive
                          ? "border-accent bg-[#2d2922] text-ink"
                          : "border-[#f2ede4]/12 bg-elevated text-ink-secondary"
                      }`}
                    >
                      <span
                        className="mb-1.5 h-2 w-2 rounded-full"
                        style={{ backgroundColor: GROUP_COLORS[node.group] }}
                      />
                      <span>{node.label}</span>
                    </button>
                  );
                })}
              </div>

              {["rrf", "synthesis", "eval"].map((id, idx) => {
                const node = getNode(id);
                if (!node) return null;
                const isActive = node.id === selectedNode.id;
                return (
                  <div key={id} className="flex w-full flex-col items-center gap-2">
                    <span className="h-3 w-[1px] bg-accent-teal/45" aria-hidden="true" />
                    <button
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      aria-pressed={isActive}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-[14px] font-medium transition-colors ${
                        isActive
                          ? "border-accent bg-[#2d2922] text-ink"
                          : "border-[#f2ede4]/12 bg-elevated text-ink-secondary"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: GROUP_COLORS[node.group] }}
                        />
                        {node.label}
                      </span>
                      <span className="text-[11.5px] text-ink-muted capitalize">
                        {idx === 2 ? "Eval" : node.group}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-[12px] text-ink-muted">
              Tap any layer above to read its engineering notes below.
            </p>
          </div>

          <div className="border-t border-[#f2ede4]/10 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            <div className="flex items-center gap-2 text-[12.5px] font-medium text-accent-teal">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: GROUP_COLORS[selectedNode.group] }}
                aria-hidden="true"
              />
              <span className="capitalize">{selectedNode.group} layer</span>
            </div>
            <h3 className="font-display-editorial mt-2 text-[24px] font-semibold tracking-[-0.02em] text-ink">
              {selectedNode.label}
            </h3>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-secondary">
              {selectedNode.description}
            </p>
            <ul className="mt-4 space-y-2 text-[13.5px] leading-relaxed text-ink-secondary">
              {selectedNode.details.map((detail) => (
                <li key={detail} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-[1px] w-2.5 shrink-0 bg-accent-teal"
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {selectedNode.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-[#f2ede4]/12 bg-[#f2ede4]/[0.04] px-2.5 py-1 text-[12px] text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div data-ai-reveal className="mt-10 border-t border-[#f2ede4]/10 pt-8">
          <p className="mb-4 text-[13.5px] font-medium text-ink-muted">
            Areas explored through prototypes and standalone projects
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-[14.5px] text-ink-secondary">
            {EXPLORATION_AREAS.map((area) => (
              <span key={area} className="inline-flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-accent-teal" aria-hidden="true" />
                <span>{area}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
