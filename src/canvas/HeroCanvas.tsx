"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { OpticalOrrery } from "@/canvas/OpticalOrrery";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { WebGLFallback } from "@/components/WebGLFallback";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

interface HeroCanvasProps {
  active: boolean;
}

export default function HeroCanvas({ active }: HeroCanvasProps) {
  const [supported, setSupported] = useState<boolean | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const reducedMotion = useReducedMotion();
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  useEffect(() => {
    setSupported(isWebGLAvailable());
    const updateSize = () => setIsMobile(window.innerWidth < 768);
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -(event.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    const onScroll = () => {
      const vh = window.innerHeight || 1;
      scrollRef.current = Math.max(0, Math.min(1, window.scrollY / (vh * 0.95)));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (supported === false || contextLost) {
    return <WebGLFallback />;
  }

  if (supported === null) {
    return <WebGLFallback subtle />;
  }

  return (
    <ErrorBoundary fallback={<WebGLFallback />}>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Canvas
          dpr={isMobile ? [1, 1.35] : [1, 1.75]}
          frameloop={active && !reducedMotion ? "always" : "demand"}
          camera={{ position: [-0.35, 0.25, 7.6], fov: 40, near: 0.1, far: 60 }}
          gl={{
            antialias: !isMobile,
            alpha: false,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            const handleRestored = () => {
              setContextLost(false);
            };
            canvas.addEventListener("webglcontextlost", handleLost, false);
            canvas.addEventListener("webglcontextrestored", handleRestored, false);
          }}
        >
          <OpticalOrrery
            compact={isMobile}
            reducedMotion={reducedMotion}
            pointerRef={pointerRef}
            scrollRef={scrollRef}
          />
        </Canvas>
      </div>
    </ErrorBoundary>
  );
}
