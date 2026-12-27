"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import type { TimeBand } from "@/lib/atmosphere";
import { useAtmosphere } from "./AtmosphereProvider";

export type GelMood = "squish" | "excited" | "curious";

interface ThemePalette3D {
  core: number;
  attenuation: number;
  rimLight: number;
  auraColor: number;
  plasmaA: string;
  plasmaB: string;
  eyeColor: number;
}

function getThemePalette3D(band: TimeBand): ThemePalette3D {
  switch (band) {
    case "morning":
      return {
        core: 0x5eead4,
        attenuation: 0x14b8a6,
        rimLight: 0x99f6e4,
        auraColor: 0x2dd4bf,
        plasmaA: "#14b8a6",
        plasmaB: "#fde047",
        eyeColor: 0x091614
      };
    case "evening":
      return {
        core: 0xfdba74,
        attenuation: 0xfb7185,
        rimLight: 0xfed7aa,
        auraColor: 0xfb923c,
        plasmaA: "#f97316",
        plasmaB: "#e879f9",
        eyeColor: 0x1a0c08
      };
    case "amber":
      return {
        core: 0xfde047,
        attenuation: 0xf59e0b,
        rimLight: 0xfef08a,
        auraColor: 0xeab308,
        plasmaA: "#eab308",
        plasmaB: "#f97316",
        eyeColor: 0x1c1406
      };
    case "emerald":
      return {
        core: 0x6ee7b7,
        attenuation: 0x10b981,
        rimLight: 0xa7f3d0,
        auraColor: 0x059669,
        plasmaA: "#059669",
        plasmaB: "#fde047",
        eyeColor: 0x072219
      };
    case "matcha":
      return {
        core: 0xbef264,
        attenuation: 0x65a30d,
        rimLight: 0xd9f99d,
        auraColor: 0x84cc16,
        plasmaA: "#65a30d",
        plasmaB: "#facc15",
        eyeColor: 0x172108
      };
    case "coral":
      return {
        core: 0xfda4af,
        attenuation: 0xf43f5e,
        rimLight: 0xfecdd3,
        auraColor: 0xe11d48,
        plasmaA: "#e11d48",
        plasmaB: "#fb923c",
        eyeColor: 0x240f0c
      };
    case "violet":
      return {
        core: 0xc4b5fd,
        attenuation: 0x8b5cf6,
        rimLight: 0xddd6fe,
        auraColor: 0x7c3aed,
        plasmaA: "#7c3aed",
        plasmaB: "#f472b6",
        eyeColor: 0x170f2e
      };
    case "forest":
      return {
        core: 0x34d399,
        attenuation: 0x10b981,
        rimLight: 0x6ee7b7,
        auraColor: 0x34d399,
        plasmaA: "#10b981",
        plasmaB: "#a3e635",
        eyeColor: 0x03140f
      };
    case "night":
      return {
        core: 0x60a5fa,
        attenuation: 0x38bdf8,
        rimLight: 0x93c5fd,
        auraColor: 0x60a5fa,
        plasmaA: "#38bdf8",
        plasmaB: "#a78bfa",
        eyeColor: 0x070c18
      };
    case "day":
    default:
      return {
        core: 0x60a5fa,
        attenuation: 0x3b82f6,
        rimLight: 0xbfdbfe,
        auraColor: 0x3b82f6,
        plasmaA: "#3b82f6",
        plasmaB: "#c084fc",
        eyeColor: 0x09090b
      };
  }
}

function buildStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xdbeafe);

  const keyBar = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 4),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  keyBar.position.set(5, 6, 6);
  keyBar.lookAt(0, 0, 0);
  envScene.add(keyBar);

  const rimCyan = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 3),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  rimCyan.position.set(-7, -2, 3);
  rimCyan.lookAt(0, 0, 0);
  envScene.add(rimCyan);

  const rimViolet = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 3),
    new THREE.MeshBasicMaterial({ color: 0xa78bfa })
  );
  rimViolet.position.set(2, -7, 2);
  rimViolet.lookAt(0, 0, 0);
  envScene.add(rimViolet);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  keyBar.geometry.dispose();
  (keyBar.material as THREE.Material).dispose();
  rimCyan.geometry.dispose();
  (rimCyan.material as THREE.Material).dispose();
  rimViolet.geometry.dispose();
  (rimViolet.material as THREE.Material).dispose();
  return rt.texture;
}

