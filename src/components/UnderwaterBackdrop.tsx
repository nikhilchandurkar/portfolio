"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useAtmosphere } from "./AtmosphereProvider";

const VERT_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAG_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec2 uRippleOrigin;
  uniform float uRippleAge;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04;
      a *= 0.5;
    }
    return v;
  }

  // Sharp domain-warped underwater caustic ridge pattern
  float causticPattern(vec2 uv, float t) {
    vec2 p = uv * 3.4;
    float n1 = fbm(p + vec2(t * 0.16, -t * 0.11));
    float n2 = fbm(p * 1.45 - vec2(t * 0.12, t * 0.18) + n1 * 1.35);
    float ridge = 1.0 - abs(sin(n2 * 6.2831));
    return pow(clamp(ridge, 0.0, 1.0), 4.2);
  }

  // Rising bioluminescent plankton & micro-bubbles
  float planktonLayer(vec2 uv, float scale, float seed, float speed) {
    vec2 flow = uv + vec2(sin(uTime * 0.25 + seed) * 0.04, -uTime * speed);
    vec2 gv = fract(flow * scale) - 0.5;
    vec2 id = floor(flow * scale) + seed;
    float h = hash(id);
    if (h < 0.84) return 0.0;
    vec2 off = vec2(hash(id + 17.3), hash(id + 41.9)) - 0.5;
    float d = length(gv - off * 0.55);
    float glow = smoothstep(0.11, 0.0, d);
    float pulse = 0.5 + 0.5 * sin(uTime * 2.4 + h * 30.0);
    return glow * pulse;
  }

  void main() {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 uv = vUv;
    vec2 st = (uv - 0.5) * vec2(aspect, 1.0);

    // Interactive pointer fluid distortion & click sonar wave
    vec2 mouseSt = (uMouse - 0.5) * vec2(aspect, 1.0);
    float mouseDist = length(st - mouseSt);
    float mouseWake = exp(-mouseDist * 3.2);
    vec2 fluidUv = st + normalize(st - mouseSt + 0.0001) * mouseWake * 0.045 * sin(uTime * 2.2 - mouseDist * 8.0);

    // Expanding sonar pressure ring on click
    float rippleGlow = 0.0;
    if (uRippleAge >= 0.0 && uRippleAge < 2.2) {
      vec2 ripSt = (uRippleOrigin - 0.5) * vec2(aspect, 1.0);
      float rDist = length(st - ripSt);
      float radius = uRippleAge * 0.95;
      float ring = exp(-abs(rDist - radius) * 28.0) * (1.0 - uRippleAge / 2.2);
      rippleGlow = ring * 0.65;
    }

    // Ocean depth gradient (brighter pelagic blue near top -> deep trench as you scroll)
    float depthFactor = clamp(1.0 - uv.y * 0.72 + uScroll * 0.45, 0.0, 1.0);
    vec3 shallowCol = vec3(0.025, 0.145, 0.235);
    vec3 trenchCol = vec3(0.008, 0.038, 0.075);
    vec3 col = mix(shallowCol, trenchCol, depthFactor);

    // Volumetric crepuscular sun-rays from surface
    float rayCoord = fluidUv.x * 3.2 + (1.0 - uv.y) * 1.45;
    float rays = pow(0.5 + 0.5 * sin(rayCoord * 2.8 + fbm(vec2(rayCoord, uTime * 0.18)) * 3.0), 3.0);
    float surfaceFade = smoothstep(0.08, 0.98, uv.y) * (1.0 - uScroll * 0.55);
    col += vec3(0.11, 0.44, 0.52) * rays * surfaceFade * 0.32;

    // Fluid underwater caustics
    float c1 = causticPattern(fluidUv + vec2(0.0, uScroll * 0.35), uTime);
    float c2 = causticPattern(fluidUv * 1.35 - vec2(0.2, uScroll * 0.25), uTime * 0.8);
    float caustics = (c1 * 0.65 + c2 * 0.35) * (0.28 + 0.72 * uv.y);
    col += vec3(0.16, 0.78, 0.72) * caustics * 0.22;

    // Bioluminescent pointer aura + sonar ring
    col += vec3(0.22, 0.94, 0.84) * mouseWake * 0.16;
    col += vec3(0.22, 0.94, 0.84) * rippleGlow;

    // Rising deep-sea bioluminescent plankton
    float p1 = planktonLayer(st + vec2(0.0, uScroll * 0.2), 14.0, 3.7, 0.035);
    float p2 = planktonLayer(st - vec2(0.0, uScroll * 0.12), 24.0, 19.3, 0.055);
    col += vec3(0.22, 0.94, 0.84) * p1 * 0.55;
    col += vec3(0.35, 0.65, 0.98) * p2 * 0.42;

    // Soft abyssal vignette
    float vig = smoothstep(1.35, 0.25, length(uv - 0.5) * 1.45);
    col *= 0.82 + 0.18 * vig;

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

/**
 * Full-viewport interactive GLSL underwater fluid backdrop for the Deep Marine (abyssal) theme.
 * Falls back to a calm deep-sea CSS gradient when WebGL or reduced motion is active.
 */
export function UnderwaterBackdrop() {
  const { atmosphere } = useAtmosphere();
  const hostRef = useRef<HTMLDivElement | null>(null);

  const isAbyssal = atmosphere.timeBand === "abyssal";
  const allowShader =
    isAbyssal &&
    atmosphere.qualityPreference !== "low" &&
    !atmosphere.prefersReducedMotion;

  useEffect(() => {
    if (!allowShader) return;
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: "low-power"
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(window.innerWidth * dpr, window.innerHeight * dpr)
      },
      uMouse: { value: new THREE.Vector2(0.65, 0.55) },
      uRippleOrigin: { value: new THREE.Vector2(0.5, 0.5) },
      uRippleAge: { value: -1 }
    };

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT_SHADER,
      fragmentShader: FRAG_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false
    });
    scene.add(new THREE.Mesh(geo, mat));

    let targetMx = 0.65;
    let targetMy = 0.55;
    const startMs = performance.now();
    let rippleStartMs = -99999;

    const onMove = (e: PointerEvent) => {
      targetMx = e.clientX / Math.max(1, window.innerWidth);
      targetMy = 1 - e.clientY / Math.max(1, window.innerHeight);
    };
    const onDown = (e: PointerEvent) => {
      uniforms.uRippleOrigin.value.set(
        e.clientX / Math.max(1, window.innerWidth),
        1 - e.clientY / Math.max(1, window.innerHeight)
      );
      rippleStartMs = performance.now();
    };
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w * dpr, h * dpr);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (document.hidden) return;

      const now = performance.now();
      uniforms.uTime.value = (now - startMs) * 0.001;
      uniforms.uRippleAge.value = rippleStartMs > 0 ? (now - rippleStartMs) * 0.001 : -1;

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      uniforms.uScroll.value += (targetScroll - uniforms.uScroll.value) * 0.08;
      uniforms.uMouse.value.x += (targetMx - uniforms.uMouse.value.x) * 0.06;
      uniforms.uMouse.value.y += (targetMy - uniforms.uMouse.value.y) * 0.06;

      renderer.render(scene, camera);
    };
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [allowShader]);

  if (!isAbyssal) return null;

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        background:
          "radial-gradient(ellipse 80% 55% at 65% 8%, rgba(18, 92, 128, 0.42), transparent 65%), linear-gradient(180deg, #062134 0%, #020B14 100%)"
      }}
    />
  );
}
