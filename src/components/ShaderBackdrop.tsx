"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import type { TimeBand, WeatherCondition } from "@/lib/atmosphere";
import { useAtmosphere } from "./AtmosphereProvider";

interface ShaderColors {
  base: THREE.Color;
  waveA: THREE.Color;
  waveB: THREE.Color;
  auroraMix: number;
}

function resolveThemeBasePalette(band: TimeBand): ShaderColors {
  switch (band) {
    case "forest":
      return {
        base: new THREE.Color("#04100d"),
        waveA: new THREE.Color("#065f46"),
        waveB: new THREE.Color("#3f6212"),
        auroraMix: 0.32
      };
    case "night":
      return {
        base: new THREE.Color("#050811"),
        waveA: new THREE.Color("#0f2952"),
        waveB: new THREE.Color("#1e293b"),
        auroraMix: 0.26
      };
    case "evening":
      return {
        base: new THREE.Color("#faeee4"),
        waveA: new THREE.Color("#fb923c"),
        waveB: new THREE.Color("#f472b6"),
        auroraMix: 0.26
      };
    case "amber":
      return {
        base: new THREE.Color("#fefce8"),
        waveA: new THREE.Color("#facc15"),
        waveB: new THREE.Color("#fb923c"),
        auroraMix: 0.28
      };
    case "emerald":
      return {
        base: new THREE.Color("#ecfdf5"),
        waveA: new THREE.Color("#34d399"),
        waveB: new THREE.Color("#2dd4bf"),
        auroraMix: 0.28
      };
    case "matcha":
      return {
        base: new THREE.Color("#f4f9ea"),
        waveA: new THREE.Color("#a3e635"),
        waveB: new THREE.Color("#fde047"),
        auroraMix: 0.28
      };
    case "coral":
      return {
        base: new THREE.Color("#fff2ef"),
        waveA: new THREE.Color("#fb7185"),
        waveB: new THREE.Color("#fb923c"),
        auroraMix: 0.26
      };
    case "violet":
      return {
        base: new THREE.Color("#f5f3ff"),
        waveA: new THREE.Color("#a78bfa"),
        waveB: new THREE.Color("#f472b6"),
        auroraMix: 0.26
      };
    case "morning":
      return {
        base: new THREE.Color("#ecf7f3"),
        waveA: new THREE.Color("#2dd4bf"),
        waveB: new THREE.Color("#fde68a"),
        auroraMix: 0.24
      };
    case "day":
    default:
      return {
        base: new THREE.Color("#edf3fc"),
        waveA: new THREE.Color("#60a5fa"),
        waveB: new THREE.Color("#c4b5fd"),
        auroraMix: 0.22
      };
  }
}