const PLASMA_VERT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PLASMA_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vec3 V = normalize(vViewPos);
    float fresnel = pow(1.0 - max(0.0, dot(normalize(vNormal), V)), 1.65);
    float wave = 0.5 + 0.5 * sin(vLocalPos.x * 4.8 + uTime * 2.2 + cos(vLocalPos.y * 4.2 - uTime * 1.5));
    vec3 col = mix(uColorA, uColorB, wave) + vec3(0.68) * fresnel;
    gl_FragColor = vec4(col * clamp(uOpacity, 0.0, 1.0), 1.0);
  }
`;

type DragListener =
  | { type: "start" }
  | { type: "move"; dx: number; dy: number }
  | { type: "end" }
  | { type: "hover"; nx: number; ny: number; active: boolean }
  | { type: "impulse"; vx: number; vy: number; mood: GelMood };

const stageListeners = new Set<(ev: DragListener) => void>();

export function startThreeGelDrag() {
  for (const cb of stageListeners) cb({ type: "start" });
}

export function moveThreeGelDrag(dx: number, dy: number) {
  for (const cb of stageListeners) cb({ type: "move", dx, dy });
}

export function endThreeGelDrag() {
  for (const cb of stageListeners) cb({ type: "end" });
}

export function setThreeGelHover(nx: number, ny: number, active: boolean) {
  for (const cb of stageListeners) cb({ type: "hover", nx, ny, active });
}

export function triggerThreeGelImpulse(vx = 0, vy = -1.2, mood: GelMood = "squish") {
  for (const cb of stageListeners) cb({ type: "impulse", vx, vy, mood });
}

/**
 * Pure liquid-glass 3D sculpture without copy-pasted orbital atom clutter.
 * Smooth hover cushion denting, controlled weightful drag-and-rotate physics,
 * and resonant click squash-and-bounce with a soft ripple shockwave.
 */
export function ThreeScrollStage() {
  const { atmosphere } = useAtmosphere();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const timeBandRef = useRef<TimeBand>(atmosphere.timeBand);

  useEffect(() => {
    timeBandRef.current = atmosphere.timeBand;
  }, [atmosphere.timeBand]);

  const disabled = atmosphere.qualityPreference === "low";

  useEffect(() => {
    if (disabled) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.8);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envTex = buildStudioEnvironment(renderer);
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    );
    camera.position.set(0, 0, 7.2);

    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.45);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.9);
    rimLight.position.set(-5, -2, 4);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const gelGeo = new THREE.SphereGeometry(1.38, 64, 48);
    const basePos = new Float32Array(gelGeo.attributes.position.array);
    const vertCount = gelGeo.attributes.position.count;

    const initialPal = getThemePalette3D(timeBandRef.current);
    const gelMat = new THREE.MeshPhysicalMaterial({
      color: initialPal.core,
      attenuationColor: new THREE.Color(initialPal.attenuation),
      attenuationDistance: 2.1,
      transmission: 0.78,
      thickness: 1.85,
      roughness: 0.04,
      metalness: 0.02,
      ior: 1.46,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      iridescence: 1.0,
      iridescenceIOR: 1.35,
      envMapIntensity: 1.95,
      transparent: true,
      opacity: 0
    });

    const gelMesh = new THREE.Mesh(gelGeo, gelMat);
    gelMesh.renderOrder = 2;
    rootGroup.add(gelMesh);

    // Soft glowing inner jelly core (no sci-fi knot or atom geometry)
    const plasmaGeo = new THREE.SphereGeometry(0.44, 32, 32);
    const plasmaUniforms = {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(initialPal.plasmaA) },
      uColorB: { value: new THREE.Color(initialPal.plasmaB) },
      uOpacity: { value: 0 }
    };
    const plasmaMat = new THREE.ShaderMaterial({
      vertexShader: PLASMA_VERT,
      fragmentShader: PLASMA_FRAG,
      uniforms: plasmaUniforms,
      transparent: false,
      depthWrite: true
    });
    const plasmaMesh = new THREE.Mesh(plasmaGeo, plasmaMat);
    plasmaMesh.renderOrder = 1;
    rootGroup.add(plasmaMesh);

    // Cute squishy gel buddy face (glossy eyes + catchlights + soft blush, zero atom rings)
    const buddyGroup = new THREE.Group();
    const eyeGeo = new THREE.SphereGeometry(0.115, 20, 20);
    const eyeMat = new THREE.MeshBasicMaterial({ color: initialPal.eyeColor });
    const sparkGeo = new THREE.SphereGeometry(0.038, 12, 12);
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const cheekGeo = new THREE.SphereGeometry(0.11, 16, 16);
    const cheekMat = new THREE.MeshBasicMaterial({
      color: 0xfb7185,
      transparent: true,
      opacity: 0.42
    });

    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.32, 0.14, 1.04);
    leftEye.scale.set(0.85, 1.15, 0.55);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.32, 0.14, 1.04);
    rightEye.scale.set(0.85, 1.15, 0.55);

    const leftSpark = new THREE.Mesh(sparkGeo, sparkMat);
    leftSpark.position.set(-0.285, 0.185, 1.095);
    const rightSpark = new THREE.Mesh(sparkGeo, sparkMat);
    rightSpark.position.set(0.355, 0.185, 1.095);

    const leftCheek = new THREE.Mesh(cheekGeo, cheekMat);
    leftCheek.position.set(-0.5, -0.05, 0.96);
    leftCheek.scale.set(1.2, 0.65, 0.45);
    const rightCheek = new THREE.Mesh(cheekGeo, cheekMat);
    rightCheek.position.set(0.5, -0.05, 0.96);
    rightCheek.scale.set(1.2, 0.65, 0.45);

    buddyGroup.add(leftEye, rightEye, leftSpark, rightSpark, leftCheek, rightCheek);
    rootGroup.add(buddyGroup);

    // Subtle click-only expanding wave ring (hidden cleanly when idle — no atom clutter)
    const shockGeo = new THREE.TorusGeometry(1.5, 0.024, 12, 72);
    const shockMat = new THREE.MeshBasicMaterial({
      color: initialPal.auraColor,
      transparent: true,
      opacity: 0
    });
    const shockMesh = new THREE.Mesh(shockGeo, shockMat);
    shockMesh.visible = false;
    rootGroup.add(shockMesh);

    let pointerX = 0;
    let pointerY = 0;
    let smoothPx = 0;
    let smoothPy = 0;

    let isDragging = false;
    let freeOffsetX = 0;
    let freeOffsetY = 0;
    let freeVelX = 0;
    let freeVelY = 0;

    // Controlled weightful drag & rotation without fast erratic spin spikes
    let dragRotY = 0;
    let dragRotX = 0;
    let velRotY = 0.0025;
    let velRotX = 0;

    let pullX = 0;
    let pullY = 0;
    let pullVelX = 0;
    let pullVelY = 0;

    let hoverActive = false;
    let hoverTargetX = 0;
    let hoverTargetY = 0;
    let hoverX = 0;
    let hoverY = 0;
    let hoverSquish = 0;
    let wasHoveringOrb = false;

    let squishSpring = 0;
    let squishVel = 0;
    let bounceScale = 0;
    let bounceVel = 0;
    let shockProg = 0;
    let lastScrollY = window.scrollY;
    let scrollStretch = 0;
    let moodTimer = 0;
    let activeMood: GelMood = "squish";

    const projVec = new THREE.Vector3();
    const hoverDir = new THREE.Vector3();

    const triggerSquishPulse = (vx: number, vy: number, mood: GelMood, shock = true) => {
      squishVel = mood === "curious" ? -1.45 : -3.45;
      bounceVel += mood === "curious" ? 0.22 : 0.6;
      if (shock) shockProg = 0.01;
      velRotY += Math.max(-0.04, Math.min(0.04, vx * 0.015));
      velRotX += Math.max(-0.025, Math.min(0.025, vy * 0.01));
      activeMood = mood;
      moodTimer = mood === "curious" ? 0.5 : 0.9;
    };

    const handleStageEvent = (ev: DragListener) => {
      if (ev.type === "start") {
        isDragging = true;
        freeVelX = 0;
        freeVelY = 0;
        hoverActive = true;
      } else if (ev.type === "move") {
        const w = Math.max(1, window.innerWidth);
        const h = Math.max(1, window.innerHeight);
        const visH = 2 * Math.tan((40 * Math.PI) / 360) * camera.position.z;
        const visW = visH * (w / h);

        const stepX = ev.dx * (visW / w);
        const stepY = -ev.dy * (visH / h);
        freeOffsetX = Math.max(-visW * 0.56, Math.min(visW * 0.28, freeOffsetX + stepX));
        freeOffsetY = Math.max(-visH * 0.36, Math.min(visH * 0.36, freeOffsetY + stepY));
        freeVelX = stepX * 0.55;
        freeVelY = stepY * 0.55;

        // Smooth weighty rotation response
        const dYaw = ev.dx * 0.011;
        const dPitch = ev.dy * 0.011;
        dragRotY += dYaw;
        dragRotX += dPitch;
        velRotY = Math.max(-0.08, Math.min(0.08, dYaw * 0.55));
        velRotX = Math.max(-0.06, Math.min(0.06, dPitch * 0.55));

        pullX = Math.max(-0.38, Math.min(0.38, pullX + ev.dx * 0.0045));
        pullY = Math.max(-0.38, Math.min(0.38, pullY - ev.dy * 0.0045));
        squishVel += Math.min(0.18, (Math.abs(ev.dx) + Math.abs(ev.dy)) * 0.006);
      } else if (ev.type === "end") {
        isDragging = false;
      } else if (ev.type === "hover") {
        hoverActive = ev.active;
        if (ev.active) {
          hoverTargetX = Math.max(-1, Math.min(1, ev.nx));
          hoverTargetY = Math.max(-1, Math.min(1, ev.ny));
        }
      } else if (ev.type === "impulse") {
        triggerSquishPulse(ev.vx, ev.vy, ev.mood, ev.mood === "excited");
      }
    };
    stageListeners.add(handleStageEvent);

    const onThemeShift = () => {
      triggerSquishPulse(1.4, -0.5, "excited", true);
    };
    window.addEventListener("portfolio-atmosphere-shift", onThemeShift);

    let viewW = window.innerWidth;
    let viewH = Math.max(1, window.innerHeight);
    let cachedScrollY = window.scrollY;
    let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - viewH);
    let hasHeroStage = false;
    let heroBox: { left: number; top: number; bottom: number; width: number; height: number } | null = null;

    const refreshLayoutMetrics = () => {
      viewW = window.innerWidth;
      viewH = Math.max(1, window.innerHeight);
      cachedScrollY = window.scrollY;
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - viewH);
      const stageEl = document.getElementById("hero-gel-stage");
      hasHeroStage = Boolean(stageEl);
      if (stageEl) {
        const r = stageEl.getBoundingClientRect();
        heroBox = { left: r.left, top: r.top, bottom: r.bottom, width: r.width, height: r.height };
      } else {
        heroBox = null;
      }
    };
    refreshLayoutMetrics();
    const layoutTimer = window.setTimeout(refreshLayoutMetrics, 220);
    let resizeRaf = 0;

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            refreshLayoutMetrics();
          })
        : null;
    const initialHeroStage = document.getElementById("hero-gel-stage");
    if (resizeObserver && initialHeroStage) {
      resizeObserver.observe(initialHeroStage);
    }
    if (resizeObserver) {
      resizeObserver.observe(document.documentElement);
    }

    const onScroll = () => {
      const nextY = window.scrollY;
      const dy = nextY - lastScrollY;
      lastScrollY = nextY;
      scrollStretch = Math.max(-0.34, Math.min(0.34, dy * 0.0075));
      refreshLayoutMetrics();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      pointerX = (e.clientX / w) * 2 - 1;
      pointerY = -(e.clientY / h) * 2 + 1;

      if (!rootGroup.visible) return;
      projVec.copy(rootGroup.position).project(camera);
      const orbPxX = (projVec.x * 0.5 + 0.5) * w;
      const orbPxY = (-projVec.y * 0.5 + 0.5) * h;
      const hitRadius = Math.max(72, rootGroup.scale.x * 230);
      const dx = e.clientX - orbPxX;
      const dy = e.clientY - orbPxY;
      const dist = Math.hypot(dx, dy);

      if (dist <= hitRadius) {
        hoverActive = true;
        hoverTargetX = dx / hitRadius;
        hoverTargetY = -dy / hitRadius;
        if (!wasHoveringOrb && !isDragging) {
          wasHoveringOrb = true;
          triggerSquishPulse(0, 0, "curious", false);
        }
      } else if (wasHoveringOrb) {
        wasHoveringOrb = false;
        hoverActive = false;
      }
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      freeOffsetX = 0;
      freeOffsetY = 0;
      refreshLayoutMetrics();
      const visHNow = 2 * Math.tan((40 * Math.PI) / 360) * camera.position.z;
      const visWNow = visHNow * (w / Math.max(1, h));
      if (heroBox && heroBox.bottom > 90 && heroBox.top < h - 60) {
        const cxNow = heroBox.left + heroBox.width / 2;
        const cyNow = heroBox.top + heroBox.height / 2;
        rootGroup.position.set(
          ((cxNow / w) * 2 - 1) * (visWNow / 2),
          -((cyNow / h) * 2 - 1) * (visHNow / 2),
          0
        );
      }
      window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(refreshLayoutMetrics);
    };
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    const startMs = performance.now();
    let prevMs = startMs;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (document.hidden) return;
      if (Math.abs(window.scrollY - cachedScrollY) > 1 || window.innerWidth !== viewW) {
        refreshLayoutMetrics();
      }

      const nowMs = performance.now();
      const dt = Math.min((nowMs - prevMs) * 0.001, 0.05);
      prevMs = nowMs;
      const t = (nowMs - startMs) * 0.001;
      plasmaUniforms.uTime.value = t;
      moodTimer = Math.max(0, moodTimer - dt);

      const pal = getThemePalette3D(timeBandRef.current);
      gelMat.color.lerp(new THREE.Color(pal.core), 0.08);
      gelMat.attenuationColor.lerp(new THREE.Color(pal.attenuation), 0.08);
      plasmaUniforms.uColorA.value.lerp(new THREE.Color(pal.plasmaA), 0.08);
      plasmaUniforms.uColorB.value.lerp(new THREE.Color(pal.plasmaB), 0.08);
      shockMat.color.lerp(new THREE.Color(pal.auraColor), 0.14);
      eyeMat.color.lerp(new THREE.Color(pal.eyeColor), 0.12);
      rimLight.color.lerp(new THREE.Color(pal.rimLight), 0.08);

      smoothPx += (pointerX - smoothPx) * 0.09;
      smoothPy += (pointerY - smoothPy) * 0.09;

      hoverX += (hoverTargetX - hoverX) * 0.14;
      hoverY += (hoverTargetY - hoverY) * 0.14;
      const targetHoverSquish = hoverActive ? 1 : 0;
      hoverSquish += (targetHoverSquish - hoverSquish) * (hoverActive ? 0.14 : 0.08);

      if (!isDragging) {
        dragRotY += velRotY;
        dragRotX += velRotX;
        velRotY *= 0.935;
        velRotX *= 0.92;

        freeOffsetX += freeVelX;
        freeOffsetY += freeVelY;
        freeVelX *= 0.9;
        freeVelY *= 0.9;
        freeOffsetX *= 0.992;
        freeOffsetY *= 0.992;

        pullVelX += -pullX * 140 * dt;
        pullVelX *= Math.exp(-6.5 * dt);
        pullX += pullVelX * dt;

        pullVelY += -pullY * 140 * dt;
        pullVelY *= Math.exp(-6.5 * dt);
        pullY += pullVelY * dt;
      }

      squishVel += -squishSpring * 155 * dt;
      squishVel *= Math.exp(-4.4 * dt);
      squishSpring += squishVel * dt;
      scrollStretch *= 0.89;

      bounceVel += -bounceScale * 165 * dt;
      bounceVel *= Math.exp(-5.6 * dt);
      bounceScale += bounceVel * dt;

      if (shockProg > 0) {
        shockProg += dt * 1.9;
        if (shockProg >= 1) shockProg = 0;
      }

      const w = viewW;
      const h = viewH;
      const visH = 2 * Math.tan((40 * Math.PI) / 360) * camera.position.z;
      const visW = visH * (w / h);
      const scrollProgress = Math.min(1, Math.max(0, cachedScrollY / cachedMaxScroll));

      const stageRect = heroBox;
      const inHeroStage = Boolean(
        stageRect &&
          stageRect.width > 0 &&
          stageRect.height > 0 &&
          stageRect.bottom > 85 &&
          stageRect.top < h - 55
      );

      let targetX = visW * 0.455;
      let targetY = Math.sin(scrollProgress * Math.PI * 3) * (visH * 0.16);
      let targetScale = w < 768 ? 0.16 : 0.28;
      let targetOpacity = 0.44;

      if (inHeroStage && stageRect) {
        const cx = stageRect.left + stageRect.width / 2;
        const cy = stageRect.top + stageRect.height / 2;
        targetX = (w < 900 ? 0 : ((cx / w) * 2 - 1) * (visW / 2)) + freeOffsetX;
        targetY = -((cy / h) * 2 - 1) * (visH / 2) + freeOffsetY;
        const stageHeightWorld = (stageRect.height / h) * visH;
        targetScale =
          Math.min(0.86, Math.max(w < 768 ? 0.56 : 0.48, stageHeightWorld / 2.45)) *
          (1 + bounceScale + hoverSquish * 0.035);
        targetOpacity = 0.96;
      } else if (hasHeroStage) {
        if (!isDragging) {
          freeOffsetX *= 0.72;
          freeOffsetY *= 0.72;
        }
        targetX = (w < 768 ? visW * 0.49 : visW * 0.465) + freeOffsetX;
        targetY =
          Math.sin(scrollProgress * Math.PI * 3.5) * (visH * 0.22) +
          Math.sin(t * 1.3) * 0.1 +
          freeOffsetY;
        const inStackBand = scrollProgress > 0.52 && scrollProgress < 0.72;
        targetScale = inStackBand ? 0.14 : w < 768 ? 0.14 : isDragging ? 0.46 : 0.26;
        targetOpacity = inStackBand ? 0.12 : w < 768 ? 0.22 : isDragging ? 0.85 : 0.42;
      } else {
        targetX = visW * 0.44;
        targetY = visH * 0.18 + Math.sin(t * 1.2) * 0.1;
        targetScale = 0.34;
        targetOpacity = 0.52;
      }

      const snapFast = isDragging || Math.abs(rootGroup.position.x - targetX) > 0.35;
      rootGroup.position.x += (targetX - rootGroup.position.x) * (snapFast ? 0.48 : 0.22);
      rootGroup.position.y += (targetY - rootGroup.position.y) * (snapFast ? 0.48 : 0.22);
      const s = rootGroup.scale.x + (targetScale - rootGroup.scale.x) * 0.24;
      rootGroup.scale.setScalar(s);

      gelMat.opacity += (targetOpacity - gelMat.opacity) * 0.18;
      rootGroup.visible = gelMat.opacity > 0.02;
      plasmaMesh.visible = gelMat.opacity > 0.14;
      plasmaUniforms.uOpacity.value = gelMat.opacity;
      buddyGroup.visible = gelMat.opacity > 0.14;
      cheekMat.opacity = Math.min(0.45, gelMat.opacity * 0.45);

      if (shockProg > 0 && rootGroup.visible) {
        shockMesh.visible = true;
        shockMesh.scale.setScalar(0.96 + shockProg * 0.65);
        shockMat.opacity = (1 - shockProg) * 0.55 * gelMat.opacity;
      } else {
        shockMesh.visible = false;
      }

      if (rootGroup.visible) {
        const posAttr = gelGeo.attributes.position;
        const sectionFreq = 2.1 + scrollProgress * 1.9;
        const amp =
          0.095 +
          hoverSquish * 0.045 +
          Math.abs(squishSpring) * 0.3 +
          (Math.abs(pullX) + Math.abs(pullY)) * 0.24;

        hoverDir.set(hoverX * 1.1, hoverY * 1.1, 0.85).normalize();

        for (let i = 0; i < vertCount; i += 1) {
          const ix = i * 3;
          const bx = basePos[ix];
          const by = basePos[ix + 1];
          const bz = basePos[ix + 2];

          const frontCalm = 1 - Math.max(0, bz / 1.38) * 0.34;
          const n1 = Math.sin(bx * sectionFreq + t * 1.8) * Math.cos(by * (sectionFreq - 0.2) - t * 1.4);
          const n2 = Math.sin(bz * 2.4 - t * 1.5) * Math.cos(bx * 1.6 + t * 1.1);

          let dent = 0;
          if (hoverSquish > 0.01) {
            const dot = (bx * hoverDir.x + by * hoverDir.y + bz * hoverDir.z) / 1.38;
            const zone = Math.max(0, dot);
            dent = -Math.pow(zone, 3.0) * 0.22 * hoverSquish + Math.max(0, 0.38 - Math.abs(dot - 0.3)) * 0.085 * hoverSquish;
          }

          const disp = 1 + (n1 * 0.6 + n2 * 0.4) * amp * frontCalm + dent;
          const rawStretchY = 1 + squishSpring * 0.56 + pullY * 0.48 + scrollStretch - hoverSquish * 0.045;
          const stretchY = Math.max(0.58, Math.min(1.44, rawStretchY));
          const stretchX = (1 / Math.sqrt(stretchY)) * (1 + Math.abs(pullX) * 0.42);
          const stretchZ = 1 / Math.sqrt(stretchY);

          posAttr.setXYZ(i, bx * disp * stretchX, by * disp * stretchY, bz * disp * stretchZ);
        }
        posAttr.needsUpdate = true;
        gelGeo.computeVertexNormals();

        // Smooth silky rotation without sudden hover whip-spin
        rootGroup.rotation.y =
          dragRotY +
          smoothPx * 0.22 +
          hoverX * 0.16 * hoverSquish +
          Math.sin(scrollProgress * Math.PI * 2) * 0.2;
        rootGroup.rotation.x = dragRotX - smoothPy * 0.18 - hoverY * 0.12 * hoverSquish;
        plasmaMesh.rotation.y = t * 0.36 + dragRotY * 0.75;
        plasmaMesh.rotation.x = t * 0.24 + dragRotX * 0.75;
        plasmaMesh.scale.setScalar(1 + Math.sin(t * 2.6) * 0.03 + Math.abs(squishSpring) * 0.14);

        // Cute periodic blink + subtle happy bounce on the gel buddy face
        const blinkCycle = t % 4.2;
        const blinkScale = blinkCycle > 4.02 ? 0.15 : 1;
        const happyY = moodTimer > 0 && activeMood === "excited" ? 1.2 : 1;
        leftEye.scale.set(0.85, 1.15 * blinkScale * happyY, 0.55);
        rightEye.scale.set(0.85, 1.15 * blinkScale * happyY, 0.55);
        leftSpark.visible = blinkScale > 0.5;
        rightSpark.visible = blinkScale > 0.5;
        buddyGroup.position.x = smoothPx * 0.08 + hoverX * 0.05 * hoverSquish;
        buddyGroup.position.y = -smoothPy * 0.06 + hoverY * 0.05 * hoverSquish;
      }

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.clearTimeout(layoutTimer);
      window.cancelAnimationFrame(resizeRaf);
      window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      stageListeners.delete(handleStageEvent);
      window.removeEventListener("portfolio-atmosphere-shift", onThemeShift);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      gelGeo.dispose();
      gelMat.dispose();
      plasmaGeo.dispose();
      plasmaMat.dispose();
      eyeGeo.dispose();
      eyeMat.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      cheekGeo.dispose();
      cheekMat.dispose();
      shockGeo.dispose();
      shockMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none"
      }}
    />
  );
}
