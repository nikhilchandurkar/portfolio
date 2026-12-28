"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { TIME_BANDS, type TimeBand } from "@/lib/atmosphere";
import { useAtmosphere } from "./AtmosphereProvider";
import { WeatherLayer } from "./WeatherLayer";

export type SculptureMode = "auto" | "live" | "svg" | "still";

/**
 * Translucent asymmetrical loop sculpture with open centre, narrow bright edge,
 * three rim lights, internal data particles, and soft contact shadow.
 * Paints crisp inline SVG first, swaps to WebGL only after a valid frame,
 * and restores SVG cleanly on context loss or reduced motion.
 */
export function HeroSculpture({
  mode = "auto",
  showWeather = false,
  compact = false,
  onWebGLStatus
}: {
  mode?: SculptureMode;
  showWeather?: boolean;
  compact?: boolean;
  onWebGLStatus?: (available: boolean) => void;
}) {
  const { atmosphere } = useAtmosphere();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [dragging, setDragging] = useState(false);

  const pointerRef = useRef({ x: 0, y: 0, dragX: 0, dragY: 0, down: false, lastX: 0, lastY: 0, squish: 0 });
  const bandRef = useRef<TimeBand>(atmosphere.timeBand);

  useEffect(() => {
    bandRef.current = atmosphere.timeBand;
  }, [atmosphere.timeBand]);

  const effectiveStill =
    mode === "still" ||
    (mode === "auto" && (atmosphere.prefersReducedMotion || atmosphere.qualityPreference === "low"));
  const wantsLive =
    mode === "live" ||
    (mode === "auto" && !atmosphere.prefersReducedMotion && atmosphere.qualityPreference !== "low");

  useEffect(() => {
    if (!wantsLive || effectiveStill) {
      return;
    }

    const host = hostRef.current;
    const mount = canvasWrapRef.current;
    if (!host || !mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      queueMicrotask(() => {
        setWebglUnavailable(true);
        onWebGLStatus?.(false);
      });
      return;
    }

    const onContextLost = (ev: Event) => {
      ev.preventDefault();
      setWebglReady(false);
      setWebglUnavailable(true);
      onWebGLStatus?.(false);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    const w = mount.clientWidth || 360;
    const h = mount.clientHeight || 340;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 50);
    camera.position.set(0, 0, 5.4);

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    const key = new THREE.DirectionalLight(0xffffff, 1.8);
    key.position.set(4, 5, 5);
    const rim = new THREE.DirectionalLight(0x69d9ff, 1.4);
    rim.position.set(-4, -3, 3);
    scene.add(ambient, key, rim);

    const group = new THREE.Group();
    scene.add(group);

    // Asymmetrical open-center loop geometry
    const torusGeo = new THREE.TorusKnotGeometry(1.05, 0.24, 110, 22, 1, 2);
    const cfg = TIME_BANDS[bandRef.current];
    const loopMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(cfg.swatch),
      transparent: true,
      opacity: 0.72,
      roughness: 0.14,
      metalness: 0.12,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      wireframe: bandRef.current === "industrial"
    });
    const loopMesh = new THREE.Mesh(torusGeo, loopMat);
    group.add(loopMesh);

    // Narrow bright rim edge
    const rimGeo = new THREE.TorusGeometry(1.36, 0.018, 12, 90);
    const rimMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(cfg.swatch),
      transparent: true,
      opacity: 0.65
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.rotation.x = 0.45;
    group.add(rimMesh);

    // Three rim lights (bottom light aligns vertically with the tree line)
    const lightDotGeo = new THREE.SphereGeometry(0.065, 16, 16);
    const lightDotMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const lightPositions: [number, number, number][] = [
      [-1.08, 0.78, 0.42],
      [1.12, 0.44, 0.35],
      [0, -1.36, 0.2]
    ];
    for (const [lx, ly, lz] of lightPositions) {
      const dot = new THREE.Mesh(lightDotGeo, lightDotMat);
      dot.position.set(lx, ly, lz);
      group.add(dot);
    }

    // Internal data particles orbiting gently inside the loop
    const pCount = 24;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i += 1) {
      const a = (i / pCount) * Math.PI * 2;
      pPos[i * 3] = Math.cos(a) * 1.05;
      pPos[i * 3 + 1] = Math.sin(a * 2) * 0.42;
      pPos[i * 3 + 2] = Math.sin(a) * 0.65;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({ color: new THREE.Color(cfg.swatch), size: 0.055, transparent: true, opacity: 0.85 });
    const points = new THREE.Points(pGeo, pMat);
    group.add(points);

    let isVisible = true;
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.05 }
          )
        : null;
    observer?.observe(host);

    const resizeObs =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            const nw = mount.clientWidth || 360;
            const nh = mount.clientHeight || 340;
            camera.aspect = nw / nh;
            camera.updateProjectionMatrix();
            renderer.setSize(nw, nh);
          })
        : null;
    resizeObs?.observe(mount);

    let rafId = 0;
    let firstFrameDrawn = false;
    const startMs = performance.now();

    const renderLoop = () => {
      rafId = window.requestAnimationFrame(renderLoop);
      if (!isVisible || document.hidden) return;

      const t = (performance.now() - startMs) * 0.001;
      const activeCfg = TIME_BANDS[bandRef.current];
      const accentColor = new THREE.Color(activeCfg.swatch);
      loopMat.color.lerp(accentColor, 0.12);
      loopMat.wireframe = bandRef.current === "industrial";
      rimMat.color.lerp(accentColor, 0.12);
      pMat.color.lerp(accentColor, 0.12);
      rim.color.lerp(accentColor, 0.12);

      pointerRef.current.squish *= 0.9;
      const breathe = 1 + Math.sin(t * 1.4) * 0.025 + pointerRef.current.squish;
      group.scale.setScalar(breathe);

      group.rotation.y += ((pointerRef.current.dragX + pointerRef.current.x * 0.35 + t * 0.16) - group.rotation.y) * 0.08;
      group.rotation.x += ((pointerRef.current.dragY - pointerRef.current.y * 0.25) - group.rotation.x) * 0.08;

      const attr = pGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pCount; i += 1) {
        const a = (i / pCount) * Math.PI * 2 + t * 0.55;
        attr.setXYZ(i, Math.cos(a) * 1.05, Math.sin(a * 2) * 0.4, Math.sin(a) * 0.55);
      }
      attr.needsUpdate = true;

      renderer.render(scene, camera);
      if (!firstFrameDrawn) {
        firstFrameDrawn = true;
        setWebglReady(true);
        onWebGLStatus?.(true);
      }
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      resizeObs?.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      torusGeo.dispose();
      loopMat.dispose();
      rimGeo.dispose();
      rimMat.dispose();
      lightDotGeo.dispose();
      lightDotMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      setWebglReady(false);
    };
  }, [wantsLive, effectiveStill, onWebGLStatus]);

  const activeCfg = TIME_BANDS[atmosphere.timeBand];
  const canDrag = wantsLive && !effectiveStill && webglReady && !webglUnavailable;

  return (
    <div
      ref={hostRef}
      style={{
        position: "relative",
        width: "100%",
        height: compact ? "240px" : "clamp(280px, 38vw, 410px)",
        borderRadius: "20px",
        overflow: "hidden",
        display: "grid",
        placeItems: "center",
        userSelect: "none",
        cursor: canDrag ? (dragging ? "grabbing" : "grab") : "default"
      }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
        pointerRef.current.y = ((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1;
        if (pointerRef.current.down) {
          pointerRef.current.dragX += (e.clientX - pointerRef.current.lastX) * 0.01;
          pointerRef.current.dragY += (e.clientY - pointerRef.current.lastY) * 0.01;
          pointerRef.current.lastX = e.clientX;
          pointerRef.current.lastY = e.clientY;
        }
      }}
      onPointerDown={(e) => {
        if (!canDrag) return;
        pointerRef.current.down = true;
        pointerRef.current.lastX = e.clientX;
        pointerRef.current.lastY = e.clientY;
        pointerRef.current.squish = 0.09;
        setDragging(true);
      }}
      onPointerUp={() => {
        pointerRef.current.down = false;
        setDragging(false);
      }}
      onPointerLeave={() => {
        pointerRef.current.down = false;
        setDragging(false);
      }}
      aria-label="Translucent liquid-glass loop sculpture"
    >
      {showWeather && <WeatherLayer paused={effectiveStill} />}

      {/* Soft contact shadow beneath loop */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: compact ? "16px" : "24px",
          width: compact ? "130px" : "180px",
          height: "20px",
          borderRadius: "9999px",
          background: "radial-gradient(closest-side, var(--accent-soft), transparent)",
          filter: "blur(8px)",
          pointerEvents: "none"
        }}
      />

      {/* Crisp SVG Loop painted first (shown immediately, and fallback on SVG/Still/context loss) */}
      <svg
        viewBox="0 0 320 320"
        width={compact ? "210" : "285"}
        height={compact ? "210" : "285"}
        aria-hidden="true"
        style={{
          position: "relative",
          zIndex: 1,
          opacity: wantsLive && webglReady && !webglUnavailable ? 0 : 1,
          transition: "opacity 220ms ease",
          animation: !effectiveStill ? "loop-breathe 6s ease-in-out infinite" : "none"
        }}
      >
        <defs>
          <linearGradient id="loopStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={activeCfg.swatch} stopOpacity="0.95" />
            <stop offset="55%" stopColor={activeCfg.textHex} stopOpacity="0.4" />
            <stop offset="100%" stopColor={activeCfg.swatch} stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {/* Outer rim */}
        <ellipse
          cx="160"
          cy="152"
          rx="108"
          ry="92"
          fill="none"
          stroke={activeCfg.swatch}
          strokeOpacity="0.24"
          strokeWidth="1.5"
        />
        {/* Asymmetrical open-center loop */}
        <path
          d="M 160 56 C 228 56, 266 106, 250 162 C 236 212, 198 248, 160 248 C 102 248, 62 198, 74 142 C 84 94, 122 56, 160 56 Z"
          fill="none"
          stroke="url(#loopStrokeGrad)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M 160 66 C 216 66, 248 112, 236 158 C 224 202, 192 234, 160 234 C 110 234, 78 190, 88 144 C 96 102, 128 66, 160 66 Z"
          fill="none"
          stroke={activeCfg.textHex}
          strokeOpacity="0.32"
          strokeWidth="2"
        />
        {/* Three rim lights (bottom node aligns with project tree line) */}
        <circle cx="84" cy="98" r="4.5" fill={activeCfg.swatch} />
        <circle cx="242" cy="122" r="4.5" fill={activeCfg.swatch} />
        <circle cx="160" cy="248" r="5.5" fill={activeCfg.swatch} />
      </svg>

      {/* WebGL Canvas overlay */}
      <div
        ref={canvasWrapRef}
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          pointerEvents: "none"
        }}
      />

      {/* Drag instruction hidden when WebGL is unavailable or reduced motion */}
      {canDrag && !compact && (
        <div
          className="font-mono"
          style={{
            position: "absolute",
            bottom: "6px",
            fontSize: "0.68rem",
            color: "var(--text-secondary)",
            zIndex: 3,
            pointerEvents: "none"
          }}
        >
          Drag to rotate · Click to flex
        </div>
      )}
    </div>
  );
}