function resolveShaderPalette(band: TimeBand, weather: WeatherCondition): ShaderColors {
  const palette = resolveThemeBasePalette(band);
  const dark = band === "night" || band === "forest";

  // Layer weather tint softly onto the waves without overriding the studio theme's base surface.
  if (weather === "sakura") {
    palette.waveB.lerp(new THREE.Color(dark ? "#9d174d" : "#f9a8d4"), 0.45);
    palette.auroraMix = Math.min(0.36, palette.auroraMix + 0.04);
  } else if (weather === "aurora") {
    palette.waveA.lerp(new THREE.Color(dark ? "#059669" : "#34d399"), 0.5);
    palette.waveB.lerp(new THREE.Color(dark ? "#312e81" : "#818cf8"), 0.45);
    palette.auroraMix = Math.min(0.4, palette.auroraMix + 0.08);
  } else if (weather === "snow") {
    palette.waveA.lerp(new THREE.Color(dark ? "#38bdf8" : "#93c5fd"), 0.42);
    palette.waveB.lerp(new THREE.Color(dark ? "#1e3a8a" : "#e0f2fe"), 0.36);
  } else if (weather === "rain" || weather === "storm") {
    palette.waveA.lerp(new THREE.Color(dark ? "#1d4ed8" : "#60a5fa"), 0.45);
    palette.waveB.lerp(new THREE.Color(dark ? "#312e81" : "#94a3b8"), 0.45);
  }

  return palette;
}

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
  uniform float uIsDark;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec3 uBase;
  uniform vec3 uWaveA;
  uniform vec3 uWaveB;
  uniform float uMix;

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
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  float starLayer(vec2 uv, float scale, float seed, float speed) {
    vec2 gv = fract(uv * scale) - 0.5;
    vec2 id = floor(uv * scale) + seed;
    float h = hash(id);
    if (h < 0.78) return 0.0;
    vec2 offset = vec2(hash(id + 13.7), hash(id + 29.3)) - 0.5;
    float d = length(gv - offset * 0.62);
    float twinkle = 0.55 + 0.45 * sin(uTime * speed + h * 42.0);
    float core = smoothstep(0.07, 0.0, d);
    return core * twinkle * (0.4 + 0.6 * fract(h * 17.3));
  }

  void main() {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 uv = vUv;
    vec2 parallax = (uMouse - 0.5) * 0.045;
    vec2 st = (uv - 0.5 + vec2(0.0, uScroll * 0.16) - parallax) * vec2(aspect, 1.0);

    float t = uTime * 0.12;
    float q = fbm(st * 1.45 + vec2(t * 0.55, -t * 0.35));
    float r = fbm(st * 1.85 + vec2(q * 1.35 - t * 0.3, q * 1.05 + t * 0.22));

    vec2 mousePos = (uMouse - 0.5) * vec2(aspect, 1.0);
    float mouseGlow = exp(-dot(st - mousePos, st - mousePos) * 3.4);

    float bandA = smoothstep(0.24, 0.84, r + 0.1 * sin(st.x * 1.4 + t));
    float bandB = smoothstep(0.28, 0.88, q + mouseGlow * 0.36);

    vec3 col = uBase;
    col = mix(col, uWaveA, bandA * uMix);
    col = mix(col, uWaveB, bandB * (uMix * 0.78));
    col += uWaveA * mouseGlow * (uMix * 0.26);

    // Multi-layer cosmic starfield (bright stars in Cosmos/Forest, subtle prism dust in daylight)
    float s1 = starLayer(st + vec2(t * 0.02, -t * 0.01), 22.0, 4.1, 2.2);
    float s2 = starLayer(st - vec2(t * 0.015, t * 0.02), 42.0, 19.7, 3.1);
    float s3 = starLayer(st * 1.2 + vec2(t * 0.01, t * 0.015), 68.0, 53.3, 4.0);
    float stars = s1 * 1.05 + s2 * 0.72 + s3 * 0.45;
    vec3 starTint = mix(uWaveA, vec3(0.95, 0.98, 1.0), 0.72);
    col += starTint * stars * (uIsDark > 0.5 ? 0.92 : 0.16);

    // Soft cosmic vignette depth on dark canvases
    if (uIsDark > 0.5) {
      float vig = smoothstep(1.35, 0.3, length(uv - 0.5) * 1.5);
      col *= 0.86 + 0.14 * vig;
    }

    float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.016;
    col = clamp(col + grain, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Full-viewport custom GLSL FBM silk & caustic shader background synchronized to
 * active time-of-day polarity, weather condition, and pointer position.
 */
export function ShaderBackdrop() {
  const { atmosphere } = useAtmosphere();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    band: atmosphere.timeBand,
    weather: atmosphere.weather
  });

  useEffect(() => {
    stateRef.current = {
      band: atmosphere.timeBand,
      weather: atmosphere.weather
    };
  }, [atmosphere.timeBand, atmosphere.weather]);

  const disabled = atmosphere.qualityPreference === "low";

  useEffect(() => {
    if (disabled) return;
    const container = containerRef.current;
    if (!container) return;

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

    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const init = resolveShaderPalette(
      stateRef.current.band,
      stateRef.current.weather
    );
    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uIsDark: {
        value:
          stateRef.current.band === "night" || stateRef.current.band === "forest" ? 1 : 0
      },
      uResolution: {
        value: new THREE.Vector2(window.innerWidth * dpr, window.innerHeight * dpr)
      },
      uMouse: { value: new THREE.Vector2(0.7, 0.35) },
      uBase: { value: init.base.clone() },
      uWaveA: { value: init.waveA.clone() },
      uWaveB: { value: init.waveB.clone() },
      uMix: { value: init.auroraMix }
    };

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT_SHADER,
      fragmentShader: FRAG_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false
    });
    const quad = new THREE.Mesh(geo, mat);
    scene.add(quad);

    let mx = 0.7;
    let my = 0.35;
    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX / Math.max(1, window.innerWidth);
      my = 1 - e.clientY / Math.max(1, window.innerHeight);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w * dpr, h * dpr);
    };
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (document.hidden) return;

      uniforms.uTime.value = clock.elapsedTime;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      uniforms.uScroll.value += (targetScroll - uniforms.uScroll.value) * 0.08;
      const darkTarget =
        stateRef.current.band === "night" || stateRef.current.band === "forest" ? 1 : 0;
      uniforms.uIsDark.value += (darkTarget - uniforms.uIsDark.value) * 0.14;
      uniforms.uMouse.value.x += (mx - uniforms.uMouse.value.x) * 0.05;
      uniforms.uMouse.value.y += (my - uniforms.uMouse.value.y) * 0.05;

      const pal = resolveShaderPalette(
        stateRef.current.band,
        stateRef.current.weather
      );
      uniforms.uBase.value.lerp(pal.base, 0.14);
      uniforms.uWaveA.value.lerp(pal.waveA, 0.14);
      uniforms.uWaveB.value.lerp(pal.waveB, 0.14);
      uniforms.uMix.value += (pal.auroraMix - uniforms.uMix.value) * 0.14;

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      geo.dispose();
      mat.dispose();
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
