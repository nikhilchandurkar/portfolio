"use client";

import React, { useEffect, useRef } from "react";
import { useAtmosphere } from "./AtmosphereProvider";

interface RippleSlot {
  el: HTMLSpanElement;
  active: boolean;
}

/**
 * Interactive liquid-gel cursor suite for fine-pointer devices:
 * 1) Crisp accent tip dot + spring-lagging translucent halo lens that expands on hover
 * 2) Subtle glowing radial spotlight wash
 * 3) Expanding click shockwave ripples + smooth trailing micro-droplets on swift movement
 */
export function CursorSpotlight() {
  const { atmosphere } = useAtmosphere();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const trailRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const ripplePoolRef = useRef<RippleSlot[]>([]);

  const enabled = atmosphere.qualityPreference !== "low" && !atmosphere.prefersReducedMotion;

  useEffect(() => {
    if (!enabled) return;
    const finePointer =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const glow = glowRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!glow || !dot || !ring) return;

    let targetX = -200;
    let targetY = -200;
    let ringX = -200;
    let ringY = -200;
    let curScale = 1;
    let targetScale = 1;
    let isPressed = false;
    let isInteractive = false;
    let isVisible = false;
    let rafId = 0;

    const trailCoords = Array.from({ length: 6 }, () => ({ x: -200, y: -200 }));

    const isInteractiveTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest("a, button, [role='button'], input, textarea, select, [data-gel-interactive]")
      );
    };

    const spawnClickRipple = (x: number, y: number) => {
      const slot = ripplePoolRef.current.find((r) => !r.active) ?? ripplePoolRef.current[0];
      if (!slot) return;
      slot.active = true;
      const el = slot.el;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.opacity = "0.85";
      el.style.transform = "translate3d(-50%, -50%, 0) scale(0.2)";
      void el.offsetWidth;
      el.style.transition = "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 520ms ease-out";
      el.style.transform = "translate3d(-50%, -50%, 0) scale(2.1)";
      el.style.opacity = "0";
      window.setTimeout(() => {
        slot.active = false;
      }, 540);
    };

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (!isVisible) return;

      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;
      targetScale = isPressed ? 0.72 : isInteractive ? 1.55 : 1;
      curScale += (targetScale - curScale) * 0.22;

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate3d(-50%, -50%, 0) scale(${isPressed ? 1.4 : 1})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate3d(-50%, -50%, 0) scale(${curScale.toFixed(3)})`;
      ring.style.borderColor = isInteractive ? "var(--accent)" : "color-mix(in srgb, var(--accent) 55%, transparent)";
      ring.style.backgroundColor = isInteractive ? "color-mix(in srgb, var(--accent) 14%, transparent)" : "transparent";

      glow.style.background = `radial-gradient(320px circle at ${ringX}px ${ringY}px, var(--accent-soft), transparent 72%)`;

      // Smooth daisy-chain droplet trail
      let leadX = targetX;
      let leadY = targetY;
      for (let i = 0; i < trailCoords.length; i += 1) {
        const pt = trailCoords[i];
        pt.x += (leadX - pt.x) * (0.34 - i * 0.03);
        pt.y += (leadY - pt.y) * (0.34 - i * 0.03);
        leadX = pt.x;
        leadY = pt.y;
        const node = trailRefs.current[i];
        if (node) {
          const dist = Math.hypot(targetX - pt.x, targetY - pt.y);
          const vis = Math.min(0.55, dist * 0.012);
          node.style.opacity = String(vis.toFixed(2));
          node.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate3d(-50%, -50%, 0)`;
        }
      }
    };

    const onLeave = () => {
      isVisible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      for (const n of trailRefs.current) {
        if (n) n.style.opacity = "0";
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        onLeave();
        return;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        ringX = targetX;
        ringY = targetY;
        for (const p of trailCoords) {
          p.x = targetX;
          p.y = targetY;
        }
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      isInteractive = isInteractiveTarget(e.target);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        onLeave();
        return;
      }
      isPressed = true;
      spawnClickRipple(e.clientX, e.clientY);
    };

    const onUp = () => {
      isPressed = false;
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("touchstart", onLeave, { passive: true });
    window.addEventListener("blur", onLeave);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("touchstart", onLeave);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={rootRef} aria-hidden="true" style={{ pointerEvents: "none" }}>
      <div
        ref={glowRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none"
        }}
      />

      {/* Elastic droplet trail */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: `${Math.max(4, 10 - i)}px`,
            height: `${Math.max(4, 10 - i)}px`,
            borderRadius: "9999px",
            background: "var(--accent)",
            opacity: 0,
            zIndex: 88,
            pointerEvents: "none"
          }}
        />
      ))}

      {/* Click shockwave ring pool */}
      {[0, 1, 2].map((idx) => (
        <span
          key={idx}
          ref={(el) => {
            if (el) {
              ripplePoolRef.current[idx] = { el, active: false };
            }
          }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "38px",
            height: "38px",
            borderRadius: "9999px",
            border: "2px solid var(--accent)",
            opacity: 0,
            zIndex: 89,
            pointerEvents: "none"
          }}
        />
      ))}

      {/* Trailing tactile gel halo lens */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "36px",
          height: "36px",
          borderRadius: "9999px",
          border: "1.5px solid var(--accent)",
          boxShadow: "0 0 18px var(--accent-soft)",
          opacity: 0,
          zIndex: 90,
          pointerEvents: "none",
          transition: "border-color 160ms ease, background-color 160ms ease, opacity 180ms ease"
        }}
      />

      {/* Crisp cursor tip dot */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "7px",
          height: "7px",
          borderRadius: "9999px",
          background: "var(--accent)",
          opacity: 0,
          zIndex: 91,
          pointerEvents: "none",
          transition: "opacity 160ms ease"
        }}
      />
    </div>
  );
}
