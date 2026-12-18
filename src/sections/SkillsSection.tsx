"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SKILL_GROUPS } from "@/data/skills";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { SkillGroupId } from "@/types/portfolio";

interface NodePoint {
  name: string;
  context: string;
  groupId: SkillGroupId;
  color: string;
  x: number;
  y: number;
  r: number;
}

const GROUP_CENTERS: Record<
  SkillGroupId,
  { cx: number; cy: number; rx: number; ry: number; label: string }
> = {
  primary: { cx: 0.26, cy: 0.29, rx: 0.125, ry: 0.145, label: "Primary Expertise" },
  backend: { cx: 0.74, cy: 0.28, rx: 0.125, ry: 0.14, label: "Backend & Apps" },
  additional: { cx: 0.26, cy: 0.76, rx: 0.145, ry: 0.155, label: "Additional Tech" },
  ai: { cx: 0.74, cy: 0.75, rx: 0.145, ry: 0.16, label: "AI Engineering" },
};

export function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState<SkillGroupId | "all">("all");
  const [hoveredNode, setHoveredNode] = useState<NodePoint | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  const nodes = useMemo<NodePoint[]>(() => {
    const result: NodePoint[] = [];
    for (const group of SKILL_GROUPS) {
      const center = GROUP_CENTERS[group.id];
      const count = group.items.length;
      group.items.forEach((item, idx) => {
        const angle = (idx / count) * Math.PI * 2 - Math.PI / 2;
        const ringFactor =
          group.id === "primary"
            ? 0.78
            : count > 7
              ? idx % 2 === 0
                ? 1.0
                : 0.56
              : 0.85;
        result.push({
          name: item.name,
          context: item.context,
          groupId: group.id,
          color: group.color,
          x: center.cx + Math.cos(angle) * center.rx * ringFactor,
          y: center.cy + Math.sin(angle) * center.ry * ringFactor,
          r: group.id === "primary" ? 8.5 : 5,
        });
      });
    }
    return result;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const start = performance.now();

    const draw = (now: number) => {
      const t = reducedMotion ? 0 : (now - start) * 0.001;
      ctx.clearRect(0, 0, width, height);

      for (const group of SKILL_GROUPS) {
        const c = GROUP_CENTERS[group.id];
        const dimmed = activeGroup !== "all" && activeGroup !== group.id;
        ctx.beginPath();
        ctx.ellipse(
          c.cx * width,
          c.cy * height,
          c.rx * width * 0.92,
          c.ry * height * 0.92,
          0,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle = dimmed ? "rgba(181,173,160,0.06)" : `${group.color}30`;
        ctx.lineWidth = group.id === "primary" ? 1.25 : 0.95;
        ctx.stroke();

        ctx.font = "600 11.5px var(--font-public-sans), system-ui, sans-serif";
        ctx.fillStyle = dimmed ? "rgba(181,173,160,0.2)" : `${group.color}cc`;
        ctx.textAlign = "center";
        ctx.fillText(c.label, c.cx * width, c.cy * height + 4);
      }

      const positions = nodes.map((n, i) => ({
        node: n,
        px: n.x * width + Math.sin(t * 0.8 + i * 1.1) * (reducedMotion ? 0 : 2.8),
        py: n.y * height + Math.cos(t * 0.65 + i * 0.9) * (reducedMotion ? 0 : 2.8),
      }));

      for (let i = 0; i < positions.length; i++) {
        for (let j = i + 1; j < positions.length; j++) {
          const a = positions[i];
          const b = positions[j];
          if (a.node.groupId !== b.node.groupId) continue;
          const dist = Math.hypot(a.px - b.px, a.py - b.py);
          if (dist > Math.min(width, height) * 0.34) continue;
          const dimmed = activeGroup !== "all" && activeGroup !== a.node.groupId;
          ctx.beginPath();
          ctx.moveTo(a.px, a.py);
          ctx.lineTo(b.px, b.py);
          ctx.strokeStyle = dimmed ? "rgba(181,173,160,0.05)" : `${a.node.color}2b`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      for (const { node, px, py } of positions) {
        const dimmed = activeGroup !== "all" && activeGroup !== node.groupId;
        const isHovered = hoveredNode?.name === node.name;

        if (isHovered) {
          ctx.beginPath();
          ctx.arc(px, py, node.r + 7, 0, Math.PI * 2);
          ctx.fillStyle = `${node.color}26`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(px, py, isHovered ? node.r + 2 : node.r, 0, Math.PI * 2);
        ctx.fillStyle = dimmed ? "rgba(150,141,128,0.22)" : node.color;
        ctx.fill();

        if (!dimmed || isHovered) {
          ctx.font =
            node.groupId === "primary"
              ? "600 12.5px var(--font-public-sans), system-ui, sans-serif"
              : "500 11px var(--font-public-sans), system-ui, sans-serif";
          ctx.fillStyle = isHovered
            ? "#faf6ef"
            : dimmed
              ? "rgba(242,237,228,0.2)"
              : "rgba(242,237,228,0.9)";
          ctx.textAlign = "center";
          ctx.fillText(node.name, px, py + node.r + 14);
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const handleMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = event.clientX - rect.left;
      const my = event.clientY - rect.top;
      let found: NodePoint | null = null;
      let minDist = 26;
      for (const node of nodes) {
        const dist = Math.hypot(node.x * width - mx, node.y * height - my);
        if (dist < minDist) {
          minDist = dist;
          found = node;
        }
      }
      setHoveredNode(found);
      canvas.style.cursor = found ? "pointer" : "default";
    };

    const handleLeave = () => setHoveredNode(null);

    canvas.addEventListener("mousemove", handleMove);
    canvas.addEventListener("mouseleave", handleLeave);

    if (reducedMotion) {
      draw(start);
    } else {
      rafId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("mousemove", handleMove);
      canvas.removeEventListener("mouseleave", handleLeave);
    };
  }, [nodes, activeGroup, hoveredNode, reducedMotion]);

  const primaryGroup = SKILL_GROUPS[0];
  const secondaryGroups = SKILL_GROUPS.slice(1);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-[#f2ede4]/[0.08] bg-void py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              id="skills-heading"
              className="font-display-editorial text-[clamp(2.1rem,3.9vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.028em] text-ink"
            >
              Technical Constellation
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-secondary">
              Grouped by engineering role rather than arbitrary percentage bars. Hover or
              filter to explore how each technology fits into my professional work and
              independent builds.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skill groups">
            <button
              type="button"
              onClick={() => setActiveGroup("all")}
              aria-pressed={activeGroup === "all"}
              className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                activeGroup === "all"
                  ? "bg-ink text-void"
                  : "border border-[#f2ede4]/14 text-ink-secondary hover:border-[#f2ede4]/30 hover:text-ink"
              }`}
            >
              All
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroup(group.id)}
                aria-pressed={activeGroup === group.id}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  activeGroup === group.id
                    ? "border border-[#f2ede4]/30 bg-[#f2ede4]/[0.1] text-ink"
                    : "border border-[#f2ede4]/12 text-ink-secondary hover:border-[#f2ede4]/28 hover:text-ink"
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: group.color }}
                  aria-hidden="true"
                />
                <span>{group.title.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-10 hidden overflow-hidden rounded-2xl border border-[#f2ede4]/10 bg-[#1c1a17] lg:block">
          <canvas
            ref={canvasRef}
            className="h-[520px] w-full"
            aria-label="Interactive technology constellation map"
          />
          <div className="flex min-h-12 items-center justify-between border-t border-[#f2ede4]/[0.08] px-6 py-3 text-[13.5px]">
            {hoveredNode ? (
              <div className="flex items-center gap-3">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: hoveredNode.color }}
                />
                <span className="font-medium text-ink">{hoveredNode.name}</span>
                <span className="text-ink-secondary">{hoveredNode.context}</span>
              </div>
            ) : (
              <span className="text-ink-muted">
                Hover a node in the constellation to inspect where it is used.
              </span>
            )}
          </div>
        </div>

        <div
          className={`mt-12 rounded-2xl border p-6 transition-opacity md:p-8 ${
            activeGroup === "all" || activeGroup === "primary"
              ? "border-accent/32 bg-accent/[0.06] opacity-100"
              : "border-[#f2ede4]/[0.08] bg-[#f2ede4]/[0.02] opacity-55"
          }`}
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display-editorial text-[24px] font-semibold tracking-[-0.02em] text-ink">
              {primaryGroup.title}
            </h3>
            <p className="text-[14px] text-ink-secondary">{primaryGroup.subtitle}</p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {primaryGroup.items.map((item) => (
              <div key={item.name} className="border-l-2 border-accent pl-4 py-1">
                <p className="font-display-editorial text-[22px] font-semibold tracking-[-0.02em] text-ink">
                  {item.name}
                </p>
                <p className="mt-1 text-[13.5px] leading-snug text-ink-secondary">
                  {item.context}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {secondaryGroups.map((group) => {
            const dimmed = activeGroup !== "all" && activeGroup !== group.id;
            return (
              <div
                key={group.id}
                className={`border-t border-[#f2ede4]/12 pt-5 transition-opacity ${
                  dimmed ? "opacity-45" : "opacity-100"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: group.color }}
                    aria-hidden="true"
                  />
                  <h3 className="font-display-editorial text-[19px] font-semibold text-ink">
                    {group.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-[13.5px] text-ink-muted">{group.subtitle}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      title={item.context}
                      className="rounded-md border border-[#f2ede4]/10 bg-elevated/70 px-2.5 py-1 text-[13px] text-ink"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
