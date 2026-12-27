"use client";

import React, { useEffect, useRef } from "react";
import { isDarkTheme } from "@/lib/atmosphere";
import { useAtmosphere } from "./AtmosphereProvider";

interface FlakeOrDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  rot: number;
  sway: number;
}

/**
 * Clipped weather decoration strictly bounded inside the hero artwork container,
 * behind the sculpture. Never covers navigation, menus, text, trees, or buttons.
 * Pauses when offscreen, when tab is hidden, or under reduced motion.
 */
export function WeatherLayer({ paused = false }: { paused?: boolean }) {
  const { atmosphere } = useAtmosphere();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const weather = atmosphere.weather;
  const active =
    !paused &&
    atmosphere.weatherEnabled &&
    weather !== "unknown" &&
    atmosphere.qualityPreference !== "low" &&
    !atmosphere.prefersReducedMotion;

  useEffect(() => {
    if (!active) return;
    if (weather === "storm" || weather === "clear" || weather === "cloudy" || weather === "fog" || weather === "aurora") {
      return;
    }

    const container = rootRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let visible = true;
    let width = container.clientWidth || 380;
    let height = container.clientHeight || 360;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

    const resize = () => {
      width = container.clientWidth || 380;
      height = container.clientHeight || 360;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const baseCount =
      weather === "snow"
        ? 16
        : weather === "sakura"
          ? 7
          : 20;
    const count = isMobile ? Math.max(3, Math.ceil(baseCount / 2)) : baseCount;

    const particles: FlakeOrDrop[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: weather === "rain" ? -1.4 : (Math.random() - 0.5) * 0.45,
      vy: weather === "rain" ? 5.5 + Math.random() * 2.5 : 0.65 + (i % 2) * 0.45,
      size: weather === "snow" ? (i % 2 === 0 ? 1.8 : 3.2) : weather === "sakura" ? 5 + (i % 3) * 1.4 : 12,
      depth: i % 2,
      rot: Math.random() * Math.PI * 2,
      sway: Math.random() * Math.PI * 2
    }));

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              visible = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.05 }
          )
        : null;
    observer?.observe(container);

    const resizeObs =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    resizeObs?.observe(container);

    const dark = isDarkTheme(atmosphere.timeBand);
    let tick = 0;

    const draw = () => {
      rafId = window.requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      tick += 0.025;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + (weather !== "rain" ? Math.sin(tick + p.sway) * 0.35 : 0);
        p.y += p.vy;
        p.rot += 0.015;

        if (p.y > height + 16) {
          p.y = -12;
          p.x = Math.random() * width;
        }
        if (p.x < -16) p.x = width + 10;
        if (p.x > width + 16) p.x = -10;

        if (weather === "snow") {
          ctx.fillStyle = dark
            ? `rgba(240, 248, 255, ${p.depth === 0 ? 0.42 : 0.72})`
            : `rgba(148, 163, 184, ${p.depth === 0 ? 0.35 : 0.6})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (weather === "rain") {
          ctx.strokeStyle = dark ? "rgba(125, 211, 252, 0.35)" : "rgba(37, 99, 235, 0.28)";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 2, p.y + p.size);
          ctx.stroke();
        } else if (weather === "sakura") {
          // 5–8 individual petals, no full flower sprites
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = dark ? "rgba(251, 182, 206, 0.68)" : "rgba(219, 39, 119, 0.38)";
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      resizeObs?.disconnect();
    };
  }, [active, weather, atmosphere.timeBand]);

  if (!atmosphere.weatherEnabled || weather === "unknown") return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        borderRadius: "20px",
        pointerEvents: "none"
      }}
    >
      {/* Pure CSS clipped effects for Sunbeams, Overcast Mist, Thunderstorm, and Aurora */}
      {weather === "clear" && (
        <div
          style={{
            position: "absolute",
            inset: "-20%",
            background:
              "linear-gradient(125deg, transparent 28%, color-mix(in srgb, var(--accent) 16%, transparent) 48%, transparent 68%)",
            animation: active ? "sunbeam-sweep 2.4s ease-out forwards" : "none"
          }}
        />
      )}

      {(weather === "cloudy" || weather === "fog") && (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: "42%",
            background:
              "linear-gradient(to top, color-mix(in srgb, var(--text-secondary) 16%, transparent), transparent)"
          }}
        />
      )}

      {weather === "storm" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.16), transparent 68%)",
            animation: active ? "storm-breathe 7s ease-in-out infinite" : "none"
          }}
        />
      )}

      {weather === "aurora" && (
        <>
          <div
            style={{
              position: "absolute",
              inset: "8% -12% 38% -12%",
              background:
                "linear-gradient(105deg, transparent 15%, rgba(52, 211, 153, 0.16) 45%, rgba(105, 217, 255, 0.18) 70%, transparent 90%)",
              filter: "blur(18px)",
              transform: "rotate(-6deg)"
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: "28% -10% 18% -10%",
              background:
                "linear-gradient(95deg, transparent 20%, rgba(167, 139, 250, 0.14) 55%, transparent 88%)",
              filter: "blur(20px)",
              transform: "rotate(5deg)"
            }}
          />
        </>
      )}

      {(weather === "snow" || weather === "rain" || weather === "sakura") && active && (
        <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
      )}
    </div>
  );
}
