"use client";

import React, { useEffect, useRef } from "react";
import { isDarkTheme } from "@/lib/atmosphere";
import { useAtmosphere } from "./AtmosphereProvider";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  swayPhase: number;
  flutterPhase: number;
  rot: number;
  rotSpeed: number;
  hue: number;
  kind: number;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

/** Draw a detailed 6-arm fractal dendritic snowflake crystal */
function drawFractalFlake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.beginPath();
  for (let i = 0; i < 6; i += 1) {
    const a = (i * Math.PI) / 3;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    // Main crystal spine
    ctx.moveTo(0, 0);
    ctx.lineTo(cos * r, sin * r);
    // Side V-branches near 62% arm length
    const bx = cos * r * 0.62;
    const by = sin * r * 0.62;
    const branchLen = r * 0.34;
    const aL = a - Math.PI / 4;
    const aR = a + Math.PI / 4;
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(aL) * branchLen, by + Math.sin(aL) * branchLen);
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(aR) * branchLen, by + Math.sin(aR) * branchLen);
  }
  ctx.stroke();
  ctx.restore();
}

/** Draw a full 5-petal contoured blooming sakura cherry flower */
function drawSakuraFlower(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  alpha: number,
  flutter: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(1, 0.52 + 0.48 * Math.abs(Math.cos(flutter)));

  for (let i = 0; i < 5; i += 1) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    const grad = ctx.createLinearGradient(0, 0, 0, -r);
    grad.addColorStop(0, `rgba(244, 63, 94, ${alpha * 0.92})`);
    grad.addColorStop(0.45, `rgba(249, 168, 212, ${alpha * 0.95})`);
    grad.addColorStop(1, `rgba(255, 241, 242, ${alpha})`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(r * 0.45, -r * 0.28, r * 0.52, -r * 0.85, r * 0.14, -r);
    ctx.lineTo(0, -r * 0.82); // sakura petal tip notch
    ctx.lineTo(-r * 0.14, -r);
    ctx.bezierCurveTo(-r * 0.52, -r * 0.85, -r * 0.45, -r * 0.28, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  // Warm stamen center
  ctx.fillStyle = `rgba(190, 24, 93, ${alpha})`;
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1.4, r * 0.16), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** Draw a 3D tumbling single sakura petal with tip notch */
function drawSakuraPetal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  alpha: number,
  flutter: number,
  hue: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(flutter)));
  ctx.fillStyle =
    hue === 0
      ? `rgba(244, 114, 182, ${alpha})`
      : hue === 1
        ? `rgba(251, 182, 206, ${Math.min(1, alpha + 0.12)})`
        : `rgba(253, 164, 175, ${alpha})`;
  ctx.beginPath();
  ctx.moveTo(0, r * 0.65);
  ctx.bezierCurveTo(r * 0.72, r * 0.2, r * 0.72, -r * 0.65, r * 0.18, -r * 0.82);
  ctx.lineTo(0, -r * 0.62);
  ctx.lineTo(-r * 0.18, -r * 0.82);
  ctx.bezierCurveTo(-r * 0.72, -r * 0.65, -r * 0.72, r * 0.2, 0, r * 0.65);
  ctx.fill();
  ctx.restore();
}

/**
 * Foreground-layered realistic weather canvas (zIndex: 18, pointer-events: none)
 * so snowfall dendrites, sakura blooms & petals, rain streaks, and aurora sparks
 * float naturally over the entire interface rather than hiding behind cards.
 */
