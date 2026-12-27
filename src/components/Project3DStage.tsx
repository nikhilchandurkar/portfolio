"use client";

import React, { useEffect, useRef } from "react";

type VisualVariant =
  | "chitchat"
  | "graceville"
  | "oroshine"
  | "plant-ml"
  | "apparel"
  | "system";

/**
 * 60fps cursor-reactive real-time 3D/vector stage rendered directly inside
 * project preview frames — responding to mouse parallax and velocity without
 * intercepting clicks on overlay UI buttons.
 */
export function Project3DStage({
  variant,
  accentColor = "#2563eb"
}: {
  variant: VisualVariant;
  accentColor?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let w = 400;
    let h = 240;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const pointer = { nx: 0, ny: 0, active: false, smoothX: 0, smoothY: 0 };

    const host = canvas.parentElement;
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.nx = 0;
      pointer.ny = 0;
    };
    host?.addEventListener("mousemove", onMove, { passive: true });
    host?.addEventListener("mouseleave", onLeave, { passive: true });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(240, rect.width || 400);
      h = Math.max(150, rect.height || 240);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    let t = 0;
    const draw = () => {
      rafId = window.requestAnimationFrame(draw);
      if (document.hidden) return;
      t += pointer.active ? 0.036 : 0.025;
      pointer.smoothX += (pointer.nx - pointer.smoothX) * 0.1;
      pointer.smoothY += (pointer.ny - pointer.smoothY) * 0.1;
      ctx.clearRect(0, 0, w, h);

      const mx = w * (0.5 + pointer.smoothX * 0.25);
      const my = h * (0.5 + pointer.smoothY * 0.25);

      if (variant === "graceville") {
        const cx = w * 0.5 + pointer.smoothX * 26;
        const cy = h * 0.52 + pointer.smoothY * 14;
        for (let r = 0; r < 4; r += 1) {
          const prog = (t * 0.35 + r * 0.25) % 1;
          const radius = 20 + prog * Math.min(w, h) * 0.44;
          ctx.strokeStyle = `rgba(37, 99, 235, ${(1 - prog) * 0.32})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(cx, cy, radius * 1.4, radius * 0.52, pointer.smoothX * 0.08, 0, Math.PI * 2);
          ctx.stroke();
        }
        for (let p = 0; p < 3; p += 1) {
          const ang = t * 0.55 + (p * Math.PI * 2) / 3 + pointer.smoothX * 0.8;
          const px = cx + Math.cos(ang) * (w * 0.24);
          const py = cy + Math.sin(ang) * (h * 0.14) - Math.cos(t * 2 + p) * 6;
          const size = 24 + (p === 0 ? 10 : 0);

          const grad = ctx.createRadialGradient(px - 6, py - 8, 2, px, py, size * 1.2);
          grad.addColorStop(0, "rgba(255, 255, 255, 0.94)");
          grad.addColorStop(0.55, "rgba(96, 165, 250, 0.58)");
          grad.addColorStop(1, "rgba(37, 99, 235, 0.2)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (variant === "apparel") {
        for (let wave = 0; wave < 3; wave += 1) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(37, 99, 235, ${0.14 + wave * 0.08})`;
          ctx.lineWidth = 2;
          for (let x = 0; x <= w; x += 12) {
            const boost = pointer.active ? 8 : 0;
            const y =
              h * (0.55 + pointer.smoothY * 0.08) +
              Math.sin(x * 0.025 + t * (1.2 + wave * 0.3) + wave) * (16 + wave * 6 + boost);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        const swatches = ["#2563eb", "#0f766e", "#ea580c", "#6366f1"];
        swatches.forEach((col, i) => {
          const ang = t * 0.65 + (i * Math.PI) / 2 + pointer.smoothX * 0.9;
          const sx = w * 0.5 + Math.cos(ang) * (w * 0.26);
          const sy = h * 0.48 + Math.sin(ang) * (h * 0.16) + pointer.smoothY * 14;
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(Math.sin(t + i) * 0.22 + pointer.smoothX * 0.25);
          ctx.fillStyle = col;
          ctx.globalAlpha = 0.88;
          ctx.beginPath();
          ctx.roundRect(-22, -28, 44, 56, 14);
          ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,0.48)";
          ctx.beginPath();
          ctx.ellipse(-6, -18, 9, 4, -0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      } else if (variant === "plant-ml") {
        const nodes: { sx: number; sy: number }[] = [];
        for (let i = 0; i < 16; i += 1) {
          const phi = Math.acos(1 - (2 * (i + 0.5)) / 16);
          const theta = Math.PI * (1 + Math.sqrt(5)) * i + t * 0.55 + pointer.smoothX * 1.4;
          const r = Math.min(w, h) * 0.35;
          const x = r * Math.sin(phi) * Math.cos(theta);
          const y = r * Math.sin(phi) * Math.sin(theta) * 0.78 + pointer.smoothY * 18;
          const z = r * Math.cos(phi);
          const scale = 280 / (280 - z);
          nodes.push({ sx: w * 0.5 + x * scale, sy: h * 0.48 + y * scale });
        }
        ctx.strokeStyle = `${accentColor}4a`;
        ctx.lineWidth = 1.3;
        for (let i = 0; i < nodes.length; i += 1) {
          for (let j = i + 1; j < nodes.length; j += 1) {
            if (Math.hypot(nodes[i].sx - nodes[j].sx, nodes[i].sy - nodes[j].sy) < 96) {
              ctx.beginPath();
              ctx.moveTo(nodes[i].sx, nodes[i].sy);
              ctx.lineTo(nodes[j].sx, nodes[j].sy);
              ctx.stroke();
            }
          }
        }
        nodes.forEach((n, idx) => {
          const nearCursor = pointer.active && Math.hypot(n.sx - mx, n.sy - my) < 75;
          const pulse = (nearCursor ? 5.2 : 3.2) + Math.sin(t * 3 + idx) * 1.4;
          ctx.fillStyle = accentColor;
          ctx.beginPath();
          ctx.arc(n.sx, n.sy, pulse, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        const pts: { x: number; y: number; r: number }[] = [];
        for (let i = 0; i < 6; i += 1) {
          const ang = t * 0.62 + i * 1.05;
          const bx = w * 0.5 + Math.cos(ang) * (w * 0.28) + (pointer.smoothX * (i % 2 === 0 ? 22 : -14));
          const by = h * 0.5 + Math.sin(ang * 1.3) * (h * 0.24) + (pointer.smoothY * 16);
          const br = 12 + (i % 3) * 6;
          pts.push({ x: bx, y: by, r: br });
        }
        ctx.strokeStyle = `${accentColor}30`;
        ctx.lineWidth = 1.2;
        for (let i = 0; i < pts.length; i += 1) {
          const next = pts[(i + 1) % pts.length];
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(next.x, next.y);
          ctx.stroke();
        }
        for (const p of pts) {
          const g = ctx.createRadialGradient(p.x - 3, p.y - 4, 1, p.x, p.y, p.r);
          g.addColorStop(0, "rgba(255, 255, 255, 0.94)");
          g.addColorStop(0.5, `${accentColor}77`);
          g.addColorStop(1, `${accentColor}11`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      host?.removeEventListener("mousemove", onMove);
      host?.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, [variant, accentColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none"
      }}
    />
  );
}
