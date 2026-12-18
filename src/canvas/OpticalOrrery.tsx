"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface OpticalOrreryProps {
  compact: boolean;
  reducedMotion: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollRef: React.MutableRefObject<number>;
}

const LATTICE_NODES: [number, number, number][] = [
  [0, 0.92, 0],
  [0, -0.92, 0],
  [0.78, 0.34, 0.34],
  [-0.78, 0.34, -0.34],
  [0.34, 0.34, -0.78],
  [-0.34, 0.34, 0.78],
  [0.72, -0.36, -0.38],
  [-0.72, -0.36, 0.38],
  [0.36, -0.36, 0.74],
  [-0.36, -0.36, -0.74],
];

const LATTICE_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 6], [1, 7], [1, 8], [1, 9],
  [2, 4], [4, 3], [3, 5], [5, 2],
  [6, 9], [9, 7], [7, 8], [8, 6],
  [2, 8], [2, 6], [4, 6], [4, 9],
  [3, 9], [3, 7], [5, 7], [5, 8],
];

function createSoftDotTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.35, "rgba(255,255,255,0.68)");
  gradient.addColorStop(0.7, "rgba(255,255,255,0.16)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createStarfield(count: number): {
  positions: Float32Array;
  colors: Float32Array;
} {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color("#f2ede4"),
    new THREE.Color("#c9a461"),
    new THREE.Color("#84a99c"),
    new THREE.Color("#b5ada0"),
    new THREE.Color("#dfd2b8"),
  ];

  // Deterministic PRNG for clean hydration/reproducible composition
  let seed = 42197;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const r = 4.2 + rand() * 8.8;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.78;
    positions[i * 3 + 2] = r * Math.cos(phi) - 1.5;

    const c = palette[Math.floor(rand() * palette.length)] ?? palette[0];
    const brightness = 0.55 + rand() * 0.45;
    colors[i * 3] = c.r * brightness;
    colors[i * 3 + 1] = c.g * brightness;
    colors[i * 3 + 2] = c.b * brightness;
  }

  return { positions, colors };
}