export function WeatherLayer() {
  const { atmosphere } = useAtmosphere();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const shouldRenderParticles =
    atmosphere.weatherEnabled &&
    atmosphere.qualityPreference !== "low" &&
    atmosphere.weather !== "unknown";

  useEffect(() => {
    if (!shouldRenderParticles) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const isSmall = window.innerWidth < 768;
    const weather = atmosphere.weather;

    const count =
      weather === "storm"
        ? isSmall
          ? 85
          : 165
        : weather === "rain"
          ? isSmall
            ? 75
            : 140
          : weather === "snow"
            ? isSmall
              ? 65
              : 120
            : weather === "sakura"
              ? isSmall
                ? 54
                : 96
              : weather === "aurora"
                ? isSmall
                  ? 42
                  : 76
                : isSmall
                  ? 28
                  : 48;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const cursorPos = { x: -999, y: -999 };
    const onCursorMove = (e: PointerEvent) => {
      cursorPos.x = e.clientX;
      cursorPos.y = e.clientY;
    };
    window.addEventListener("pointermove", onCursorMove, { passive: true });

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const particles: Particle[] = Array.from({ length: count }, (_, idx) => {
      if (weather === "rain" || weather === "storm") {
        const boost = weather === "storm" ? 5.2 : 0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: weather === "storm" ? -3.2 : -2.1,
          vy: 10 + boost + Math.random() * 6,
          size: 20 + Math.random() * 24,
          alpha: 0.28 + Math.random() * 0.28,
          swayPhase: 0,
          flutterPhase: 0,
          rot: 0,
          rotSpeed: 0,
          hue: 0,
          kind: 0
        };
      }
      if (weather === "snow") {
        // 0 = powder speck, 1 = fractal crystal dendrite, 2 = close soft bokeh flurry
        const kind = idx % 10 === 0 ? 2 : idx % 3 === 0 ? 1 : 0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.6,
          vy: kind === 2 ? 2.1 + Math.random() * 0.9 : kind === 1 ? 1.15 + Math.random() * 0.7 : 0.8 + Math.random() * 0.6,
          size: kind === 2 ? 9 + Math.random() * 6 : kind === 1 ? 6 + Math.random() * 5.5 : 1.8 + Math.random() * 2.2,
          alpha: kind === 2 ? 0.42 : kind === 1 ? 0.88 : 0.72,
          swayPhase: Math.random() * Math.PI * 2,
          flutterPhase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI,
          rotSpeed: (Math.random() - 0.5) * 0.03,
          hue: 0,
          kind
        };
      }
      if (weather === "sakura") {
        // kind 0 = notched petal, 1 = whole 5-petal blossom, 2 = cosmic starspark
        const kind = idx % 5 === 0 ? 1 : idx % 6 === 0 ? 2 : 0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: kind === 2 ? (Math.random() - 0.5) * 0.25 : -0.85 - Math.random() * 0.9,
          vy: kind === 2 ? -0.15 - Math.random() * 0.22 : 0.95 + Math.random() * 1.15,
          size: kind === 1 ? 10.5 + Math.random() * 7.5 : kind === 2 ? 1.8 + Math.random() * 2.4 : 6.5 + Math.random() * 5.8,
          alpha: kind === 1 ? 0.86 : kind === 2 ? 0.72 : 0.72 + Math.random() * 0.24,
          swayPhase: Math.random() * Math.PI * 2,
          flutterPhase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.045,
          hue: idx % 3,
          kind
        };
      }
      if (weather === "aurora") {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: -0.22 - Math.random() * 0.35,
          size: 2.0 + Math.random() * 3.2,
          alpha: 0.48 + Math.random() * 0.45,
          swayPhase: Math.random() * Math.PI * 2,
          flutterPhase: 0,
          rot: 0,
          rotSpeed: 0,
          hue: idx % 3,
          kind: 0
        };
      }
      if (weather === "cloudy" || weather === "fog") {
        const isCloud = idx < (isSmall ? 5 : 8);
        return {
          x: Math.random() * width,
          y: isCloud ? Math.random() * height * 0.42 : Math.random() * height,
          vx: isCloud ? 0.24 + Math.random() * 0.26 : -0.45 + Math.random() * 0.25,
          vy: isCloud ? 0 : 0.55 + Math.random() * 0.75,
          size: isCloud ? 150 + Math.random() * 160 : 1.5 + Math.random() * 1.8,
          alpha: isCloud ? 0.08 : 0.28 + Math.random() * 0.24,
          swayPhase: Math.random() * Math.PI * 2,
          flutterPhase: 0,
          rot: 0,
          rotSpeed: 0,
          hue: 0,
          kind: isCloud ? 1 : 0
        };
      }
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -0.24 - Math.random() * 0.38,
        size: 2.0 + Math.random() * 4.5,
        alpha: 0.3 + Math.random() * 0.32,
        swayPhase: Math.random() * Math.PI * 2,
        flutterPhase: 0,
        rot: 0,
        rotSpeed: 0,
        hue: idx % 2,
        kind: 0
      };
    });

    const ripples: Ripple[] = [];
    const isNight = isDarkTheme(atmosphere.timeBand);
    const isEvening = atmosphere.timeBand === "evening";
    let tick = 0;
    let lightningAlpha = 0;
    let nextFlashAt = 210;
    let shootingStar: { x: number; y: number; vx: number; vy: number; life: number } | null = null;
    let nextStarAt = 140;

    const draw = () => {
      rafId = window.requestAnimationFrame(draw);
      if (document.hidden) return;
      tick += 0.025;

      ctx.clearRect(0, 0, width, height);

      if (weather === "storm") {
        nextFlashAt -= 1;
        if (nextFlashAt <= 0) {
          lightningAlpha = 0.22;
          nextFlashAt = 190 + Math.floor(Math.random() * 200);
        }
        if (lightningAlpha > 0.005) {
          ctx.fillStyle = `rgba(224, 231, 255, ${lightningAlpha})`;
          ctx.fillRect(0, 0, width, height);
          lightningAlpha *= 0.86;
        }
      }

      if (weather === "aurora" || isNight) {
        nextStarAt -= 1;
        if (nextStarAt <= 0 && !shootingStar) {
          shootingStar = {
            x: width * (0.35 + Math.random() * 0.55),
            y: height * 0.08,
            vx: -11,
            vy: 4.8,
            life: 1
          };
          nextStarAt = 135 + Math.floor(Math.random() * 155);
        }
        if (shootingStar) {
          ctx.strokeStyle = isNight
            ? `rgba(226, 242, 255, ${shootingStar.life * 0.92})`
            : `rgba(16, 185, 129, ${shootingStar.life * 0.6})`;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(shootingStar.x - shootingStar.vx * 7.5, shootingStar.y - shootingStar.vy * 7.5);
          ctx.stroke();
          shootingStar.x += shootingStar.vx;
          shootingStar.y += shootingStar.vy;
          shootingStar.life *= 0.92;
          if (shootingStar.life < 0.05) shootingStar = null;
        }
      }

      for (const p of particles) {
        const sway =
          weather === "snow" || weather === "sakura"
            ? Math.sin(tick + p.swayPhase) * (weather === "sakura" ? 1.25 : 0.72)
            : 0;

        // Tangential vortex swirl + radial push around pointer
        const cdx = p.x - cursorPos.x;
        const cdy = p.y - cursorPos.y;
        const cDist = Math.hypot(cdx, cdy);
        if (cDist > 1 && cDist < 145) {
          const factor = (145 - cDist) / 145;
          const push = factor * 1.45;
          const nx = cdx / cDist;
          const ny = cdy / cDist;
          p.x += (nx - ny * 0.65) * push;
          p.y += (ny + nx * 0.45) * push * 0.8;
        }

        p.x += p.vx + sway;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        p.flutterPhase += 0.045;

        if (p.y > height + 36) {
          if ((weather === "rain" || weather === "storm") && ripples.length < 24 && Math.random() < 0.38) {
            ripples.push({ x: p.x, y: height - 10 - Math.random() * 28, r: 2, alpha: 0.42 });
          }
          p.y = -28;
          p.x = Math.random() * width;
        } else if (p.y < -55) {
          p.y = height + 24;
          p.x = Math.random() * width;
        }
        if (p.x < -120) p.x = width + 60;
        if (p.x > width + 120) p.x = -60;

        if (weather === "rain" || weather === "storm") {
          ctx.strokeStyle = isNight
            ? `rgba(147, 197, 253, ${p.alpha})`
            : `rgba(37, 99, 235, ${p.alpha})`;
          ctx.lineWidth = weather === "storm" ? 1.55 : 1.25;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 2.1, p.y + p.size);
          ctx.stroke();
        } else if (weather === "snow") {
          if (p.kind === 1) {
            ctx.save();
            ctx.strokeStyle = isNight
              ? `rgba(255, 255, 255, ${p.alpha})`
              : `rgba(255, 255, 255, ${Math.min(1, p.alpha + 0.1)})`;
            if (!isNight) {
              ctx.shadowColor = "rgba(30, 58, 138, 0.28)";
              ctx.shadowBlur = 3;
            }
            ctx.lineWidth = 1.35;
            drawFractalFlake(ctx, p.x, p.y, p.size, p.rot);
            ctx.restore();
          } else if (p.kind === 2) {
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
            g.addColorStop(0, `rgba(255, 255, 255, ${p.alpha})`);
            g.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = isNight
              ? `rgba(241, 245, 249, ${p.alpha})`
              : `rgba(255, 255, 255, ${Math.min(1, p.alpha + 0.2)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (weather === "sakura") {
          if (p.kind === 1) {
            drawSakuraFlower(ctx, p.x, p.y, p.size, p.rot, p.alpha, p.flutterPhase);
          } else if (p.kind === 2) {
            const pulse = 0.45 + 0.55 * Math.sin(tick * 3.1 + p.swayPhase);
            ctx.fillStyle = isNight
              ? `rgba(224, 242, 254, ${p.alpha * pulse})`
              : `rgba(244, 114, 182, ${p.alpha * 0.7 * pulse})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else {
            drawSakuraPetal(ctx, p.x, p.y, p.size, p.rot, p.alpha, p.flutterPhase, p.hue);
          }
        } else if (weather === "aurora") {
          const pulse = 0.55 + 0.45 * Math.sin(tick * 2.3 + p.swayPhase);
          const color = p.hue === 0 ? "52, 211, 153" : p.hue === 1 ? "96, 165, 250" : "192, 132, 252";
          ctx.fillStyle = `rgba(${color}, ${p.alpha * pulse})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (weather === "cloudy" || weather === "fog") {
          if (p.kind === 1) {
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
            const rgb = isNight ? "148, 163, 184" : "255, 255, 255";
            g.addColorStop(0, `rgba(${rgb}, ${p.alpha})`);
            g.addColorStop(1, `rgba(${rgb}, 0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = isNight ? `rgba(226, 232, 240, ${p.alpha})` : `rgba(255, 255, 255, ${p.alpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          const pulse = 0.6 + 0.4 * Math.sin(tick * 1.6 + p.swayPhase);
          ctx.fillStyle = isNight
            ? `rgba(147, 197, 253, ${p.alpha * pulse})`
            : isEvening
              ? `rgba(251, 146, 60, ${p.alpha * pulse})`
              : `rgba(255, 255, 255, ${p.alpha * 1.6 * pulse})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rip = ripples[i];
        rip.r += 0.75;
        rip.alpha *= 0.93;
        if (rip.alpha < 0.02) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = isNight
          ? `rgba(147, 197, 253, ${rip.alpha})`
          : `rgba(37, 99, 235, ${rip.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(rip.x, rip.y, rip.r, rip.r * 0.32, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onCursorMove);
      window.removeEventListener("resize", resize);
    };
  }, [shouldRenderParticles, atmosphere.weather, atmosphere.qualityTier, atmosphere.timeBand]);

  if (!atmosphere.weatherEnabled || atmosphere.weather === "unknown") {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      style={{
        pointerEvents: "none",
        position: "fixed",
        inset: 0,
        zIndex: 18,
        overflow: "hidden"
      }}
    >
      {shouldRenderParticles && (
        <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
      )}
    </div>
  );
}