export function OpticalOrrery({
  compact,
  reducedMotion,
  pointerRef,
  scrollRef,
}: OpticalOrreryProps) {
  const { camera, size } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const midRingRef = useRef<THREE.Group>(null);
  const arcRingRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const innerPulseRef = useRef<THREE.Mesh>(null);
  const sat1Ref = useRef<THREE.Mesh>(null);
  const sat2Ref = useRef<THREE.Mesh>(null);
  const sat3Ref = useRef<THREE.Mesh>(null);
  const ticksRef = useRef<THREE.InstancedMesh>(null);
  const starPointsRef = useRef<THREE.Points>(null);

  const isWide = size.width >= 960;

  // Geometries & materials memoized once for zero render-loop allocations
  const resources = useMemo(() => {
    const tickCount = compact ? 36 : 72;
    const starCount = compact ? 220 : 480;

    const outerTorusGeo = new THREE.TorusGeometry(2.65, 0.036, 20, compact ? 96 : 160);
    const outerHairlineGeo = new THREE.TorusGeometry(2.58, 0.008, 12, compact ? 96 : 160);
    const midTorusGeo = new THREE.TorusGeometry(2.08, 0.052, 24, compact ? 84 : 140);
    const arcGeoA = new THREE.TorusGeometry(1.62, 0.024, 16, 72, Math.PI * 0.72);
    const arcGeoB = new THREE.TorusGeometry(1.62, 0.024, 16, 72, Math.PI * 0.62);
    const floorRingGeo = new THREE.TorusGeometry(3.45, 0.006, 8, 128);
    const coreShellGeo = new THREE.IcosahedronGeometry(1.16, 0);
    const coreWireGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.18, 0));
    const innerPrismGeo = new THREE.OctahedronGeometry(0.28, 0);
    const nodeGeo = new THREE.SphereGeometry(0.052, 16, 16);
    const satGeo = new THREE.OctahedronGeometry(0.11, 0);
    const tickGeo = new THREE.BoxGeometry(0.018, 0.14, 0.028);

    // Lattice edges buffer
    const edgeVerts = new Float32Array(LATTICE_EDGES.length * 6);
    LATTICE_EDGES.forEach(([a, b], idx) => {
      const pa = LATTICE_NODES[a];
      const pb = LATTICE_NODES[b];
      edgeVerts[idx * 6] = pa[0];
      edgeVerts[idx * 6 + 1] = pa[1];
      edgeVerts[idx * 6 + 2] = pa[2];
      edgeVerts[idx * 6 + 3] = pb[0];
      edgeVerts[idx * 6 + 4] = pb[1];
      edgeVerts[idx * 6 + 5] = pb[2];
    });
    const latticeLineGeo = new THREE.BufferGeometry();
    latticeLineGeo.setAttribute("position", new THREE.BufferAttribute(edgeVerts, 3));

    // Starfield
    const { positions, colors } = createStarfield(starCount);
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const dotTexture = createSoftDotTexture();

    // Materials — Brushed champagne brass, smoked bronze-gunmetal, muted sage, smoked glass
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: "#7f7667",
      metalness: 0.88,
      roughness: 0.25,
    });
    const darkAnodizedMat = new THREE.MeshStandardMaterial({
      color: "#38342d",
      metalness: 0.84,
      roughness: 0.3,
    });
    const hairlineCyanMat = new THREE.MeshStandardMaterial({
      color: "#c9a461",
      emissive: "#a68243",
      emissiveIntensity: 0.55,
      roughness: 0.24,
      metalness: 0.72,
    });
    const arcMat = new THREE.MeshStandardMaterial({
      color: "#b4aa9a",
      metalness: 0.88,
      roughness: 0.22,
    });
    const glassCoreMat = new THREE.MeshPhysicalMaterial({
      color: "#d4c2a2",
      roughness: 0.08,
      metalness: 0.1,
      transparent: true,
      opacity: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.28,
      iridescenceIOR: 1.38,
      reflectivity: 1.0,
      envMapIntensity: 1.85,
      depthWrite: false,
    });
    const coreWireMat = new THREE.LineBasicMaterial({
      color: "#d8c7a9",
      transparent: true,
      opacity: 0.38,
    });
    const latticeLineMat = new THREE.LineBasicMaterial({
      color: "#c9a461",
      transparent: true,
      opacity: 0.52,
    });
    const nodeMat = new THREE.MeshStandardMaterial({
      color: "#9bbfb2",
      emissive: "#5f8275",
      emissiveIntensity: 0.65,
      roughness: 0.24,
      metalness: 0.45,
    });
    const innerPrismMat = new THREE.MeshStandardMaterial({
      color: "#d4b272",
      emissive: "#9f7b3e",
      emissiveIntensity: 0.52,
      roughness: 0.18,
      metalness: 0.78,
    });
    const satBlueMat = new THREE.MeshStandardMaterial({
      color: "#c9a461",
      emissive: "#8a6a33",
      emissiveIntensity: 0.35,
      metalness: 0.82,
      roughness: 0.22,
    });
    const satCyanMat = new THREE.MeshStandardMaterial({
      color: "#84a99c",
      emissive: "#4f7064",
      emissiveIntensity: 0.38,
      metalness: 0.68,
      roughness: 0.24,
    });
    const satVioletMat = new THREE.MeshStandardMaterial({
      color: "#dfd7ca",
      metalness: 0.78,
      roughness: 0.26,
    });
    const floorRingMat = new THREE.MeshBasicMaterial({
      color: "#c9a461",
      transparent: true,
      opacity: 0.14,
    });
    const starMat = new THREE.PointsMaterial({
      size: compact ? 0.068 : 0.074,
      vertexColors: true,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      map: dotTexture ?? undefined,
      alphaMap: dotTexture ?? undefined,
    });
    const tickMat = new THREE.MeshStandardMaterial({
      color: "#cbb898",
      metalness: 0.86,
      roughness: 0.26,
    });

    return {
      tickCount,
      outerTorusGeo,
      outerHairlineGeo,
      midTorusGeo,
      arcGeoA,
      arcGeoB,
      floorRingGeo,
      coreShellGeo,
      coreWireGeo,
      innerPrismGeo,
      nodeGeo,
      satGeo,
      tickGeo,
      latticeLineGeo,
      starGeo,
      dotTexture,
      titaniumMat,
      darkAnodizedMat,
      hairlineCyanMat,
      arcMat,
      glassCoreMat,
      coreWireMat,
      latticeLineMat,
      nodeMat,
      innerPrismMat,
      satBlueMat,
      satCyanMat,
      satVioletMat,
      floorRingMat,
      starMat,
      tickMat,
    };
  }, [compact]);

  // Populate precision radial index marks along outer gimbal
  useEffect(() => {
    const mesh = ticksRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < resources.tickCount; i++) {
      const angle = (i / resources.tickCount) * Math.PI * 2;
      const isMajor = i % (compact ? 6 : 9) === 0;
      const radius = 2.65;
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      dummy.rotation.set(0, 0, angle - Math.PI / 2);
      dummy.scale.set(isMajor ? 1.5 : 0.9, isMajor ? 1.35 : 0.72, isMajor ? 1.3 : 0.9);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [resources.tickCount, compact]);

  // Systematic GPU resource cleanup
  useEffect(() => {
    return () => {
      resources.outerTorusGeo.dispose();
      resources.outerHairlineGeo.dispose();
      resources.midTorusGeo.dispose();
      resources.arcGeoA.dispose();
      resources.arcGeoB.dispose();
      resources.floorRingGeo.dispose();
      resources.coreShellGeo.dispose();
      resources.coreWireGeo.dispose();
      resources.innerPrismGeo.dispose();
      resources.nodeGeo.dispose();
      resources.satGeo.dispose();
      resources.tickGeo.dispose();
      resources.latticeLineGeo.dispose();
      resources.starGeo.dispose();
      resources.dotTexture?.dispose();
      resources.titaniumMat.dispose();
      resources.darkAnodizedMat.dispose();
      resources.hairlineCyanMat.dispose();
      resources.arcMat.dispose();
      resources.glassCoreMat.dispose();
      resources.coreWireMat.dispose();
      resources.latticeLineMat.dispose();
      resources.nodeMat.dispose();
      resources.innerPrismMat.dispose();
      resources.satBlueMat.dispose();
      resources.satCyanMat.dispose();
      resources.satVioletMat.dispose();
      resources.floorRingMat.dispose();
      resources.starMat.dispose();
      resources.tickMat.dispose();
    };
  }, [resources]);

  const elapsedRef = useRef(0);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    if (!reducedMotion) {
      elapsedRef.current += dt;
    }
    const t = elapsedRef.current;

    const px = reducedMotion ? 0 : pointerRef.current.x;
    const py = reducedMotion ? 0 : pointerRef.current.y;
    const scrollProgress = reducedMotion ? 0 : scrollRef.current;

    // Smooth camera response to pointer & hero scroll progress
    const targetCamX = (isWide ? -0.3 : 0) + px * 0.65;
    const targetCamY = (isWide ? 0.22 : 0.15) + py * 0.4 + scrollProgress * 1.1;
    const targetCamZ = (isWide ? 7.65 : 9.8) + scrollProgress * 2.1;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 3.2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.2, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 3.0, dt);
    camera.lookAt(isWide ? 1.0 : 0, isWide ? 0.06 : 0.4, 0);

    // Subtle whole-assembly sway + placement clearing low-left typography
    if (rootRef.current) {
      const targetX = isWide ? 2.18 : 0;
      const targetY = isWide ? 0.14 - scrollProgress * 0.4 : 1.72;
      const targetScale = isWide ? 0.94 : 0.52;
      rootRef.current.position.x = THREE.MathUtils.damp(rootRef.current.position.x, targetX, 4, dt);
      rootRef.current.position.y = THREE.MathUtils.damp(rootRef.current.position.y, targetY, 4, dt);
      const s = THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 4, dt);
      rootRef.current.scale.setScalar(s);
      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        px * 0.18 + t * 0.05 + scrollProgress * 0.5,
        3.5,
        dt
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        -py * 0.12 + 0.1,
        3.5,
        dt
      );
    }

    // Precision gimbal harmonic articulation
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.08;
      outerRingRef.current.rotation.x = 0.68 + Math.sin(t * 0.22) * 0.09;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.y = -t * 0.16;
      midRingRef.current.rotation.z = 0.55 + Math.cos(t * 0.28) * 0.12;
    }
    if (arcRingRef.current) {
      arcRingRef.current.rotation.x = -0.35 + Math.sin(t * 0.31) * 0.14;
      arcRingRef.current.rotation.y = t * 0.27;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = -t * 0.22;
      coreRef.current.rotation.x = Math.sin(t * 0.18) * 0.22;
      coreRef.current.position.y = Math.sin(t * 0.72) * 0.08;
    }
    if (innerPulseRef.current) {
      const pulse = 1 + Math.sin(t * 1.45) * 0.09;
      innerPulseRef.current.scale.setScalar(pulse);
      innerPulseRef.current.rotation.y = t * 0.7;
      innerPulseRef.current.rotation.z = t * 0.45;
    }

    // Orbital satellites along tilted tracks
    if (sat1Ref.current) {
      const a1 = t * 0.42 + 0.8;
      sat1Ref.current.position.set(
        Math.cos(a1) * 2.65,
        Math.sin(a1) * 2.65,
        0
      );
      sat1Ref.current.rotation.y = t * 0.9;
    }
    if (sat2Ref.current) {
      const a2 = -t * 0.55 + 2.4;
      sat2Ref.current.position.set(
        Math.cos(a2) * 2.08,
        Math.sin(a2) * 0.25,
        Math.sin(a2) * 2.08
      );
      sat2Ref.current.rotation.x = t * 1.1;
    }
    if (sat3Ref.current) {
      const a3 = t * 0.36 + 4.1;
      sat3Ref.current.position.set(
        Math.cos(a3) * 1.62,
        Math.sin(a3) * 1.62 * 0.5,
        Math.sin(a3) * 1.62 * 0.86
      );
      sat3Ref.current.rotation.z = -t * 0.85;
    }

    if (starPointsRef.current) {
      starPointsRef.current.rotation.y = t * 0.012 + px * 0.04;
      starPointsRef.current.rotation.x = py * 0.025;
    }
  });

  return (
    <>
      <color attach="background" args={["#181715"]} />
      <fog attach="fog" args={["#181715", 9.5, 22]} />

      {/* Warm watchmaker studio softbox reflections (zero external HDR fetch) */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.4}
          color="#fff1d6"
          position={[5, 4, 6]}
          scale={[7, 7, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.0}
          color="#9bbfb2"
          position={[-6, 3, -3]}
          scale={8}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#d9bd88"
          position={[0, -5, -3]}
          scale={[10, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#f5efe4"
          position={[-3, 6, 2]}
          scale={[5, 2, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      {/* Warm architectural lighting rig */}
      <ambientLight intensity={0.42} color="#f5efe4" />
      <directionalLight position={[6, 5, 5]} intensity={2.4} color="#ffefd1" />
      <pointLight position={[-4.5, 2.5, -2]} intensity={10} distance={14} color="#84a99c" />
      <pointLight position={[3.5, -2.8, 3]} intensity={11} distance={14} color="#c9a461" />

      {/* Sparse ambient starlight field */}
      <points ref={starPointsRef} geometry={resources.starGeo} material={resources.starMat} />

      {/* Main kinetic Optical Orrery */}
      <group ref={rootRef} position={[isWide ? 2.05 : 0, isWide ? 0.12 : 0.95, 0]}>
        {/* Wide spatial reference horizon ring */}
        <mesh
          geometry={resources.floorRingGeo}
          material={resources.floorRingMat}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, -2.25, 0]}
        />

        {/* Outer calibrated titanium gimbal ring with instanced radial ticks */}
        <group ref={outerRingRef} rotation={[0.68, 0.2, 0]}>
          <mesh geometry={resources.outerTorusGeo} material={resources.titaniumMat} />
          <mesh geometry={resources.outerHairlineGeo} material={resources.hairlineCyanMat} />
          <instancedMesh
            ref={ticksRef}
            args={[resources.tickGeo, resources.tickMat, resources.tickCount]}
          />
          <mesh ref={sat1Ref} geometry={resources.satGeo} material={resources.satCyanMat} />
        </group>

        {/* Middle anodized orbital ring */}
        <group ref={midRingRef} rotation={[0.3, 0.2, 0.55]}>
          <mesh geometry={resources.midTorusGeo} material={resources.darkAnodizedMat} />
          <mesh ref={sat2Ref} geometry={resources.satGeo} material={resources.satBlueMat} />
        </group>

        {/* Inner counter-rotating split arc rails */}
        <group ref={arcRingRef}>
          <mesh geometry={resources.arcGeoA} material={resources.arcMat} rotation={[0.4, 0, 0.2]} />
          <mesh
            geometry={resources.arcGeoB}
            material={resources.arcMat}
            rotation={[0.4, Math.PI, -0.5]}
          />
          <mesh ref={sat3Ref} geometry={resources.satGeo} material={resources.satVioletMat} />
        </group>

        {/* Central refractive optical prism + interconnected systems lattice */}
        <group ref={coreRef}>
          <mesh geometry={resources.coreShellGeo} material={resources.glassCoreMat} />
          <lineSegments geometry={resources.coreWireGeo} material={resources.coreWireMat} />
          <lineSegments geometry={resources.latticeLineGeo} material={resources.latticeLineMat} />
          {LATTICE_NODES.map((pos, idx) => (
            <mesh
              key={idx}
              position={pos}
              geometry={resources.nodeGeo}
              material={resources.nodeMat}
            />
          ))}
          <mesh
            ref={innerPulseRef}
            geometry={resources.innerPrismGeo}
            material={resources.innerPrismMat}
          />
        </group>
      </group>
    </>
  );
}
